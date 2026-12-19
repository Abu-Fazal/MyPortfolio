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
      .min(8, "Password must be at least 8 characters")
      .max(128, "Password cannot exceed 128 characters")
  })
  .strict();
