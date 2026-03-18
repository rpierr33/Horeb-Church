// lib/validations.ts
import { z } from 'zod'

// Media
export const mediaSignSchema = z.object({
  folder: z.string().optional(),
  eager: z.string().optional(),
})

export const mediaCreateSchema = z.object({
  providerAssetId: z.string().min(1),
  url: z.string().url(),
  thumbnailUrl: z.string().url().optional().nullable(),
  type: z.enum(['image', 'video']),
  title: z.string().optional().nullable(),
  caption: z.string().optional().nullable(),
  eventId: z.string().optional().nullable(),
  mimeType: z.string().optional().nullable(),
  fileSize: z.number().int().positive().optional().nullable(),
  featured: z.boolean().optional(),
})

export const mediaUpdateSchema = z.object({
  title: z.string().optional().nullable(),
  caption: z.string().optional().nullable(),
  featured: z.boolean().optional(),
  eventId: z.string().optional().nullable(),
})

// Donation
export const donationCheckoutSchema = z.object({
  amount: z.number().int().min(100, 'Minimum donation is $1.00').max(5000000, 'Maximum donation is $50,000'),
  donorName: z.string().optional(),
  donorEmail: z.string().email('Invalid email format').optional().or(z.literal('')),
  message: z.string().max(500).optional(),
})

// Event
export const eventCreateSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().min(1, 'Description is required'),
  shortDescription: z.string().min(1, 'Short description is required').max(300),
  eventDate: z.string().or(z.date()),
  location: z.string().optional().nullable(),
  coverImageUrl: z.string().url().optional().nullable(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
})

export const eventUpdateSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().min(1).optional(),
  shortDescription: z.string().min(1).max(300).optional(),
  eventDate: z.string().or(z.date()).optional(),
  location: z.string().optional().nullable(),
  coverImageUrl: z.string().url().optional().nullable(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
})

// Content
export const contentUpdateSchema = z.object({
  value: z.string().min(1, 'Value is required'),
})

// Auth
export const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(1, 'Password is required'),
})
