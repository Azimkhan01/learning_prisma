import { prisma } from './lib/prisma'

async function main() {
  const allUsers = await prisma.employee.findMany({
    select: {
      first_name: true,
      last_name: true,
      doj: true,
      salary: true,
      department: {
        select: {
          dept_name: true,
          location: true,
        },
      },
    },
  })

  console.log('All users:', JSON.stringify(allUsers, null, 2))
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
