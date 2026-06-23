// Lets config cloudinary
import {v2 as cloudinary} from "cloudinary"

import { config } from "dotenv"

config(); //to access environment variables

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

export const uploadToCloudinary = async (file, folder = 'general') => {
  const haveCloudinary = Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_CLOUD_NAME !== 'your_cloudinary_cloud_name' &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_KEY !== 'your_cloudinary_api_key' &&
    process.env.CLOUDINARY_API_SECRET &&
    process.env.CLOUDINARY_API_SECRET !== 'your_cloudinary_api_secret'
  );

  if (!haveCloudinary) {
    console.warn("Cloudinary credentials not set or set to placeholders. Using fallback data URI / placeholder.");
    return { secure_url: file.startsWith('data:image/') ? file : 'https://via.placeholder.com/150' };
  }

  return await cloudinary.uploader.upload(file, {
    folder,
    resource_type: 'image'
  });
};

export default cloudinary;

// This is entire configuration that we need
// Once we upload images we'll be able to see them in the cludinary bucket