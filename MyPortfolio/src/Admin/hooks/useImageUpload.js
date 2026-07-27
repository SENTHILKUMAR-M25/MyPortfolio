import { useState, useRef, useCallback } from "react";
import imageCompression from "browser-image-compression";

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_SIZE = 5 * 1024 * 1024;

const compressionOptions = {
  maxSizeMB: 0.5,
  maxWidthOrHeight: 1920,
  useWebWorker: true,
  fileType: "image/webp",
  initialQuality: 0.8,
};

export default function useImageUpload() {
  const [preview, setPreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imageError, setImageError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const abortRef = useRef(null);

  const handleFile = useCallback(async (e) => {
    const file = e.target.files[0];
    setImageError("");
    setUploadProgress(0);

    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setImageError("Only JPG, JPEG, PNG, and WebP files are allowed");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_SIZE) {
      setImageError("File size exceeds 5MB limit");
      e.target.value = "";
      return;
    }

    try {
      setIsUploading(true);
      const compressed = await imageCompression(file, {
        ...compressionOptions,
        onProgress: (p) => setUploadProgress(Math.round(p / 2)),
      });
      const renamed = new File([compressed], file.name.replace(/\.[^.]+$/, ".webp"), {
        type: "image/webp",
      });
      setImageFile(renamed);
      setPreview(URL.createObjectURL(renamed));
      setUploadProgress(50);
    } catch (err) {
      setImageError("Failed to compress image");
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    } finally {
      setIsUploading(false);
    }
  }, []);

  const createUploadPayload = useCallback((form, slug) => {
    const fd = new FormData();
    Object.keys(form).forEach((k) => fd.append(k, form[k] || ""));
    fd.append("slug", slug);
    if (imageFile) fd.append("thumbnail", imageFile);
    return fd;
  }, [imageFile]);

  const getProgressConfig = useCallback(() => ({
    onUploadProgress: (e) => {
      const pct = Math.round((e.loaded * 100) / e.total);
      setUploadProgress(Math.min(pct, 100));
    },
    signal: abortRef.current?.signal,
  }), []);

  const createAbortController = useCallback(() => {
    abortRef.current = new AbortController();
    return abortRef.current;
  }, []);

  const reset = useCallback(() => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setImageFile(null);
    setImageError("");
    setUploadProgress(0);
    setIsUploading(false);
    abortRef.current = null;
  }, [preview]);

  const setEditPreview = useCallback((url) => {
    setPreview(url);
  }, []);

  return {
    preview,
    imageFile,
    imageError,
    uploadProgress,
    isUploading,
    handleFile,
    createUploadPayload,
    getProgressConfig,
    createAbortController,
    reset,
    setEditPreview,
  };
}