import { PrismaClient, UserRole, UserStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // 1. Create Default Organization
  const org = await prisma.org.upsert({
    where: { slug: 'gsdp-phoenix' },
    update: {},
    create: {
      name: 'GSDP Phoenix Labs',
      slug: 'gsdp-phoenix',
    },
  });

  console.log(`✅ Organization created/verified: ${org.name} (${org.id})`);

  // 2. Create Default Admin User
  const passwordHash = await bcrypt.hash('password123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@gsdp.com' },
    update: {
      status: UserStatus.ACTIVE,
      passwordHash: passwordHash,
    },
    create: {
      email: 'admin@gsdp.com',
      name: 'GSDP Admin',
      passwordHash: passwordHash,
      role: UserRole.PLATFORM_ADMIN,
      status: UserStatus.ACTIVE,
      orgId: org.id,
    },
  });

  console.log(`✅ Admin user created/verified: ${admin.email}`);

  console.log('🏁 Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
