const prisma = require("../config/prisma");

const createProposal = async (req, res) => {
  try {
    const { jobId, coverLetter, bidAmount, deliveryTime } = req.body;

    if (!jobId || !coverLetter || !bidAmount || !deliveryTime) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.status !== "OPEN") {
      return res
        .status(400)
        .json({ message: "This job is not open for proposals" });
    }

    const existingProposal = await prisma.proposal.findFirst({
      where: {
        jobId,
        freelancerId: req.user.id,
        status: {
          in: ["PENDING", "ACCEPTED"],
        },
      },
    });

    if (existingProposal) {
      return res.status(400).json({
        message: "You already submitted a proposal for this job",
      });
    }

    const proposal = await prisma.proposal.create({
      data: {
        jobId,
        freelancerId: req.user.id,
        coverLetter,
        bidAmount: parseFloat(bidAmount),
        deliveryTime: parseInt(deliveryTime),
      },
      include: {
        job: {
          select: {
            id: true,
            title: true,
            category: true,
            budget: true,
            deadline: true,
          },
        },
        freelancer: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
          },
        },
      },
    });

    res.status(201).json({
      message: "Proposal submitted successfully",
      proposal,
    });
  } catch (error) {
    console.error("CREATE PROPOSAL ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getMyProposals = async (req, res) => {
  try {
    const proposals = await prisma.proposal.findMany({
      where: {
        freelancerId: req.user.id,
      },
      include: {
        job: {
          select: {
            id: true,
            title: true,
            category: true,
            budget: true,
            deadline: true,
            status: true,
            client: {
              select: {
                id: true,
                fullName: true,
                email: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(proposals);
  } catch (error) {
    console.error("GET MY PROPOSALS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getJobProposals = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    const proposals = await prisma.proposal.findMany({
      where: { jobId },
      include: {
        freelancer: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(proposals);
  } catch (error) {
    console.error("GET JOB PROPOSALS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const acceptProposal = async (req, res) => {
  try {
    const { id } = req.params;

    const proposal = await prisma.proposal.findUnique({
      where: { id },
      include: {
        job: true,
      },
    });

    if (!proposal) {
      return res.status(404).json({ message: "Proposal not found" });
    }

    if (proposal.job.clientId !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    if (proposal.status !== "PENDING") {
      return res
        .status(400)
        .json({ message: "Only pending proposals can be accepted" });
    }

    const existingContract = await prisma.contract.findUnique({
      where: { jobId: proposal.jobId },
    });

    if (existingContract) {
      return res
        .status(400)
        .json({ message: "A contract already exists for this job" });
    }

    const result = await prisma.$transaction(async (tx) => {
      const updatedProposal = await tx.proposal.update({
        where: { id },
        data: {
          status: "ACCEPTED",
        },
      });

      await tx.proposal.updateMany({
        where: {
          jobId: proposal.jobId,
          id: { not: id },
          status: "PENDING",
        },
        data: {
          status: "REJECTED",
        },
      });

      await tx.job.update({
        where: { id: proposal.jobId },
        data: {
          status: "IN_PROGRESS",
        },
      });

      const contract = await tx.contract.create({
        data: {
          clientId: proposal.job.clientId,
          freelancerId: proposal.freelancerId,
          jobId: proposal.jobId,
          proposalId: proposal.id,
          amount: proposal.bidAmount,
          status: "PENDING",
        },
      });

      return { updatedProposal, contract };
    });

    res.json({
      message: "Proposal accepted and contract created successfully",
      proposal: result.updatedProposal,
      contract: result.contract,
    });
  } catch (error) {
    console.error("ACCEPT PROPOSAL ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const rejectProposal = async (req, res) => {
  try {
    const { id } = req.params;

    const proposal = await prisma.proposal.findUnique({
      where: { id },
      include: {
        job: true,
      },
    });

    if (!proposal) {
      return res.status(404).json({ message: "Proposal not found" });
    }

    if (proposal.job.clientId !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    if (proposal.status !== "PENDING") {
      return res
        .status(400)
        .json({ message: "Only pending proposals can be rejected" });
    }

    const updatedProposal = await prisma.proposal.update({
      where: { id },
      data: {
        status: "REJECTED",
      },
    });

    res.json({
      message: "Proposal rejected successfully",
      proposal: updatedProposal,
    });
  } catch (error) {
    console.error("REJECT PROPOSAL ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createProposal,
  getMyProposals,
  getJobProposals,
  acceptProposal,
  rejectProposal,
};
