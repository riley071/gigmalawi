const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getLocations = async (req, res) => {
  try {
    const locations = await prisma.location.findMany();
    res.json(locations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getLocation = async (req, res) => {
  try {
    const { id } = req.params;
    const location = await prisma.location.findUnique({
      where: { id },
    });
    if (!location) {
      return res.status(404).json({ error: "Location not found" });
    }
    res.json(location);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createLocation = async (req, res) => {
  try {
    const { name } = req.body;
    const location = await prisma.location.create({
      data: { name },
    });
    res.status(201).json(location);
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(400).json({ error: "Location already exists" });
    }
    res.status(500).json({ error: error.message });
  }
};

const updateLocation = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const location = await prisma.location.update({
      where: { id },
      data: { name },
    });
    res.json(location);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Location not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

const deleteLocation = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.location.delete({
      where: { id },
    });
    res.json({ message: "Location deleted" });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Location not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getLocations,
  getLocation,
  createLocation,
  updateLocation,
  deleteLocation,
};
