const cloudinary = require("../config/cloudinary");

const FOLDER = "portfolio/projects/thumbnails";

const isCloudinaryConfigured = () => {
  const { cloud_name, api_key, api_secret } = cloudinary.config();
  return cloud_name && cloud_name !== "your_cloud_name" && api_key && api_key !== "your_api_key" && api_secret && api_secret !== "your_api_secret";
};

const uploadToCloudinary = async (fileBuffer, publicId) => {
  if (!isCloudinaryConfigured()) {
    console.warn("Cloudinary not configured — skipping upload");
    return { secure_url: "", public_id: "" };
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: FOLDER,
        public_id: publicId,
        transformation: [
          {
            width: 800,
            height: 450,
            crop: "fill",
            quality: "auto:best",
            fetch_format: "auto",
          },
        ],
        eager: [
          { width: 400, height: 225, crop: "fill", quality: "auto:best", fetch_format: "auto" },
          { width: 1600, height: 900, crop: "fill", quality: "auto:best", fetch_format: "auto" },
        ],
        eager_async: true,
        responsive_breakpoints: [
          {
            create_derived: true,
            bytes_step: 20000,
            min_width: 200,
            max_width: 800,
            transformation: { quality: "auto:best", fetch_format: "auto", crop: "fill", aspect_ratio: "16:9" },
          },
        ],
        type: "upload",
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve({
          secure_url: result.secure_url,
          public_id: result.public_id,
        });
      }
    );
    uploadStream.end(fileBuffer);
  });
};

const deleteFromCloudinary = async (publicId) => {
  if (!publicId || !isCloudinaryConfigured()) return;
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (err) {
    console.error("Cloudinary delete error:", err.message);
  }
};

const getOptimizedUrl = (publicId, width = 800, height = 450) => {
  return cloudinary.url(publicId, {
    width,
    height,
    crop: "fill",
    quality: "auto:best",
    fetch_format: "auto",
    secure: true,
  });
};

module.exports = { uploadToCloudinary, deleteFromCloudinary, isCloudinaryConfigured, getOptimizedUrl };