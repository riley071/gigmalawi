const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getServices = async (req, res) => {
  try {
    const services = await prisma.service.findMany({
      include: {
        category: true,
      },
    });
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getService = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await prisma.service.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });
    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getServicesByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const services = await prisma.service.findMany({
      where: { categoryId },
      include: {
        category: true,
      },
    });
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const searchServices = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) {
      return res
        .status(400)
        .json({ error: "Search query must be at least 2 characters" });
    }
    const services = await prisma.service.findMany({
      where: {
        OR: [
          { name: { contains: q, mode: "insensitive" } },
          { description: { contains: q, mode: "insensitive" } },
        ],
      },
      include: {
        category: true,
      },
      take: 10,
    });
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createService = async (req, res) => {
  try {
    const { categoryId, name, description } = req.body;

    // Verify category exists
    const category = await prisma.category.findUnique({
      where: { id: categoryId },
    });
    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }

    const service = await prisma.service.create({
      data: {
        categoryId,
        name,
        description,
      },
      include: {
        category: true,
      },
    });
    res.status(201).json(service);
  } catch (error) {
    if (error.code === "P2002") {
      return res
        .status(400)
        .json({ error: "Service already exists in this category" });
    }
    res.status(500).json({ error: error.message });
  }
};

const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const service = await prisma.service.update({
      where: { id },
      data: {
        name,
        description,
      },
      include: {
        category: true,
      },
    });
    res.json(service);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Service not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.service.delete({
      where: { id },
    });
    res.json({ message: "Service deleted" });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Service not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getServices,
  getService,
  getServicesByCategory,
  searchServices,
  createService,
  updateService,
  deleteService,
};
