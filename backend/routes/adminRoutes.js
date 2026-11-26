import express from "express";
import mongoose from "mongoose";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import Organization from "../models/Organization.js";

const router = express.Router();

// Admin dashboard
router.get(
  "/dashboard",
  protect,
  authorizeRoles("admin", "superadmin"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome to the Anvexa Admin Dashboard",
      user: req.user,
    });
  },
);

// Get users based on logged-in user's role
router.get(
  "/users",
  protect,
  authorizeRoles("admin", "superadmin"),
  async (req, res) => {
    try {
      let filter = {};

      // Superadmin can see all users
      if (req.user.role === "superadmin") {
        filter = {};
      } 
      // Organization admin can see only their organization's users
      else {
        if (!req.user.organizationId) {
          return res.status(403).json({
            success: false,
            message: "You are not assigned to an organization",
          });
        }

        const organization = await Organization.findOne({
          _id: req.user.organizationId,
          status: "active",
        });

        if (!organization) {
          return res.status(403).json({
            success: false,
            message: "Your organization is inactive or unavailable",
          });
        }

        filter = {
          organizationId: req.user.organizationId,
        };
      }

      const users = await User.find(filter)
        .select("-password")
        .populate("organizationId", "name");

      res.status(200).json({
        success: true,
        count: users.length,
        users,
      });

    } catch (error) {
      console.error("Get users error:", error);

      res.status(500).json({
        success: false,
        message: "Failed to fetch users",
      });
    }
  }
);


// Change user role - superadmin only
router.patch(
  "/users/:userId/role",
  protect,
  authorizeRoles("superadmin"),
  async (req, res) => {
    try {
      const { userId } = req.params;
      const { role } = req.body;

      // Validate MongoDB ID
      if (!mongoose.isValidObjectId(userId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid user ID",
        });
      }

      // Only allow admin and user roles through this API
      if (!["admin", "user"].includes(role)) {
        return res.status(400).json({
          success: false,
          message: "Role must be admin or user",
        });
      }

      // Find user and update role
      const updatedUser = await User.findByIdAndUpdate(
        userId,
        { role },
        {
          new: true,
          runValidators: true,
        },
      ).select("-password");

      if (!updatedUser) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      res.status(200).json({
        success: true,
        message: `User role updated to ${role}`,
        user: updatedUser,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Failed to update user role",
      });
    }
  },
);

// Organization Admin creates a User
router.post("/users", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    // Get the admin's organization
    const organizationId = req.user.organizationId;

    if (!organizationId) {
      return res.status(403).json({
        success: false,
        message: "You are not assigned to an organization",
      });
    }

    // Check whether organization exists and is active
    const organization = await Organization.findOne({
      _id: organizationId,
      status: "active",
    });

    if (!organization) {
      return res.status(403).json({
        success: false,
        message: "Your organization is inactive or unavailable",
      });
    }

    // Check duplicate email
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user inside admin's organization
    const newUser = await User.create({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: "user",
      organizationId: organization._id,
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        organizationId: newUser.organizationId,
      },
    });
  } catch (error) {
    console.error("User creation error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create user",
    });
  }
});

export default router;
