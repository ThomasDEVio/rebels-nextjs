import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "GET") {
    try {
      let wallet = req.query.wallet.toLowerCase();

      if (wallet.length == 44) {
        const statsForWallet = await prisma.nfts.aggregate({
          where: { wallet },
          _sum: { points_balance: true },
        });

        return res.status(200).json(statsForWallet?._sum?.points_balance || 0);
      } else {
        return res.status(200).json("Wrong wallet length " + wallet);
      }
    } catch (error) {
      console.log(error);
      return res.status(200).json(error);
    }
  } else if (req.method === "POST") {
    res.status(201).send("POST");
  }
}
