const prisma = require("../config/prisma");

// Get all contracts for logged-in user
const getMyContracts = async (req, res) => {
  try {
    let where = {};

    if (req.user.role === "CLIENT") {
      where.clientId = req.user.id;
    } else if (req.user.role === "FREELANCER") {
      where.freelancerId = req.user.id;
    } else {
      return res.status(403).json({ message: "Access denied" });
    }

    const contracts = await prisma.contract.findMany({
      where,
      include: {
        job: true,
        proposal: true,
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
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(contracts);
  } catch (error) {
    console.error("GET MY CONTRACTS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get a single contract by ID
const getContractById = async (req, res) => {
  try {
    const { id } = req.params;

    const contract = await prisma.contract.findUnique({
      where: { id },
      include: {
        job: true,
        proposal: true,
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
      },
    });

    if (!contract) {
      return res.status(404).json({ message: "Contract not found" });
    }

    // Only allow access if user is part of the contract
    const isAllowed =
      contract.clientId === req.user.id ||
      contract.freelancerId === req.user.id;

    if (!isAllowed) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(contract);
  } catch (error) {
    console.error("GET CONTRACT BY ID ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getMyContracts,
  getContractById,
};
