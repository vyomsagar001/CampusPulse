const Event = require("../models/Event");
const Club = require("../models/Club");

const createEvent = async (req, res) => {
  try {
    const {
      title, description, club, category, venue,
      startDate, endDate, registrationDeadline, capacity, banner,
    } = req.body;

    if (!title || !description || !club || !category || !venue ||
        !startDate || !endDate || !registrationDeadline || capacity === undefined) {
      return res.status(400).json({ message: "All required event fields must be provided" });
    }

    if (!/^[0-9a-fA-F]{24}$/.test(club)) {
      return res.status(400).json({ message: "Invalid club ID" });
    }

    const numericCapacity = Number(capacity);
    if (!Number.isInteger(numericCapacity) || numericCapacity < 1) {
      return res.status(400).json({ message: "Capacity must be a positive whole number" });
    }

    const existingClub = await Club.findById(club);
    if (!existingClub) {
      return res.status(404).json({ message: "Club not found" });
    }

    const isCampusAdmin = req.user.role === "CAMPUS_ADMIN";
    const isClubAdmin =
      req.user.role === "CLUB_ADMIN" &&
      existingClub.admins.some((adminId) => adminId.toString() === req.user.userId);

    if (!isCampusAdmin && !isClubAdmin) {
      return res.status(403).json({ message: "You are not authorized to create an event for this club" });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const deadline = new Date(registrationDeadline);
    if ([start, end, deadline].some((date) => Number.isNaN(date.getTime()))) {
      return res.status(400).json({ message: "Invalid date format" });
    }
    if (end <= start) {
      return res.status(400).json({ message: "End date must be after start date" });
    }
    if (deadline >= start) {
      return res.status(400).json({ message: "Registration deadline must be before the event starts" });
    }

    // New events are always drafts. Publishing is a separate controlled action.
    const event = await Event.create({
      title: title.trim(),
      description: description.trim(),
      club,
      category,
      venue: venue.trim(),
      startDate: start,
      endDate: end,
      registrationDeadline: deadline,
      capacity: numericCapacity,
      banner,
      status: "DRAFT",
      createdBy: req.user.userId,
    });

    return res.status(201).json({ message: "Event created successfully as a draft", event });
  } catch (error) {
    console.error("Create event error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const getEvents = async (req, res) => {
  try {
    // Public listing must not expose unpublished or cancelled events.
    const events = await Event.find({ status: { $in: ["PUBLISHED", "ONGOING", "COMPLETED"] } })
      .sort({ startDate: 1 });
    return res.status(200).json({ events });
  } catch (error) {
    console.error("Get events error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const canViewUnpublished =
      req.user &&
      (req.user.role === "CAMPUS_ADMIN" ||
        (req.user.role === "CLUB_ADMIN" &&
          event.createdBy.toString() === req.user.userId));

    if (!canViewUnpublished && !["PUBLISHED", "ONGOING", "COMPLETED"].includes(event.status)) {
      return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json({ event });
  } catch (error) {
    console.error("Get event error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createEvent, getEvents, getEventById };
