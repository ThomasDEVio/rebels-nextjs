import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "GET") {
    try {
        //stars14y0q8r9mdx7aw3khh8l7mzerww2nfu784mk6pu       --big wallet
      let wallet = req.query.wallet.toLowerCase();
      if (wallet.length == 44) {
        let data = await getNFTsForWallet(wallet);
        if (data.nftsFromDB.length == 0) {
          return res.status(200).json("Empty");
        } else {
          return res.status(200).json(data);
        }
      } else {
        return res.status(200).json("Error");
      }
    } catch (error) {
      console.log(error);
      return res.status(200).json("Error");
    }
  } else if (req.method === "POST") {
    res.status(201).send("POST");
  }

  async function getNFTsForWallet(wallet) {
    const nftsFromDB = await prisma.nfts.findMany({
      where: { wallet: wallet },
    });
    return { nftsFromDB };
  }
}
