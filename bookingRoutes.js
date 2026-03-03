import express from "express";
import { getBookings } from "./bookingController.js";

const router = express.Router();
router.get("/", getBookings);

export default router;
