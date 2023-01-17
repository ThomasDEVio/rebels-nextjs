import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "GET") {
    try {
      let data = await getStakedPercentage();
      if (data?.length == 0) {
        return res.status(200).json("Empty");
      } else {
        return res.status(200).json(data);
      }
    } catch (error) {
      console.log(error);
      return res.status(200).json("Error");
    }
  } else if (req.method === "POST") {
    res.status(201).send("POST");
  }

  async function getStakedPercentage() {
    //get total NFTs from database where staked = true
    let totalNFTsStaked = await prisma.nfts.count({
      where: {
        staked: true,
      },
    });
    let totalNFTs = await prisma.nfts.count();

    //get percentage staked and return it
    let percentageStaked = (totalNFTsStaked / totalNFTs) * 100;
    // round to nearest 2 decimal places
    percentageStaked = Math.round((percentageStaked + Number.EPSILON) * 100) / 100;
    return { percentageStaked };
  }
}
