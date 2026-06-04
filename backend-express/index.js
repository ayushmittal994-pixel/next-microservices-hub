import { PrismaClient } from "@prisma/client";

const Prisma = new PrismaClient({});

const main = async () => {
//   const user = await Prisma.user.createMany ({
//     // data: {
//     //   name: "Ayush",
//     //   age: 22,
//     // },
//     data:[
//         {name:"Mahes" , age:21},
//         {name:"Sures" , age:22},
//         {name:"Kris" , age:11},
//     ]
//   });
//   console.log("Created User: ", user);
// const users = await Prisma.user.findUnique({
//     where:{id:2}
// });

// const UpdatedUser = await Prisma.user.update({
//     where:{id:3},
//     data:{
//         name:"Priyansh",
//         age:24
//     }
// })
// console.log(UpdatedUser);

// const deleteUser = await Prisma.user.delete({
//     where:{id:4}
// })
// console.log(deleteUser);

const users = await Prisma.user.findMany();
console.log(users);


};

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await Prisma.$disconnect();
  });
