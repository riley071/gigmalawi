const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getProviderServices = async (req, res) => {
  try {
    const { providerId } = req.params;
    const services = await prisma.providerService.findMany({
      where: { profileId: providerId },
      include: {
        service: {
          include: {
            category: true,
          },
        },
        reviews: true,
      },
    });
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getMyServices = async (req, res) => {
  try {
    const userId = req.user.id;
    const freelancerProfile = await prisma.freelancerProfile.findUnique({
      where: { userId },
    });
    if (!freelancerProfile) {
      return res.status(404).json({ error: "Freelancer profile not found" });
    }
    const services = await prisma.providerService.findMany({
      where: { profileId: freelancerProfile.id },
      include: {
        service: {
          include: {
            category: true,
          },
        },
        reviews: true,
      },
    });
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addServiceToProvider = async (req, res) => {
  try {
    const userId = req.user.id;
    const { serviceId, categoryId, pricing, description, locationId } =
      req.body;

    const freelancerProfile = await prisma.freelancerProfile.findUnique({
      where: { userId },
    });
    if (!freelancerProfile) {
      return res.status(404).json({ error: "Freelancer profile not found" });
    }

    const service = await prisma.service.findUnique({
      where: { id: serviceId },
    });
    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }

    const providerService = await prisma.providerService.create({
      data: {
        profileId: freelancerProfile.id,
        serviceId,
        categoryId: service.categoryId,
        pricing,
        description,
        locationId,
      },
      include: {
        service: {
          include: {
            category: true,
          },
        },
      },
    });
    res.status(201).json(providerService);
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(400).json({ error: "You already offer this service" });
    }
    res.status(500).json({ error: error.message });
  }
};

const updateProviderService = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { pricing, description, locationId } = req.body;

    // Verify ownership
    const providerService = await prisma.providerService.findUnique({
      where: { id },
      include: {
        profile: true,
      },
    });

    if (!providerService) {
      return res.status(404).json({ error: "Service not found" });
    }

    if (providerService.profile.userId !== userId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    const updated = await prisma.providerService.update({
      where: { id },
      data: {
        pricing,
        description,
        locationId,
      },
      include: {
        service: {
          include: {
            category: true,
          },
        },
      },
    });
    res.json(updated);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Service not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

const removeServiceFromProvider = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    // Verify ownership
    const providerService = await prisma.providerService.findUnique({
      where: { id },
      include: {
        profile: true,
      },
    });

    if (!providerService) {
      return res.status(404).json({ error: "Service not found" });
    }

    if (providerService.profile.userId !== userId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    await prisma.providerService.delete({
      where: { id },
    });
    res.json({ message: "Service removed" });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Service not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getProviderServices,
  getMyServices,
  addServiceToProvider,
  updateProviderService,
  removeServiceFromProvider,
};
