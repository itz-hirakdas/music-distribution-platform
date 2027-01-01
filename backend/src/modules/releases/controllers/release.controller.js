
const mongoose = require("mongoose");
const fs = require("fs/promises");

const Release = require("../models/Release");
const {
  uploadReleaseFile,
  deleteReleaseFile,
} = require("../services/release-storage.service");

const ARTIST_ROLES = ["artist", "artist_pro"];

function getUserId(req) {
  return req.user?.id || req.user?._id;
}

function generateReleaseCode() {
  const year = new Date().getFullYear();
  const random = Math.floor(100000 + Math.random() * 900000);

  return `APD-${year}-${random}`;
}

async function cleanupTemporaryFiles(files = []) {
  await Promise.all(
    files
      .filter((file) => file?.path)
      .map((file) => fs.unlink(file.path).catch(() => {}))
  );
}

async function cleanupStorageFiles(paths = []) {
  await Promise.all(
    paths.map((storagePath) =>
      deleteReleaseFile(storagePath).catch((error) => {
        console.error("Supabase cleanup failed:", error.message);
      })
    )
  );
}

function parseMetadata(value) {
  if (typeof value !== "string") {
    throw new Error("Release metadata is missing.");
  }

  try {
    return JSON.parse(value);
  } catch {
    throw new Error("Release metadata must contain valid JSON.");
  }
}

// Submit a release for review
exports.createRelease = async (req, res, next) => {
  const temporaryFiles = Object.values(req.files || {}).flat();
  const uploadedPaths = [];

  try {
    const userId = getUserId(req);

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      await cleanupTemporaryFiles(temporaryFiles);

      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    if (!ARTIST_ROLES.includes(req.user.role)) {
      await cleanupTemporaryFiles(temporaryFiles);

      return res.status(403).json({
        success: false,
        message: "Only artist accounts can submit releases.",
      });
    }

    const metadata = parseMetadata(req.body.metadata);

    const {
      title,
      version,
      artist,
      primaryArtists,
      type,
      language,
      primaryGenre,
      genre,
      secondaryGenre,
      subGenre,
      label,
      coverSong,
      remixSong,
      compilation,
      lyrics,
      explicit,
      credits,
      copyright,
      compositionYear,
      compositionOwner,
      recordingYear,
      recordingOwner,
      releaseDate,
      digitalDate,
      originalReleaseDate,
      originalDate,
      preorderDate,
      upc,
      tracks,
    } = metadata;

    const audioFiles = req.files?.audioFiles || [];
    const artworkFile = req.files?.artwork?.[0];

    if (!title?.trim() || !artist?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Release title and primary artist are required.",
      });
    }

    if (!Array.isArray(tracks) || tracks.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one track is required.",
      });
    }

    if (audioFiles.length !== tracks.length) {
      return res.status(400).json({
        success: false,
        message: "Every track must have a corresponding WAV audio file.",
      });
    }

    if (!artworkFile) {
      return res.status(400).json({
        success: false,
        message: "Release artwork is required.",
      });
    }

    const normalizedArtist = artist.trim();

    // Upload artwork to Supabase
    const artworkUpload = await uploadReleaseFile(
      artworkFile,
      `artists/${userId}/artwork`
    );

    uploadedPaths.push(artworkUpload.path);

    // Upload audio files and associate them with their track metadata
    const savedTracks = [];

    for (let index = 0; index < tracks.length; index += 1) {
      const track = tracks[index];
      const audioFile = audioFiles[index];

      if (!track.title?.trim()) {
        throw new Error(`Track ${index + 1} needs a title.`);
      }

      const audioUpload = await uploadReleaseFile(
        audioFile,
        `artists/${userId}/audio`
      );

      uploadedPaths.push(audioUpload.path);

      const trackArtist = track.artist || normalizedArtist;

      if (
        !trackArtist ||
        !(track.composer || "").trim() ||
        !(track.producer || "").trim()
      ) {
        throw new Error(
          `Track ${index + 1} requires an artist, composer and producer.`
        );
      }

      savedTracks.push({
        title: track.title.trim(),
        version: track.version || "",
        trackNumber: Number(track.trackNumber || track.number || index + 1),
        artist: trackArtist,
        composer: track.composer.trim(),
        lyricist: track.lyricist || "",
        producer: track.producer.trim(),
        duration: track.duration || "",
        language: track.language || language || "English",
        genre: track.genre || track.primaryGenre || primaryGenre || genre || "",
        explicit: track.explicit || explicit || "Not Explicit",
        lyrics: track.lyrics || lyrics || "Yes",
        audio: {
          url: audioUpload.path,
          publicId: "",
          originalName: audioUpload.originalName,
          format: "wav",
          size: audioUpload.size,
        },
        isrc: track.isrc || "",
      });
    }

    const inferredType =
      type ||
      (savedTracks.length === 1
        ? "Single"
        : savedTracks.length <= 6
          ? "EP"
          : "Album");

    const release = await Release.create({
      releaseCode: generateReleaseCode(),
      owner: userId,
      title: title.trim(),
      version: version || "",
      artist: normalizedArtist,
      primaryArtists: Array.isArray(primaryArtists)
        ? primaryArtists
        : [normalizedArtist],
      type: inferredType,
      status: "In Review",
      language: language || "English",
      genre: primaryGenre || genre || "",
      subGenre: secondaryGenre || subGenre || "",
      label: label || "APD Records",
      coverSong: coverSong || "No",
      remixSong: remixSong || "No",
      compilation: compilation || "No",
      lyrics: lyrics || "Yes",
      explicit: explicit || "Not Explicit",
      credits: credits || {},
      copyright: copyright || {
        cLineOwner: compositionOwner || "",
        cLineYear: compositionYear || "",
        pLineOwner: recordingOwner || "",
        pLineYear: recordingYear || "",
      },
      releaseDate: digitalDate || releaseDate || null,
      originalReleaseDate: originalDate || originalReleaseDate || null,
      preorderDate: preorderDate || null,
      identifiers: {
        upc: upc || "",
      },
      tracks: savedTracks,
      artwork: {
        url: artworkUpload.path,
        publicId: "",
        originalName: artworkUpload.originalName,
      },
      submittedAt: new Date(),
    });

    await cleanupTemporaryFiles(temporaryFiles);

    return res.status(201).json({
      success: true,
      message: "Release submitted successfully for review.",
      release,
    });
  } catch (error) {
    await cleanupStorageFiles(uploadedPaths);
    await cleanupTemporaryFiles(temporaryFiles);

    if (
      error.message === "Release metadata is missing." ||
      error.message === "Release metadata must contain valid JSON."
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

// Get the authenticated artist's releases
exports.getMyReleases = async (req, res, next) => {
  try {
    const userId = getUserId(req);

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    const releases = await Release.find({ owner: userId })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: releases.length,
      releases,
    });
  } catch (error) {
    next(error);
  }
};

// Get one release belonging to the authenticated artist
exports.getReleaseById = async (req, res, next) => {
  try {
    const userId = getUserId(req);
    const { id } = req.params;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid release ID.",
      });
    }

    const release = await Release.findOne({
      _id: id,
      owner: userId,
    }).lean();

    if (!release) {
      return res.status(404).json({
        success: false,
        message: "Release not found.",
      });
    }

    return res.status(200).json({
      success: true,
      release,
    });
  } catch (error) {
    next(error);
  }
};
