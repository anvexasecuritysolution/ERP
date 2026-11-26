import express from "express";

import Organization from "../models/Organization.js";
import User from "../models/User.js";

import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all organizations (Superadmin only)
router.get("/", protect, authorizeRoles("superadmin"), async (req, res) => {
  try {
    const organizations = await Organization.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: organizations.length,
      organizations,
    });
  } catch (error) {
    console.error("Fetch organizations error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch organizations",
    });
  }
});

// Create Organization and its first Admin
router.post("/", protect, authorizeRoles("superadmin"), async (req, res) => {
  let organization;

  try {
    const {
      organizationName,
      organizationEmail,
      phone,
      address,
      adminName,
      adminEmail,
      adminPassword,
    } = req.body;

    // Validate required fields
    if (
      !organizationName ||
      !organizationEmail ||
      !adminName ||
      !adminEmail ||
      !adminPassword
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    if (adminPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Admin password must be at least 8 characters",
      });
    }

    // Check organization email
    const existingOrganization = await Organization.findOne({
      email: organizationEmail,
    });

    if (existingOrganization) {
      return res.status(409).json({
        success: false,
        message: "Organization email already exists",
      });
    }

    // Check admin email
    const existingUser = await User.findOne({
      email: adminEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Admin email already exists",
      });
    }

    // Create organization
    organization = await Organization.create({
      name: organizationName,
      email: organizationEmail,
      phone,
      address,
      createdBy: req.user._id || req.user.id,
    });

    // Create first admin
    // User model automatically hashes the password
    const admin = await User.create({
      name: adminName,
      email: adminEmail.trim().toLowerCase(),
      password: adminPassword,
      role: "admin",
      organizationId: organization._id,
    });

    return res.status(201).json({
      success: true,
      message: "Organization and admin created successfully",

      organization,

      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        organizationId: admin.organizationId,
      },
    });
  } catch (error) {
    // Roll back organization if admin creation fails
    if (organization) {
      await Organization.findByIdAndDelete(organization._id);
    }

    console.error("Organization creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create organization",
    });
  }
});

export default router;
