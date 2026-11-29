import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const advertiseInquirySchema = z.object({
  company: z.string().min(2, "Company name is required"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  budget: z.string().optional(),
  message: z.string().min(10, "Please share a few details about your campaign"),
});
export type AdvertiseInquiryInput = z.infer<typeof advertiseInquirySchema>;
