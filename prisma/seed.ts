import { prisma } from '../lib/prisma'; // 경로 확인 필요

async function main() {
  const category = await prisma.category.upsert({
    where: { name: 'free' },
    update: {},
    create: { name: 'free' },
  });
  console.log('🚀 ~ category:', category);

  for (const { name, title } of data) {
    const email = `${name}@email.com`;
    const rs = await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        name,
        email,
        post: { 
          create: { 
            title, 
            content: title, 
            category: { 
              connect: { id: category.id } 
            } 
          } 
        },
      },
    });
    console.log('🚀 ~ rs:', rs);
  }
}

const data = [
  {
    name: 'hong',
    title: 'post1',
  },
  {
    name: 'kim',
    title: 'post2',
  },
];

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('PrismaError>>', e);
    await prisma.$disconnect();
    process.exit(1);
  });