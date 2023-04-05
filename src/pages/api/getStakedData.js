import prisma from "../../components/prisma";

export default async function handle(req, res) {
  if (req.method === "GET") {
    try {
      let wallet = req.query.wallet.toLowerCase();
      if (wallet.length == 44) {
        let data = await getDataForWallet(wallet);
        if (data?.length == 0) {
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
  //fetching all data for users from db
  //get total NFTs staked from database
  //get number of NFTs staked owned by wallet
  //get daily earnings for wallet
  //get total earnings for wallet, total of all points held by their NFTs

  async function getDataForWallet(wallet) {
    //get total NFTs from database where staked = true
    let totalNFTsStaked = await prisma.nfts.count({
      where: {
        staked: true,
      },
    });
    let totalNFTsStakedByWallet = await prisma.nfts.count({
      where: {
        staked: true,
        wallet: wallet,
      },
    });
    let dailyEarningsForWallet = await prisma.nfts.aggregate({
      where: {
        staked: true,
        wallet: wallet,
      },
      _sum: {
        points_per_period: true,
      },
    });
    if(dailyEarningsForWallet._sum.points_per_period == null){
      dailyEarningsForWallet._sum.points_per_period = 0;
    }
    let totalEarningsForWallet = await prisma.nfts.aggregate({
      where: {
        wallet: wallet,
      },
      _sum: {
        points_balance: true,
      },
    });
    if(totalEarningsForWallet._sum.points_balance == null){
      totalEarningsForWallet._sum.points_balance = 0;
    }

    let dataObject = {
      totalNFTsStaked,
      totalNFTsStakedByWallet,
      dailyEarningsForWallet,
      totalEarningsForWallet,
    };
    return { ...dataObject };
  }
}
