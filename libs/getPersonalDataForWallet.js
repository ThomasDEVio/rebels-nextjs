import prisma from "../components/prisma";

export default async function getPersonalDataForWallet(wallet) {
    const statsForWallet = await prisma.nfts.aggregate({
      where: { wallet },
      _sum: { points_balance: true, special_points_balance: true},
    });
    const statsForStaked = await prisma.nfts.aggregate({
      where: { wallet, staked: true },
      _sum: { points_per_period: true, points_cap: true },
    });

    if (statsForWallet) {
      const pointsBurnedForWallet = await prisma.burned.findUnique({
        where: {
          wallet: wallet,
        },
        select: {
          points_burned: true,
        },
      });
      let userData = {
        wallet: wallet,
        RBLbalance: statsForWallet?._sum?.points_balance || 0,
        RBLEarnedDaily: statsForStaked?._sum?.points_per_period || 0,
        SpecialRBLBalance: statsForWallet?._sum?.special_points_balance || 0,
        totalRBLBurned: pointsBurnedForWallet?.points_burned || 0,
        maxRBLAvailable: statsForStaked?._sum?.points_cap || 0,
      };

      return { userData };
    } else {
      if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log("user not found");
      return { userData: null };
    }
  }