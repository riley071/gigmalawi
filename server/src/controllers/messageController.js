const prisma = require("../config/prisma");

const getConversations = async (req, res) => {
  try {
    const userId = req.user.id;

    const messages = await prisma.message.findMany({
      where: {
        OR: [{ senderId: userId }, { receiverId: userId }],
      },
      include: {
        sender: {
          select: { id: true, fullName: true, email: true, role: true },
        },
        receiver: {
          select: { id: true, fullName: true, email: true, role: true },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const conversationMap = new Map();

    for (const message of messages) {
      const otherUser =
        message.senderId === userId ? message.receiver : message.sender;

      if (!conversationMap.has(otherUser.id)) {
        conversationMap.set(otherUser.id, {
          user: otherUser,
          lastMessage: message,
        });
      }
    }

    res.json(Array.from(conversationMap.values()));
  } catch (error) {
    console.error("GET CONVERSATIONS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getMessagesWithUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const { otherUserId } = req.params;

    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: userId, receiverId: otherUserId },
          { senderId: otherUserId, receiverId: userId },
        ],
      },
      include: {
        sender: {
          select: { id: true, fullName: true, email: true, role: true },
        },
        receiver: {
          select: { id: true, fullName: true, email: true, role: true },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    await prisma.message.updateMany({
      where: {
        senderId: otherUserId,
        receiverId: userId,
        status: "SENT",
      },
      data: {
        status: "READ",
      },
    });

    res.json(messages);
  } catch (error) {
    console.error("GET MESSAGES ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const sendMessage = async (req, res) => {
  try {
    const senderId = req.user.id;
    const { receiverId, content } = req.body;

    if (!receiverId || !content) {
      return res
        .status(400)
        .json({ message: "receiverId and content are required" });
    }

    if (senderId === receiverId) {
      return res.status(400).json({ message: "You cannot message yourself" });
    }

    const receiver = await prisma.user.findUnique({
      where: { id: receiverId },
      select: { id: true },
    });

    if (!receiver) {
      return res.status(404).json({ message: "Receiver not found" });
    }

    const message = await prisma.message.create({
      data: {
        senderId,
        receiverId,
        content,
      },
      include: {
        sender: {
          select: { id: true, fullName: true, email: true, role: true },
        },
        receiver: {
          select: { id: true, fullName: true, email: true, role: true },
        },
      },
    });

    res.status(201).json({
      message: "Message sent successfully",
      data: message,
    });
  } catch (error) {
    console.error("SEND MESSAGE ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getConversations,
  getMessagesWithUser,
  sendMessage,
};
