const prisma = require("../config/prisma");

const createJob = async (req, res) => {
  try {
    const {
      title,
      description,
      budget,
      category,
      deadline,
      skillsRequired,
      experienceLevel,
    } = req.body;

    if (!title || !description || !budget || !category || !deadline) {
      return res.status(400).json({
        message:
          "Title, description, budget, category and deadline are required",
      });
    }

    const job = await prisma.job.create({
      data: {
        clientId: req.user.id,
        title,
        description,
        budget: parseFloat(budget),
        category,
        deadline: new Date(deadline),
        skillsRequired,
        experienceLevel,
      },
    });

    res.status(201).json({
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    console.error("CREATE JOB ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getAllJobs = async (req, res) => {
  try {
    const { keyword, category, minBudget, maxBudget } = req.query;

    const where = {
      status: "OPEN",
    };

    if (keyword) {
      where.OR = [
        { title: { contains: keyword, mode: "insensitive" } },
        { description: { contains: keyword, mode: "insensitive" } },
      ];
    }

    if (category) {
      where.category = {
        equals: category,
        mode: "insensitive",
      };
    }

    if (minBudget || maxBudget) {
      where.budget = {};
      if (minBudget) where.budget.gte = parseFloat(minBudget);
      if (maxBudget) where.budget.lte = parseFloat(maxBudget);
    }

    const jobs = await prisma.job.findMany({
      where,
      include: {
        client: {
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

    res.json(jobs);
  } catch (error) {
    console.error("GET JOBS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getJobById = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await prisma.job.findUnique({
      where: { id },
      include: {
        client: {
          select: {
            id: true,
            fullName: true,
            email: true,
          },
        },
      },
    });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json(job);
  } catch (error) {
    console.error("GET JOB BY ID ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getMyJobs = async (req, res) => {
  try {
    const jobs = await prisma.job.findMany({
      where: {
        clientId: req.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json(jobs);
  } catch (error) {
    console.error("GET MY JOBS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  getMyJobs,
};
