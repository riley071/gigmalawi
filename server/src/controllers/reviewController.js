const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getProviderReviews = async (req, res) => {
  try {
    const { providerId } = req.params;
    const reviews = await prisma.review.findMany({
      where: { providerId },
      include: {
        client: {
          select: {
            id: true,
            fullName: true,
          },
        },
      },
    });

    const averageRating =
      reviews.length > 0
        ? (
            reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          ).toFixed(1)
        : 0;

    res.json({
      reviews,
      averageRating: parseFloat(averageRating),
      totalReviews: reviews.length,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getMyReviews = async (req, res) => {
  try {
    const userId = req.user.id;
    const reviews = await prisma.review.findMany({
      where: { providerId: userId },
      include: {
        client: {
          select: {
            id: true,
            fullName: true,
          },
        },
      },
    });

    const averageRating =
      reviews.length > 0
        ? (
            reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          ).toFixed(1)
        : 0;

    res.json({
      reviews,
      averageRating: parseFloat(averageRating),
      totalReviews: reviews.length,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createReview = async (req, res) => {
  try {
    const clientId = req.user.id;
    const { contractId, providerId, rating, comment } = req.body;

    // Validate rating
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res
        .status(400)
        .json({ error: "Rating must be an integer between 1 and 5" });
    }

    // Verify contract exists and client is the requester
    const contract = await prisma.contract.findUnique({
      where: { id: contractId },
    });
    if (!contract) {
      return res.status(404).json({ error: "Contract not found" });
    }
    if (contract.clientId !== clientId) {
      return res
        .status(403)
        .json({ error: "Not authorized to review this contract" });
    }

    // Create review
    const review = await prisma.review.create({
      data: {
        contractId,
        providerId,
        clientId,
        rating,
        comment,
      },
      include: {
        client: {
          select: {
            id: true,
            fullName: true,
          },
        },
      },
    });
    res.status(201).json(review);
  } catch (error) {
    if (error.code === "P2002") {
      return res
        .status(400)
        .json({ error: "Review already exists for this contract" });
    }
    res.status(500).json({ error: error.message });
  }
};

const updateReview = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { rating, comment } = req.body;

    // Verify ownership
    const review = await prisma.review.findUnique({
      where: { id },
    });
    if (!review) {
      return res.status(404).json({ error: "Review not found" });
    }
    if (review.clientId !== userId) {
      return res
        .status(403)
        .json({ error: "Not authorized to update this review" });
    }

    // Validate rating if provided
    if (
      rating !== undefined &&
      (!Number.isInteger(rating) || rating < 1 || rating > 5)
    ) {
      return res
        .status(400)
        .json({ error: "Rating must be an integer between 1 and 5" });
    }

    const updated = await prisma.review.update({
      where: { id },
      data: {
        rating: rating !== undefined ? rating : review.rating,
        comment: comment !== undefined ? comment : review.comment,
      },
      include: {
        client: {
          select: {
            id: true,
            fullName: true,
          },
        },
      },
    });
    res.json(updated);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Review not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

const deleteReview = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    // Verify ownership
    const review = await prisma.review.findUnique({
      where: { id },
    });
    if (!review) {
      return res.status(404).json({ error: "Review not found" });
    }
    if (review.clientId !== userId) {
      return res
        .status(403)
        .json({ error: "Not authorized to delete this review" });
    }

    await prisma.review.delete({
      where: { id },
    });
    res.json({ message: "Review deleted" });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Review not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getProviderReviews,
  getMyReviews,
  createReview,
  updateReview,
  deleteReview,
};
