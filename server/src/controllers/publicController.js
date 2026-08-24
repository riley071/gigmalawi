const prisma = require("../config/prisma");

const getHomePageData = async (req, res) => {
  try {
    const [
      totalFreelancers,
      verifiedFreelancers,
      activeJobs,
      activeContracts,
      latestJobsRaw,
      jobsForCategories,
      featuredFreelancersRaw,
    ] = await Promise.all([
      prisma.user.count({
        where: {
          role: "FREELANCER",
          status: "ACTIVE",
        },
      }),

      prisma.freelancerProfile.count({
        where: {
          verificationStatus: "VERIFIED",
          user: {
            status: "ACTIVE",
          },
        },
      }),

      prisma.job.count({
        where: {
          status: "OPEN",
        },
      }),

      prisma.contract.count({
        where: {
          status: {
            in: ["PENDING", "ACTIVE"],
          },
        },
      }),

      prisma.job.findMany({
        where: {
          status: "OPEN",
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 6,
        include: {
          client: {
            select: {
              fullName: true,
              email: true,
            },
          },
          _count: {
            select: {
              proposals: true,
            },
          },
        },
      }),

      prisma.job.findMany({
        where: {
          status: "OPEN",
        },
        select: {
          category: true,
        },
      }),

      prisma.freelancerProfile.findMany({
        where: {
          verificationStatus: "VERIFIED",
          user: {
            status: "ACTIVE",
          },
        },
        take: 6,
        orderBy: {
          verifiedAt: "desc",
        },
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
              email: true,
            },
          },
          portfolios: {
            take: 1,
            orderBy: {
              createdAt: "desc",
            },
          },
          certifications: {
            take: 2,
            orderBy: {
              createdAt: "desc",
            },
          },
        },
      }),
    ]);

    const categoryMap = {};

    for (const job of jobsForCategories) {
      const category = job.category || "Other";
      categoryMap[category] = (categoryMap[category] || 0) + 1;
    }

    const topCategories = Object.entries(categoryMap)
      .map(([label, count]) => ({
        label,
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    const latestJobs = latestJobsRaw.map((job) => ({
      id: job.id,
      title: job.title,
      category: job.category,
      description: job.description,
      budget: job.budget,
      deadline: job.deadline,
      status: job.status,
      proposalsCount: job._count?.proposals || 0,
      clientName: job.client?.fullName || "Client",
      postedAt: job.createdAt,
    }));

    const featuredFreelancers = featuredFreelancersRaw.map((profile) => ({
      id: profile.id,
      userId: profile.user?.id,
      fullName: profile.user?.fullName || "Freelancer",
      professionalTitle: profile.professionalTitle || "Freelancer",
      skills: profile.skills || "",
      hourlyRate: profile.hourlyRate,
      yearsOfExperience: profile.yearsOfExperience,
      location: profile.location || "Malawi",
      profileImage: profile.profileImage || "",
      verificationStatus: profile.verificationStatus,
      preferredCategory: profile.preferredCategory || "",
      topPortfolioTitle: profile.portfolios?.[0]?.title || "",
      certifications:
        profile.certifications?.map((cert) => cert.name).slice(0, 2) || [],
    }));

    res.json({
      stats: {
        totalFreelancers,
        verifiedFreelancers,
        activeJobs,
        activeContracts,
      },
      latestJobs,
      topCategories,
      featuredFreelancers,
    });
  } catch (error) {
    console.error("GET HOME PAGE DATA ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getPublicFreelancers = async (req, res) => {
  try {
    const { q, category } = req.query;

    const freelancers = await prisma.freelancerProfile.findMany({
      where: {
        user: {
          status: "ACTIVE",
        },
        ...(category
          ? {
              preferredCategory: {
                contains: String(category),
                mode: "insensitive",
              },
            }
          : {}),
        ...(q
          ? {
              OR: [
                {
                  professionalTitle: {
                    contains: String(q),
                    mode: "insensitive",
                  },
                },
                {
                  skills: {
                    contains: String(q),
                    mode: "insensitive",
                  },
                },
                {
                  location: {
                    contains: String(q),
                    mode: "insensitive",
                  },
                },
                {
                  user: {
                    fullName: {
                      contains: String(q),
                      mode: "insensitive",
                    },
                  },
                },
              ],
            }
          : {}),
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
        portfolios: {
          take: 2,
          orderBy: {
            createdAt: "desc",
          },
        },
        certifications: {
          take: 3,
          orderBy: {
            createdAt: "desc",
          },
        },
      },
      orderBy: [
        {
          verificationStatus: "desc",
        },
        {
          verifiedAt: "desc",
        },
      ],
    });

    const publicFreelancers = freelancers.map((profile) => ({
      id: profile.id,
      userId: profile.user?.id,
      fullName: profile.user?.fullName || "Freelancer",
      email: profile.user?.email || "",
      professionalTitle: profile.professionalTitle || "Freelancer",
      bio: profile.bio || "",
      skills: profile.skills || "",
      hourlyRate: profile.hourlyRate,
      yearsOfExperience: profile.yearsOfExperience,
      location: profile.location || "Malawi",
      phoneNumber: profile.phoneNumber || "",
      profileImage: profile.profileImage || "",
      availability: profile.availability,
      preferredCategory: profile.preferredCategory || "",
      verificationStatus: profile.verificationStatus,
      verifiedAt: profile.verifiedAt,
      portfolios: profile.portfolios || [],
      certifications: profile.certifications || [],
    }));

    res.json(publicFreelancers);
  } catch (error) {
    console.error("GET PUBLIC FREELANCERS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getHomePageData,
  getPublicFreelancers,
};
