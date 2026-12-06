export const allowedTypes = [
  "image/jpeg",
  "image/png",
  "image/jpg",
];

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export function validateImage(file: File) {
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      message: "Only JPG, JPEG and PNG images are allowed.",
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      message: "Image size must be less than 10 MB.",
    };
  }

  return {
    valid: true,
    message: "Valid image",
  };
}