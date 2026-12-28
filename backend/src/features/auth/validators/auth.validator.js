import { z } from "zod";

export const googleLoginSchema = z
  .object({
    idToken: z
      .string({ required_error: "Google ID token is required" })
      .trim()
      .min(10, "Invalid Google ID token")
  })
  .strict();

export const adminLoginSchema = z
  .object({
    username: z
      .string({ required_error: "Admin username is required" })
      .trim()
      .min(3, "Username must be at least 3 characters")
      .max(50, "Username cannot exceed 50 characters"),
    password: z
      .string({ required_error: "Admin password is required" })
      // Allow existing legacy admin credentials to authenticate; password creation
      // and rotation still enforce the stronger minimum in hashAdminPassword.
      .min(1, "Admin password is required")
      .max(128, "Password cannot exceed 128 characters")
  })
  .strict();

export const profileImageUpdateSchema = z
  .object({
    publicId: z.string().trim().min(1).max(255)
  })
  .strict();
