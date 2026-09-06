import { PrismaClient, type ProviderType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("DemoPass123", 12);

  const user = await prisma.user.upsert({
    where: { email: "demo@heldy.com" },
    update: {},
    create: {
      email: "demo@heldy.com",
      passwordHash,
      firstName: "Ada",
      lastName: "Okafor",
      phone: "+2348012345678",
      age: 30,
      gender: "female",
      bloodType: "O+",
      emergencyContactName: "Chidi Okafor",
      emergencyContactPhone: "+2348098765432",
    },
  });
  console.log("Seeded user:", user.email);

  const categories: Array<{ name: string; isCustom: boolean }> = [
    { name: "Lab Results", isCustom: false },
    { name: "X-Ray Reports", isCustom: false },
    { name: "Prescriptions", isCustom: false },
    { name: "Insurance", isCustom: true },
  ];
  for (const cat of categories) {
    await prisma.documentCategory.upsert({
      where: { userId_categoryName: { userId: user.id, categoryName: cat.name } },
      update: {},
      create: { userId: user.id, categoryName: cat.name, isCustom: cat.isCustom },
    });
  }
  console.log(`Seeded ${categories.length} categories`);

  const providers: Array<{
    name: string;
    type: ProviderType;
    specialty: string;
    city: string;
    state: string;
    phone: string;
    email: string;
    rating: number;
  }> = [
    { name: "City General Hospital", type: "HOSPITAL", specialty: "General", city: "Lagos", state: "Lagos", phone: "+2348012345678", email: "info@citygeneral.com", rating: 4.8 },
    { name: "City Lab", type: "DIAGNOSTIC_CENTER", specialty: "Diagnostics", city: "Lagos", state: "Lagos", phone: "+2348098765432", email: "hello@citylab.com", rating: 4.5 },
    { name: "Dr. Sarah Johnson", type: "SPECIALIST", specialty: "Cardiology", city: "Abuja", state: "FCT", phone: "+2348123456789", email: "dr.sarah@heartcare.com", rating: 4.9 },
  ];
  for (const p of providers) {
    const existing = await prisma.healthcareProvider.findFirst({ where: { providerName: p.name } });
    if (!existing) {
      await prisma.healthcareProvider.create({
        data: {
          providerName: p.name,
          providerType: p.type,
          specialty: p.specialty,
          city: p.city,
          state: p.state,
          country: "Nigeria",
          phone: p.phone,
          email: p.email,
          rating: p.rating,
        },
      });
    }
  }
  console.log(`Seeded ${providers.length} providers`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (err) => {
    console.error("Seed failed:", err);
    await prisma.$disconnect();
    process.exit(1);
  });