const Ticket = require("../models/Ticket");
const User = require("../models/User");

// Create a new ticket
const createTicket = async (req, res) => {
  try {
    const { title, description, category, priority } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, description and category are required",
      });
    }

    const ticket = await Ticket.create({
      title,
      description,
      category,
      priority: priority || "medium",
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create ticket",
    });
  }
};

// Get all tickets
const getTickets = async (req, res) => {
  try {
    const filter =
      req.user.role === "support"
        ? {}
        : { createdBy: req.user._id };

    const tickets = await Ticket.find(filter)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tickets.length,
      tickets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tickets",
    });
  }
};

// Get single ticket
const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("assignedTo", "name email")
      .populate("comments.author", "name");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    if (
      req.user.role !== "support" &&
      ticket.createdBy._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    res.status(200).json({
      success: true,
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch ticket",
    });
  }
};

// Update ticket status or assignment (support only)
const updateTicket = async (req, res) => {
  try {
    if (req.user.role !== "support") {
      return res.status(403).json({
        success: false,
        message: "Only support staff can update tickets",
      });
    }

    const { status, assignedTo } = req.body;

    const updates = {};

    if (status !== undefined) {
      if (!["open", "in-progress", "resolved"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket status",
        });
      }
      updates.status = status;
    }

    if (assignedTo !== undefined) {
      if (assignedTo === null || assignedTo === "") {
        updates.assignedTo = null;
      } else {
        const supportUser = await User.findOne({
          _id: assignedTo,
          role: "support",
        });

        if (!supportUser) {
          return res.status(400).json({
            success: false,
            message: "Assigned user must be a support staff member",
          });
        }

        updates.assignedTo = assignedTo;
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide status or assignedTo to update",
      });
    }

    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update ticket",
    });
  }
};

// Add comment
const addComment = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Comment message is required",
      });
    }

    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    if (
      req.user.role !== "support" &&
      ticket.createdBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    ticket.comments.push({
      message: message.trim(),
      author: req.user._id,
    });

    await ticket.save();

    res.status(201).json({
      success: true,
      message: "Comment added successfully",
      ticket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add comment",
    });
  }
};

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  addComment,
};
