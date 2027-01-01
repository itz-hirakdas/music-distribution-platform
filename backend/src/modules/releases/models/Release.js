
const mongoose = require("mongoose");

const trackSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    version: { type: String, default: "" },
    trackNumber: { type: Number, required: true },
    artist: { type: String, required: true },
    composer: { type: String, required: true },
    lyricist: { type: String, default: "" },
    producer: { type: String, required: true },
    duration: { type: String, default: "" },
    language: { type: String, default: "English" },
    genre: { type: String, default: "" },
    explicit: { type: String, default: "Not Explicit" },
    lyrics: { type: String, default: "Yes" },

    audio: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
      originalName: { type: String, default: "" },
      format: { type: String, default: "wav" },
      size: { type: Number, default: 0 },
    },

    isrc: { type: String, default: "" },
  },
  { _id: true }
);

const releaseSchema = new mongoose.Schema(
  {
    releaseCode: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    version: { type: String, default: "" },

    artist: {
      type: String,
      required: true,
      trim: true,
    },

    primaryArtists: [{ type: String, trim: true }],

    type: {
      type: String,
      enum: ["Single", "EP", "Album"],
      default: "Single",
    },

    status: {
      type: String,
      enum: ["Draft", "In Review", "Approved", "Live", "Rejected"],
      default: "Draft",
      index: true,
    },

    language: { type: String, default: "English" },
    genre: { type: String, default: "" },
    subGenre: { type: String, default: "" },

    label: { type: String, default: "APD Records" },

    coverSong: { type: String, default: "No" },
    remixSong: { type: String, default: "No" },
    compilation: { type: String, default: "No" },

    lyrics: { type: String, default: "Yes" },
    explicit: { type: String, default: "Not Explicit" },

    credits: {
      composers: [{ type: String }],
      lyricists: [{ type: String }],
      producers: [{ type: String }],
    },

    copyright: {
      cLineOwner: { type: String, default: "" },
      cLineYear: { type: String, default: "" },
      pLineOwner: { type: String, default: "" },
      pLineYear: { type: String, default: "" },
    },

    releaseDate: { type: Date, default: null },
    originalReleaseDate: { type: Date, default: null },
    preorderDate: { type: Date, default: null },

    identifiers: {
      upc: { type: String, default: "" },
    },

    tracks: {
      type: [trackSchema],
      default: [],
    },

    artwork: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
      originalName: { type: String, default: "" },
    },

    distribution: {
      platforms: [{ type: String }],
      delivered: { type: Boolean, default: false },
    },

    reviewMessage: { type: String, default: "" },

    submittedAt: { type: Date, default: null },
    reviewedAt: { type: Date, default: null },
    distributedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

releaseSchema.index({ owner: 1, createdAt: -1 });
releaseSchema.index({ owner: 1, status: 1 });

module.exports = mongoose.model("Release", releaseSchema);
