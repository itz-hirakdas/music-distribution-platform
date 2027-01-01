
const mongoose = require("mongoose");
const User = require("../../users/models/User");

const MANAGEABLE_ROLES = ["artist", "artist_pro", "label"];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// GET /api/admin/users
async function getUsers(req, res, next) {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 20)
    );

    const filter = {};

    if (req.query.search?.trim()) {
      const search = escapeRegex(req.query.search.trim());

      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    if (req.query.role) {
      if (![...MANAGEABLE_ROLES, "admin"].includes(req.query.role)) {
        return res.status(400).json({
          success: false,
          message: "Invalid role filter.",
        });
      }

      filter.role = req.query.role;
    }

    if (req.query.status === "active") {
      filter.isActive = true;
    } else if (req.query.status === "inactive") {
      filter.isActive = false;
    }

    if (req.query.verified === "true") {
      filter.isEmailVerified = true;
    } else if (req.query.verified === "false") {
      filter.isEmailVerified = false;
    }

    const [users, total, stats] = await Promise.all([
      User.find(filter)
        .select(
          "name email role isEmailVerified isActive lastLoginAt createdAt updatedAt"
        )
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      User.countDocuments(filter),

      User.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            active: {
              $sum: { $cond: ["$isActive", 1, 0] },
            },
            verified: {
              $sum: { $cond: ["$isEmailVerified", 1, 0] },
            },
            artists: {
              $sum: {
                $cond: [{ $eq: ["$role", "artist"] }, 1, 0],
              },
            },
            artistsPro: {
              $sum: {
                $cond: [{ $eq: ["$role", "artist_pro"] }, 1, 0],
              },
            },
            labels: {
              $sum: {
                $cond: [{ $eq: ["$role", "label"] }, 1, 0],
              },
            },
            admins: {
              $sum: {
                $cond: [{ $eq: ["$role", "admin"] }, 1, 0],
              },
            },
          },
        },
      ]),
    ]);

    return res.status(200).json({
      success: true,
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
      stats: stats[0] || {
        total: 0,
        active: 0,
        verified: 0,
        artists: 0,
        artistsPro: 0,
        labels: 0,
        admins: 0,
      },
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/admin/users/:id
async function getUserById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    const user = await User.findById(req.params.id)
      .select(
        "name email role isEmailVerified isActive lastLoginAt createdAt updatedAt"
      )
      .lean();

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
}

// PATCH /api/admin/users/:id
async function updateUser(req, res, next) {
  try {
    const { id } = req.params;
    const { role, isActive } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    if (id === String(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: "You cannot modify your own admin account here.",
      });
    }

    const hasRole = Object.prototype.hasOwnProperty.call(req.body, "role");
    const hasStatus = Object.prototype.hasOwnProperty.call(
      req.body,
      "isActive"
    );

    if (!hasRole && !hasStatus) {
      return res.status(400).json({
        success: false,
        message: "Provide a role or account status to update.",
      });
    }

    if (hasRole && !MANAGEABLE_ROLES.includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role. Admin privileges cannot be assigned here.",
      });
    }

    if (hasStatus && typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isActive must be true or false.",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (user.role === "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin accounts cannot be modified through user management.",
      });
    }

    if (hasRole) user.role = role;
    if (hasStatus) user.isActive = isActive;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "User updated successfully.",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        isEmailVerified: user.isEmailVerified,
        lastLoginAt: user.lastLoginAt,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getUsers,
  getUserById,
  updateUser,
};
