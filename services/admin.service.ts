// services/admin.service.ts
import { db } from '@/lib/db'
import type { AdminUser } from '@prisma/client'

export async function findAdminByEmail(email: string): Promise<AdminUser | null> {
  return db.adminUser.findUnique({ where: { email } })
}

export async function findAdminById(id: string): Promise<AdminUser | null> {
  return db.adminUser.findUnique({ where: { id } })
}
