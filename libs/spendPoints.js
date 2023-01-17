import prisma from "../components/prisma";
import sleep from "./sleep";

export default async function spendPointsForUser(wallet, pointsToSpend) {
  let totalPointsUserHasOnNfts = 0;
  //   console.log(wallet);
  //   console.log(pointsToSpend);

  const userInfo = await prisma.users.findUnique({
    where: { wallet },
  });
  if (!userInfo) return "User not found!";
  let usersPointsPreSpend = userInfo?.current_balance;

  if (usersPointsPreSpend < pointsToSpend) {
    console.log("user doesnt have enough points");
    return false;
  }

  const hellcats = await prisma.hellcats.findMany({
    where: { owner: wallet },
    orderBy: { points_balance: "desc" },
  });
  const hellhounds = await prisma.hellhounds.findMany({
    where: { owner: wallet },
    orderBy: { points_balance: "desc" },
  });
  const userNfts = hellcats.concat(hellhounds).sort((a, b) => b.points_balance - a.points_balance);

  Object.keys(userNfts).forEach(async (key) => {
    // console.log(userNfts[key]?.points_balance);
    totalPointsUserHasOnNfts += userNfts[key]?.points_balance;
  });
  console.log(totalPointsUserHasOnNfts);

  if (totalPointsUserHasOnNfts < pointsToSpend) {
    console.log("user doesnt have enough points");
    return false;
  }

  console.log("User has enough points & will be spending them now");
  return userNfts;
}

//find all users nfts, sort by points, find total nr of points
//make an array of all nfts, id/title/points/which_collection ordered by points
//check if all the nfts have enough points to spend, add them all
//check if user balance has enough points to spend

//substract 1 point from each nft until we have 0 points to spend INSIDE THE ARRAY, after we know how many points each of his NFTs should have THEN we update the database
// foreach pointToSpend, subtract 1 point from each nft, one after the other, jump over NFTs with 0 points
//after all points spent, update user balance
//on error, revert all changes, take snapshot of users nfts and balance before and after
