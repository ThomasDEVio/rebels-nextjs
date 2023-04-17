import prisma from "../../components/prisma";

export default async function handle(req, res) {
  //if post
  if (req.method === "POST") {
    //get marketpalce table
    const marketplace = await prisma.marketplace.findMany({
      orderBy: [
        {
          date: "desc",
        }
      ],
    });
    //reorder marketplace table, make sure the raffles with winners are last, and the raffles without winners are first
    let reorderedMarketplace = [];
    marketplace.forEach((raffle) => {
      if (raffle.winner) {
        reorderedMarketplace.push(raffle);
      } else {
        reorderedMarketplace.unshift(raffle);
      }
    });

    //return marketplace table
    return res.status(200).json(reorderedMarketplace);
  }
}
