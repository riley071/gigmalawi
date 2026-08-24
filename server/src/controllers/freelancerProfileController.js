const prisma = require("../config/prisma");

const getMyFreelancerProfile = async (req, res) => {
  try {
    const profile = await prisma.freelancerProfile.findUnique({
      where: { userId: req.user.id },
      include: {
        education: true,
        certifications: true,
        portfolios: true,
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
            status: true,
          },
        },
      },
    });

    if (!profile) {
      return res.status(404).json({ message: "Freelancer profile not found" });
    }

    res.json(profile);
  } catch (error) {
    console.error("GET FREELANCER PROFILE ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateMyFreelancerProfile = async (req, res) => {
  try {
    const {
      professionalTitle,
      bio,
      skills,
      hourlyRate,
      yearsOfExperience,
      location,
      phoneNumber,
      profileImage,
      availability,
      preferredCategory,
      cvUrl,
      nationalIdUrl,
    } = req.body;

    const existingProfile = await prisma.freelancerProfile.findUnique({
      where: { userId: req.user.id },
    });

    if (!existingProfile) {
      return res.status(404).json({ message: "Freelancer profile not found" });
    }

    const updatedProfile = await prisma.freelancerProfile.update({
      where: { userId: req.user.id },
      data: {
        professionalTitle,
        bio,
        skills,
        hourlyRate:
          hourlyRate !== undefined && hourlyRate !== null && hourlyRate !== ""
            ? parseFloat(hourlyRate)
            : null,
        yearsOfExperience:
          yearsOfExperience !== undefined &&
          yearsOfExperience !== null &&
          yearsOfExperience !== ""
            ? parseInt(yearsOfExperience)
            : null,
        location,
        phoneNumber,
        profileImage,
        availability:
          availability !== undefined
            ? Boolean(availability)
            : existingProfile.availability,
        preferredCategory,
        cvUrl,
        nationalIdUrl,
      },
      include: {
        education: true,
        certifications: true,
        portfolios: true,
      },
    });

    res.json({
      message: "Freelancer profile updated successfully",
      profile: updatedProfile,
    });
  } catch (error) {
    console.error("UPDATE FREELANCER PROFILE ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const submitFreelancerVerification = async (req, res) => {
  try {
    const profile = await prisma.freelancerProfile.findUnique({
      where: { userId: req.user.id },
    });

    if (!profile) {
      return res.status(404).json({ message: "Freelancer profile not found" });
    }

    if (
      !profile.professionalTitle ||
      !profile.bio ||
      !profile.skills ||
      !profile.cvUrl ||
      !profile.nationalIdUrl
    ) {
      return res.status(400).json({
        message:
          "Complete your profile first. Professional title, bio, skills, CV, and national ID are required for verification.",
      });
    }

    const updatedProfile = await prisma.freelancerProfile.update({
      where: { userId: req.user.id },
      data: {
        verificationStatus: "PENDING",
        verificationSubmittedAt: new Date(),
        verificationNotes: null,
      },
    });

    res.json({
      message: "Verification submitted successfully",
      profile: updatedProfile,
    });
  } catch (error) {
    console.error("SUBMIT VERIFICATION ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const addPortfolioItem = async (req, res) => {
  try {
    const { title, description, projectUrl, imageUrl } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Portfolio title is required" });
    }

    const profile = await prisma.freelancerProfile.findUnique({
      where: { userId: req.user.id },
    });

    if (!profile) {
      return res.status(404).json({ message: "Freelancer profile not found" });
    }

    const portfolio = await prisma.portfolio.create({
      data: {
        freelancerProfileId: profile.id,
        title,
        description,
        projectUrl,
        imageUrl,
      },
    });

    res.status(201).json({
      message: "Portfolio item added successfully",
      portfolio,
    });
  } catch (error) {
    console.error("ADD PORTFOLIO ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const addEducation = async (req, res) => {
  try {
    const { institution, qualification, fieldOfStudy, startYear, endYear } =
      req.body;

    if (!institution || !qualification) {
      return res.status(400).json({
        message: "Institution and qualification are required",
      });
    }

    const profile = await prisma.freelancerProfile.findUnique({
      where: { userId: req.user.id },
    });

    if (!profile) {
      return res.status(404).json({ message: "Freelancer profile not found" });
    }

    const education = await prisma.education.create({
      data: {
        freelancerProfileId: profile.id,
        institution,
        qualification,
        fieldOfStudy,
        startYear: startYear ? parseInt(startYear) : null,
        endYear: endYear ? parseInt(endYear) : null,
      },
    });

    res.status(201).json({
      message: "Education added successfully",
      education,
    });
  } catch (error) {
    console.error("ADD EDUCATION ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const addCertification = async (req, res) => {
  try {
    const { name, issuer, issueYear, credentialUrl } = req.body;

    if (!name) {
      return res
        .status(400)
        .json({ message: "Certification name is required" });
    }

    const profile = await prisma.freelancerProfile.findUnique({
      where: { userId: req.user.id },
    });

    if (!profile) {
      return res.status(404).json({ message: "Freelancer profile not found" });
    }

    const certification = await prisma.certification.create({
      data: {
        freelancerProfileId: profile.id,
        name,
        issuer,
        issueYear: issueYear ? parseInt(issueYear) : null,
        credentialUrl,
      },
    });

    res.status(201).json({
      message: "Certification added successfully",
      certification,
    });
  } catch (error) {
    console.error("ADD CERTIFICATION ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getMyFreelancerProfile,
  updateMyFreelancerProfile,
  submitFreelancerVerification,
  addPortfolioItem,
  addEducation,
  addCertification,
};
