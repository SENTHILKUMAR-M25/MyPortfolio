const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");
const Hire = require("../models/Hire");

async function sendHireEmail({ name, email, company, projectType, budget, message }) {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS.replace(/\s/g, ""),
      },
      tls: { rejectUnauthorized: false },
    });

    await transporter.sendMail({
      from: `"Portfolio Hire" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `Hiring Request from ${name}`,
      html: `
        <div style="font-family:sans-serif;padding:20px;max-width:600px">
          <h2 style="color:#531F8F;">New Hiring Request</h2>
          <table style="width:100%;border-collapse:collapse;margin-top:12px">
            <tr><td style="padding:8px 12px;border:1px solid #ddd;font-weight:700">Name</td><td style="padding:8px 12px;border:1px solid #ddd">${name}</td></tr>
            <tr><td style="padding:8px 12px;border:1px solid #ddd;font-weight:700">Email</td><td style="padding:8px 12px;border:1px solid #ddd">${email}</td></tr>
            <tr><td style="padding:8px 12px;border:1px solid #ddd;font-weight:700">Company</td><td style="padding:8px 12px;border:1px solid #ddd">${company || "—"}</td></tr>
            <tr><td style="padding:8px 12px;border:1px solid #ddd;font-weight:700">Project Type</td><td style="padding:8px 12px;border:1px solid #ddd">${projectType}</td></tr>
            <tr><td style="padding:8px 12px;border:1px solid #ddd;font-weight:700">Budget</td><td style="padding:8px 12px;border:1px solid #ddd">${budget}</td></tr>
            <tr><td style="padding:8px 12px;border:1px solid #ddd;font-weight:700">Message</td><td style="padding:8px 12px;border:1px solid #ddd">${message || "—"}</td></tr>
          </table>
        </div>
      `,
    });
  } catch (err) {
    console.error("HIRE EMAIL FAILED (non-blocking):", err.message);
  }
}

router.post("/", async (req, res) => {
  try {
    const { name, email, company, projectType, budget, message } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required",
      });
    }

    const hire = await Hire.create({ name, email, company, projectType, budget, message });

    sendHireEmail({ name, email, company, projectType, budget, message });

    res.status(200).json({
      success: true,
      message: "Hire request submitted successfully. I'll get back to you shortly!",
      data: hire,
    });
  } catch (err) {
    console.error("HIRE ERROR:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const hires = await Hire.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: hires.length, data: hires });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const hire = await Hire.findById(req.params.id);
    if (!hire) return res.status(404).json({ success: false, message: "Not found" });
    res.status(200).json({ success: true, data: hire });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Hire.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;