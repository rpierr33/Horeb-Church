// scripts/seed-admin.ts
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const DEFAULT_CONTENT: Record<string, string> = {
  hero_title: 'Welcome to Horeb Seventh-Day Church',
  hero_subtitle: 'A place of worship, fellowship, and spiritual growth',
  welcome_message:
    'We are a community of believers dedicated to worshipping God and serving our neighbors. Whether you are a longtime member or a first-time visitor, you are welcome here. Join us for worship, prayer, and fellowship as we grow together in faith.',
  about_title: 'About Horeb Seventh-Day Church',
  about_body:
    'Horeb Seventh-Day Church is a vibrant community of faith rooted in the teachings of the Bible. Our mission is to share the love of Christ through worship, community service, and spiritual education.\n\nWe believe in creating an inclusive environment where everyone can experience the grace and love of God. Our church family is diverse, united by our shared faith and commitment to living out the principles of Scripture in our daily lives.\n\nJoin us as we journey together in faith, hope, and love.',
  service_times:
    'Saturday Sabbath School: 9:30 AM\nSaturday Divine Worship: 11:00 AM\nWednesday Prayer Meeting: 7:00 PM',
  location_text: 'Horeb Seventh-Day Church\nContact us for location details',
  contact_email: 'info@horebsdc.org',
}

async function seed(): Promise<void> {
  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD

  if (!email || !password) {
    console.error('Error: SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD environment variables are required')
    console.error('Usage: SEED_ADMIN_EMAIL=admin@example.com SEED_ADMIN_PASSWORD=yourpassword npx ts-node scripts/seed-admin.ts')
    process.exit(1)
  }

  if (password.length < 8) {
    console.error('Error: Password must be at least 8 characters')
    process.exit(1)
  }

  console.log('Seeding admin user...')
  const passwordHash = await bcrypt.hash(password, 12)

  const admin = await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash, name: 'Admin' },
    create: {
      email,
      passwordHash,
      name: 'Admin',
      role: 'admin',
    },
  })

  console.log(`Admin user created/updated: ${admin.email} (ID: ${admin.id})`)

  console.log('Seeding default site content...')
  for (const [key, value] of Object.entries(DEFAULT_CONTENT)) {
    await prisma.siteContent.upsert({
      where: { key },
      update: {},
      create: { key, value },
    })
    console.log(`  Content key: ${key}`)
  }

  console.log('Seed complete!')
}

seed()
  .catch((error) => {
    console.error('Seed failed:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
