import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("[seed] Seed started...");

  const existingPatientsCount = await prisma.patient.count();
  if (existingPatientsCount > 0) {
    console.log(
      `[seed:patients] Removing all ${existingPatientsCount} existing patient(s)...`
    );

    const { count } = await prisma.patient.deleteMany();
    console.log(`[seed:patients] Removed ${count} patients.`);
  } else {
    console.log("[seed:patients] No patients to remove.");
  }

  const patients = [
    {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      dob: new Date("1980-01-01"),
      mrn: "12345678",
    },
    {
      id: 2,
      firstName: "Jane",
      lastName: "Smith",
      dob: new Date("1975-05-15"),
      mrn: "23456789",
    },
    {
      id: 3,
      firstName: "Mary",
      lastName: "Brown",
      dob: new Date("1990-09-20"),
      mrn: "34567890",
    },
  ];

  const added = await prisma.patient.createMany({ data: patients });
  console.log(`[seed:patients] Added ${added.count} patient(s).`);

  console.log("[seed] Seed completed successfully!");
}

main()
  .catch((error) => {
    console.error("[seed] Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
