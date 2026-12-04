import express from "express";

import {
  createContactMessage,
  deleteContactMessage,
  getContactMessages
} from "../controllers/contactControllers.js";

const router = express.Router();

// Send contact message
router.post("/", createContactMessage);

// Get all messages
router.get("/", getContactMessages);

// Delete message
router.delete("/:id", deleteContactMessage);

export default router;