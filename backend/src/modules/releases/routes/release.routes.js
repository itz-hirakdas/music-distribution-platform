
const express = require("express");

const { protect } = require("../../../middleware/auth");
const authorize = require("../../../middleware/authorize");

const {
  createRelease,
  getMyReleases,
  getReleaseById,
  updateRelease,
} = require("../controllers/release.controller");

const {
  uploadReleaseFiles,
} = require("../middleware/upload.middleware");

const router = express.Router();

router.use(protect);

router.post(
  "/",
  authorize("artist", "artist_pro"),
  uploadReleaseFiles,
  createRelease
);

router.get(
  "/my-releases",
  authorize("artist", "artist_pro"),
  getMyReleases
);

router.patch(
  "/:id",
  authorize("artist", "artist_pro"),
  uploadReleaseFiles,
  updateRelease
);

router.get(
  "/:id",
  authorize("artist", "artist_pro"),
  getReleaseById
);

module.exports = router;
