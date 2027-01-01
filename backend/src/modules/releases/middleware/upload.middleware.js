
const multer = require("multer");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const fs = require("fs");

const MAX_FILE_SIZE = 50 * 1024 * 1024;

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, os.tmpdir());
  },

  filename: (req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    callback(null, `${crypto.randomUUID()}${extension}`);
  },
});

function fileFilter(req, file, callback) {
  const extension = path.extname(file.originalname).toLowerCase();

  if (file.fieldname === "audioFiles") {
    if (extension !== ".wav") {
      return callback(new Error("Only WAV audio files are allowed."));
    }

    const allowedAudioTypes = [
      "audio/wav",
      "audio/wave",
      "audio/x-wav",
      "audio/vnd.wave",
      "application/octet-stream",
    ];

    if (!allowedAudioTypes.includes(file.mimetype)) {
      return callback(new Error("Invalid WAV audio file type."));
    }

    return callback(null, true);
  }

  if (file.fieldname === "artwork") {
    if (!file.mimetype.startsWith("image/")) {
      return callback(new Error("Artwork must be an image."));
    }

    return callback(null, true);
  }

  return callback(new Error("Unexpected file field."));
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 16,
    fields: 30,
    fieldSize: 2 * 1024 * 1024,
  },
});

function uploadReleaseFiles(req, res, next) {
  upload.fields([
    { name: "audioFiles", maxCount: 15 },
    { name: "artwork", maxCount: 1 },
  ])(req, res, async (error) => {
    if (error) {
      const uploadedFiles = Object.values(req.files || {}).flat();

      await Promise.all(
        uploadedFiles.map((file) =>
          fs.promises.unlink(file.path).catch(() => {})
        )
      );

      return res.status(400).json({
        success: false,
        message:
          error.code === "LIMIT_FILE_SIZE"
            ? "Each uploaded file must be 50 MB or smaller."
            : error.message || "File upload failed.",
      });
    }

    next();
  });
}

module.exports = {
  uploadReleaseFiles,
};
