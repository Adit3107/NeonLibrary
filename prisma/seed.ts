
import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // --- Seed Users ---
  console.log('Seeding users...');
  const users = [];
  const hashedPassword = await bcrypt.hash('password', 10);

  // Create admin user
  users.push({
    email: 'admin@neonlibrary.com',
    name: 'Admin User',
    password: hashedPassword,
    role: 'ADMIN',
  });
  
  // Create regular user for demo
   users.push({
    email: 'jane.doe@example.com',
    name: 'Jane Doe',
    password: hashedPassword,
    role: 'USER',
  });


  for (let i = 0; i < 998; i++) {
    users.push({
      email: faker.internet.email(),
      name: faker.person.fullName(),
      password: hashedPassword,
      role: 'USER',
    });
  }

  await prisma.user.createMany({
    data: users,
    skipDuplicates: true,
  });
  console.log('Users seeded.');

  // --- Seed Books ---
  console.log('Seeding books...');
  const books = [];
  const domains = [
    'Science Fiction', 'Fantasy', 'History', 'Programming', 'Mystery', 
    'Biography', 'Romance', 'Thriller', 'Cooking', 'Travel', 'Children', 'Self-Help'
  ];

  for (let i = 0; i < 5000; i++) {
    books.push({
      title: faker.commerce.productName() + ' ' + faker.hacker.noun(), // More book-like titles
      author: faker.person.fullName(),
      domain: faker.helpers.arrayElement(domains),
      isbn: faker.commerce.isbn(),
      pub_date: faker.date.past({ years: 20 }),
      quantity: faker.number.int({ min: 0, max: 25 }),
      description: faker.lorem.paragraphs(3),
    });
  }
  
  await prisma.book.createMany({
    data: books,
    skipDuplicates: true, // Based on unique ISBN
  });
  console.log('Books seeded.');

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
