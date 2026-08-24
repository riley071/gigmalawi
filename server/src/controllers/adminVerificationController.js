const prisma = require("../config/prisma");

const getPendingVerifications = async (req, res) => {
  try {
    const freelancers = await prisma.freelancerProfile.findMany({
      where: {
        verificationStatus: "PENDING",
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            status: true,
          },
        },
        education: true,
        certifications: true,
        portfolios: true,
      },
      orderBy: {
        verificationSubmittedAt: "asc",
      },
    });

    res.json(freelancers);
  } catch (error) {
    console.error("GET PENDING VERIFICATIONS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getVerificationById = async (req, res) => {
  try {
    const { id } = req.params;

    const freelancer = await prisma.freelancerProfile.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            status: true,
            role: true,
          },
        },
        education: true,
        certifications: true,
        portfolios: true,
      },
    });

    if (!freelancer) {
      return res.status(404).json({ message: "Freelancer profile not found" });
    }

    res.json(freelancer);
  } catch (error) {
    console.error("GET VERIFICATION BY ID ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const approveVerification = async (req, res) => {
  try {
    const { id } = req.params;

    const freelancer = await prisma.freelancerProfile.findUnique({
      where: { id },
    });

    if (!freelancer) {
      return res.status(404).json({ message: "Freelancer profile not found" });
    }

    const updated = await prisma.freelancerProfile.update({
      where: { id },
      data: {
        verificationStatus: "VERIFIED",
        verifiedAt: new Date(),
        verificationNotes: null,
      },
    });

    res.json({
      message: "Freelancer verified successfully",
      profile: updated,
    });
  } catch (error) {
    console.error("APPROVE VERIFICATION ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const rejectVerification = async (req, res) => {
  try {
    const { id } = req.params;
    const { notes } = req.body;

    const freelancer = await prisma.freelancerProfile.findUnique({
      where: { id },
    });

    if (!freelancer) {
      return res.status(404).json({ message: "Freelancer profile not found" });
    }

    const updated = await prisma.freelancerProfile.update({
      where: { id },
      data: {
        verificationStatus: "REJECTED",
        verificationNotes: notes || "Verification rejected by admin",
      },
    });

    res.json({
      message: "Freelancer verification rejected",
      profile: updated,
    });
  } catch (error) {
    console.error("REJECT VERIFICATION ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getPendingVerifications,
  getVerificationById,
  approveVerification,
  rejectVerification,
};
