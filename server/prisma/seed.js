const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const categoriesWithServices = [
  {
    name: "🎓 Education & Tutoring",
    slug: "education-tutoring",
    description: "Academic tutoring, teaching, and learning support services",
    icon: "🎓",
    services: [
      "Private Tutor",
      "Mathematics Tutor",
      "English Tutor",
      "Science Tutor",
      "Computer/ICT Tutor",
      "University Subject Tutor",
      "Exam Preparation Tutor",
      "Assignment Guidance",
      "Academic Writing Support",
      "Research Assistant",
      "Thesis/Dissertation Consultant",
      "Music Teacher",
      "Language Teacher",
    ],
  },
  {
    name: "💼 Business & Professional Services",
    slug: "business-professional",
    description:
      "Consulting, business strategy, accounting, and professional advice",
    icon: "💼",
    services: [
      "Business Consultant",
      "Marketing Consultant",
      "Financial Consultant",
      "HR Consultant",
      "Business Plan Writer",
      "Accountant / Bookkeeper",
      "Tax Consultant",
      "Career Consultant",
      "CV / Resume Writer",
      "Interview Coach",
      "Research Consultant",
      "Project Consultant",
      "Administrative Assistant",
      "Virtual Assistant",
    ],
  },
  {
    name: "💻 Digital & Technology",
    slug: "digital-technology",
    description:
      "Software development, web design, IT support, and digital services",
    icon: "💻",
    services: [
      "Website Developer",
      "WordPress Developer",
      "Mobile App Developer",
      "Software Developer",
      "UI/UX Designer",
      "Graphic Designer",
      "Logo Designer",
      "Social Media Manager",
      "Digital Marketer",
      "SEO Specialist",
      "Data Entry Specialist",
      "IT Support Technician",
      "Computer Repair",
      "Cybersecurity Consultant",
      "Data Analyst",
      "Database Specialist",
    ],
  },
  {
    name: "🎨 Creative",
    slug: "creative",
    description: "Design, media production, writing, and creative work",
    icon: "🎨",
    services: [
      "Photographer",
      "Videographer",
      "Video Editor",
      "Photo Editor",
      "Graphic Designer",
      "Illustrator",
      "Animator",
      "Voice-over Artist",
      "Content Creator",
      "Copywriter",
      "Proofreader",
      "Translator",
      "Script Writer",
      "Event Decorator",
      "Makeup Artist",
    ],
  },
  {
    name: "📱 Social Media & Content",
    slug: "social-media-content",
    description:
      "Social media management, content creation, and online presence",
    icon: "📱",
    services: [
      "Facebook Page Manager",
      "TikTok Manager",
      "Instagram Manager",
      "Content Writer",
      "Social Media Designer",
      "Social Media Advertiser",
      "Product Photographer",
      "Short-form Video Editor",
      "Influencer",
      "UGC Creator",
    ],
  },
  {
    name: "🎉 Events",
    slug: "events",
    description: "Event planning, entertainment, catering, and event services",
    icon: "🎉",
    services: [
      "Event Photographer",
      "Event Videographer",
      "DJ",
      "MC",
      "Event Planner",
      "Decorator",
      "Caterer",
      "Makeup Artist",
      "Hairstylist",
      "Sound Technician",
      "Lighting Technician",
      "Invitation Designer",
    ],
  },
  {
    name: "✍️ Writing & Language",
    slug: "writing-language",
    description: "Writing, editing, translation, and language services",
    icon: "✍️",
    services: [
      "Article Writer",
      "Blog Writer",
      "Copywriter",
      "Proofreader",
      "Editor",
      "Translator",
      "Transcriptionist",
      "CV Writer",
      "Academic Editor",
      "Technical Writer",
    ],
  },
  {
    name: "📊 Business Tasks",
    slug: "business-tasks",
    description: "Administrative work, data entry, and business support tasks",
    icon: "📊",
    services: [
      "Data Entry",
      "Excel Specialist",
      "Microsoft Word Specialist",
      "PowerPoint Designer",
      "Internet Researcher",
      "Survey Assistant",
      "Bookkeeping",
      "Invoice Preparation",
      "Customer Support",
      "Appointment Scheduling",
      "Document Formatting",
    ],
  },
];

const malawianLocations = [
  "Blantyre",
  "Lilongwe",
  "Mzuzu",
  "Zomba",
  "Mangochi",
  "Kasungu",
  "Salima",
  "Dedza",
  "Karonga",
  "Nkhotakota",
  "Machinga",
  "Dowa",
  "Balaka",
  "Other",
];

async function main() {
  console.log("🌱 Starting seed...");

  // Seed Locations
  console.log("📍 Seeding locations...");
  for (const locationName of malawianLocations) {
    await prisma.location.upsert({
      where: { name: locationName },
      update: {},
      create: { name: locationName },
    });
  }
  console.log(`✅ Created ${malawianLocations.length} locations`);

  // Seed Categories and Services
  console.log("📚 Seeding categories and services...");
  let totalServices = 0;

  for (const catData of categoriesWithServices) {
    // Create or update category
    const category = await prisma.category.upsert({
      where: { slug: catData.slug },
      update: { description: catData.description },
      create: {
        name: catData.name,
        slug: catData.slug,
        description: catData.description,
        icon: catData.icon,
      },
    });

    // Create services for this category
    for (const serviceName of catData.services) {
      await prisma.service.upsert({
        where: {
          categoryId_name: {
            categoryId: category.id,
            name: serviceName,
          },
        },
        update: {},
        create: {
          categoryId: category.id,
          name: serviceName,
          description: `Professional ${serviceName} services`,
        },
      });
      totalServices++;
    }

    console.log(
      `✅ Created category "${category.name}" with ${catData.services.length} services`,
    );
  }

  console.log(`\n🎉 Seed completed!`);
  console.log(`📊 Summary:`);
  console.log(`   - Categories: ${categoriesWithServices.length}`);
  console.log(`   - Services: ${totalServices}`);
  console.log(`   - Locations: ${malawianLocations.length}`);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
