import { z } from "zod";

export const appointmentSchema = z.object({
  parent_name: z.string().trim().min(2, "Please enter your full name"),
  parent_phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{8,15}$/, "Please enter a valid phone number"),
  parent_email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  parent_address: z.string().trim().max(300).optional().default(""),
  pet_name: z.string().trim().min(1, "Please enter your pet's name"),
  pet_type: z.enum(["dog", "cat", "bird", "rabbit", "other"]),
  pet_breed: z.string().trim().max(100).optional().default(""),
  pet_age: z.string().trim().max(50).optional().default(""),
  pet_gender: z.enum(["male", "female", "unknown"]).optional().default("unknown"),
  reason: z.string().trim().min(3, "Please describe the reason for visit"),
  service_slug: z.string().trim().optional().default(""),
  doctor_id: z.string().trim().optional().default(""),
  preferred_date: z.string().min(8, "Select a preferred date"),
  preferred_time: z.string().min(2, "Select a preferred time slot"),
  previous_medical_history: z.string().trim().max(2000).optional().default(""),
  triage_level: z.enum(["routine", "urgent", "emergency"]).optional().default("routine"),
  uploaded_documents: z.array(z.string()).optional().default([]),
});

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{8,15}$/, "Valid phone number is required"),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  pet_type: z.string().trim().optional().default(""),
  subject: z.string().trim().max(150).optional().default("General Enquiry"),
  message: z.string().trim().min(5, "Please enter your message"),
  enquiry_type: z
    .enum(["general", "emergency_callback", "grooming", "feedback"])
    .optional()
    .default("general"),
});
