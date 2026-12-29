import cloudinary from "../utils/cloudinary.js";
import User from "../models/User.js";

export const uploadProfilePicture = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a profile picture",
      });
    }

    const fileUri = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    const uploadedImage = await cloudinary.uploader.upload(fileUri, {
      folder: "personal-finance-tracker/profile-pictures",
      resource_type: "image",
    });

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        profilePicture: uploadedImage.secure_url,
      },
      {
        new: true,
        runValidators: true,
      },
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Profile picture uploaded successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};
