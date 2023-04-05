import prisma from "../../components/prisma";

export default async function handle(req, res) {
  //if post
  if (req.method === "POST") {
    //get marketpalce table
    const marketplace = await prisma.marketplace.findMany({
      orderBy: [
        {
          date: "desc",
        },
      ],
    });
    //return marketplace table
    return res.status(200).json(marketplace);
  }
}
