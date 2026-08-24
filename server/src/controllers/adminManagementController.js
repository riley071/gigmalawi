const prisma = require("../config/prisma");

const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      include: {
        freelancerProfile: {
          select: {
            verificationStatus: true,
            professionalTitle: true,
            location: true,
          },
        },
        clientProfile: {
          select: {
            companyName: true,
            location: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(users);
  } catch (error) {
    console.error("GET ALL USERS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ["ACTIVE", "SUSPENDED", "BANNED"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid user status" });
    }

    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { status },
    });

    res.json({
      message: "User status updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("UPDATE USER STATUS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getAllJobsAdmin = async (req, res) => {
  try {
    const jobs = await prisma.job.findMany({
      include: {
        client: {
          select: {
            id: true,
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
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(jobs);
  } catch (error) {
    console.error("GET ALL JOBS ADMIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getAllContractsAdmin = async (req, res) => {
  try {
    const contracts = await prisma.contract.findMany({
      include: {
        job: {
          select: {
            id: true,
            title: true,
            category: true,
          },
        },
        client: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
        freelancer: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
        proposal: {
          select: {
            id: true,
            bidAmount: true,
            deliveryTime: true,
            status: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(contracts);
  } catch (error) {
    console.error("GET ALL CONTRACTS ADMIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getAllUsers,
  updateUserStatus,
  getAllJobsAdmin,
  getAllContractsAdmin,
};
