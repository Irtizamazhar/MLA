/**
 * Loads the site's current copy into the database.
 *
 * Every value below is read from the same modules the pages render, so the
 * seed cannot describe a site that differs from the one being served. Run it
 * again after editing those modules and the tables are rebuilt to match.
 *
 * Only the content tables are cleared. Enquiries, admin users, sessions and the
 * activity log are left alone — those hold real records, not copy.
 */

import { PrismaClient } from "@prisma/client";

import { NAV_ITEMS, FOOTER_LINKS, PRACTICE_AREAS, SITE, STATS, VALUES } from "../src/lib/content";
import { FAQ_GROUPS } from "../src/lib/faq";
import { GALLERY_ITEMS } from "../src/lib/gallery";
import { LIBRARY_BOOKS } from "../src/lib/library";
import { TEAM_MEMBERS } from "../src/lib/team";

const prisma = new PrismaClient();

/**
 * The three "collection focus" cards are still written inline in
 * LibraryCollections.tsx, so they are repeated here rather than imported. Once
 * the admin panel owns them, that component should read the table instead.
 */
const LIBRARY_COLLECTIONS = [
  {
    indexLabel: "01",
    title: "Legal References",
    text: "Core texts and practical reference material for navigating legal questions with care.",
    icon: "BookOpen",
  },
  {
    indexLabel: "02",
    title: "Practice Insights",
    text: "Guides and explanatory resources shaped around the areas in which we advise clients.",
    icon: "Scale",
  },
  {
    indexLabel: "03",
    title: "Court & Procedure",
    text: "Useful material on legal process, forums, and the preparation a matter may require.",
    icon: "Landmark",
  },
];

async function main() {
  console.log("Clearing content tables…");

  // FaqItem first: it holds the foreign key onto FaqGroup.
  await prisma.faqItem.deleteMany();
  await prisma.faqGroup.deleteMany();
  await prisma.galleryItem.deleteMany();
  await prisma.teamMember.deleteMany();
  await prisma.book.deleteMany();
  await prisma.libraryCollection.deleteMany();
  await prisma.statistic.deleteMany();
  await prisma.value.deleteMany();
  await prisma.practiceArea.deleteMany();
  await prisma.navItem.deleteMany();

  console.log("Seeding site settings…");
  await prisma.siteSetting.upsert({
    where: { id: 1 },
    update: {
      name: SITE.name,
      wordmarkLead: SITE.wordmark.lead,
      wordmarkTrail: SITE.wordmark.trail,
      tagline: SITE.tagline,
      description: SITE.description,
      email: SITE.email,
      phone: SITE.phone,
      linkedin: SITE.linkedin,
      linkedinName: SITE.linkedinName,
    },
    create: {
      id: 1,
      name: SITE.name,
      wordmarkLead: SITE.wordmark.lead,
      wordmarkTrail: SITE.wordmark.trail,
      tagline: SITE.tagline,
      description: SITE.description,
      email: SITE.email,
      phone: SITE.phone,
      linkedin: SITE.linkedin,
      linkedinName: SITE.linkedinName,
    },
  });

  console.log("Seeding navigation…");
  await prisma.navItem.createMany({
    data: [
      ...NAV_ITEMS.map((item, sort) => ({
        label: item.label,
        href: item.href,
        placement: "nav",
        sort,
        isReady: item.ready,
      })),
      ...FOOTER_LINKS.map((item, sort) => ({
        label: item.label,
        href: item.href,
        placement: "footer",
        sort,
        isReady: item.ready,
      })),
    ],
  });

  console.log("Seeding practice areas…");
  await prisma.practiceArea.createMany({
    data: PRACTICE_AREAS.map((area, sort) => ({
      slug: area.id,
      title: area.title,
      description: area.description,
      icon: area.icon,
      sort,
    })),
  });

  console.log("Seeding values…");
  await prisma.value.createMany({
    data: VALUES.map((value, sort) => ({
      indexLabel: value.index,
      title: value.title,
      description: value.description,
      sort,
    })),
  });

  console.log("Seeding statistics…");
  await prisma.statistic.createMany({
    data: STATS.map((stat, sort) => ({
      scope: "home",
      value: stat.value,
      suffix: stat.suffix,
      label: stat.label,
      sort,
    })),
  });

  console.log("Seeding library collections…");
  await prisma.libraryCollection.createMany({
    data: LIBRARY_COLLECTIONS.map((collection, sort) => ({ ...collection, sort })),
  });

  console.log("Seeding books…");
  await prisma.book.createMany({
    data: LIBRARY_BOOKS.map((book, sort) => ({
      title: book.title,
      author: book.author,
      category: book.category,
      year: book.year,
      edition: book.edition,
      description: book.description,
      sort,
    })),
  });

  console.log("Seeding team…");
  await prisma.teamMember.createMany({
    data: TEAM_MEMBERS.map((member, sort) => ({
      name: member.name,
      position: member.position,
      practice: member.practice,
      monogram: member.monogram,
      image: member.image ?? null,
      // Stored newline-separated so the panel can edit each as one field.
      bio: member.bio.join("\n"),
      credentials: member.credentials.join("\n"),
      profileHref: member.profileHref ?? null,
      sort,
    })),
  });

  console.log("Seeding gallery…");
  await prisma.galleryItem.createMany({
    data: GALLERY_ITEMS.map((item, sort) => ({
      title: item.title,
      caption: item.caption,
      category: item.category,
      date: item.date,
      shape: item.shape,
      image: item.image ?? null,
      sort,
    })),
  });

  console.log("Seeding FAQ…");
  for (const [sort, group] of FAQ_GROUPS.entries()) {
    await prisma.faqGroup.create({
      data: {
        slug: group.id,
        title: group.title,
        sort,
        items: {
          create: group.items.map((item, itemSort) => ({
            question: item.question,
            answer: item.answer,
            sort: itemSort,
          })),
        },
      },
    });
  }

  const counts = {
    navItems: await prisma.navItem.count(),
    practiceAreas: await prisma.practiceArea.count(),
    values: await prisma.value.count(),
    statistics: await prisma.statistic.count(),
    libraryCollections: await prisma.libraryCollection.count(),
    books: await prisma.book.count(),
    teamMembers: await prisma.teamMember.count(),
    galleryItems: await prisma.galleryItem.count(),
    faqGroups: await prisma.faqGroup.count(),
    faqItems: await prisma.faqItem.count(),
  };

  console.log("\nSeeded:");
  for (const [table, count] of Object.entries(counts)) {
    console.log(`  ${table.padEnd(20)} ${count}`);
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
