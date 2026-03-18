// lib/cloudinary.ts
import { v2 as cloudinaryV2 } from 'cloudinary'

let _configured = false

function ensureConfigured(): void {
  if (!_configured) {
    cloudinaryV2.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    })
    _configured = true
  }
}

export const cloudinary = new Proxy(cloudinaryV2, {
  get(target, prop, receiver) {
    ensureConfigured()
    return Reflect.get(target, prop, receiver)
  },
})
