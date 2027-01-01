
const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

const { supabase, bucketName } = require("../../../config/supabase");

const SIGNED_URL_EXPIRY = 60 * 60; // 1 hour

async function uploadReleaseFile(file, folder) {
  if (!file || !file.path) {
    throw new Error("Upload file is missing.");
  }

  const fileBuffer = await fs.readFile(file.path);

  const extension = path.extname(file.originalname).toLowerCase();
  const uniqueName = `${crypto.randomUUID()}${extension}`;
  const storagePath = `${folder}/${uniqueName}`;

  const contentType =
    file.fieldname === "audioFiles"
      ? "audio/wav"
      : file.mimetype;

  const { data, error } = await supabase.storage
    .from(bucketName)
    .upload(storagePath, fileBuffer, {
      contentType,
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    throw new Error(`Supabase upload failed: ${error.message}`);
  }

  return {
    path: data.path,
    originalName: file.originalname,
    size: file.size,
    contentType,
  };
}

async function createSignedUrl(storagePath) {
  if (!storagePath) return "";

  const { data, error } = await supabase.storage
    .from(bucketName)
    .createSignedUrl(storagePath, SIGNED_URL_EXPIRY);

  if (error) {
    throw new Error(`Supabase signed URL failed: ${error.message}`);
  }

  return data.signedUrl;
}

async function deleteReleaseFile(storagePath) {
  if (!storagePath) return;

  const { error } = await supabase.storage
    .from(bucketName)
    .remove([storagePath]);

  if (error) {
    throw new Error(`Supabase deletion failed: ${error.message}`);
  }
}

module.exports = {
  uploadReleaseFile,
  createSignedUrl,
  deleteReleaseFile,
};
