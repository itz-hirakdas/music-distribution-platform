
const express = require("express");

const { protect } = require("../../../middleware/auth");
const authorize = require("../../../middleware/authorize");

const {
  getUsers,
  getUserById,
  updateUser,
} = require("../controllers/user-management.controller");

const router = express.Router();

// Every admin endpoint requires authentication and admin role.
router.use(protect);
router.use(authorize("admin"));

// GET /api/admin/users
router.get("/users", getUsers);

// GET /api/admin/users/:id
router.get("/users/:id", getUserById);

// PATCH /api/admin/users/:id
router.patch("/users/:id", updateUser);

module.exports = router;
