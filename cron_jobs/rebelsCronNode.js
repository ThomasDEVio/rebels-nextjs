var cron = require("node-cron");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const fetch = require("node-fetch");

const rebels_address = process.env.REBELS_ADDRESS;
const onna_address = process.env.ONNA_ADDRESS;

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function burnPointsForWallet(wallet, pointsToBurn, reason, collection, token_id) {
  if (reason?.length > 0) {
    await prisma.logs.create({
      data: {
        log_type: "burn",
        log_message: `burning ${pointsToBurn} points for ${wallet} because ${reason} from ${collection} ${token_id}`,
        log_data: {
          wallet: wallet,
          pointsToBurn: pointsToBurn,
          reason: reason,
          collection: collection,
          token_id: token_id,
        },
      },
    });
  } else {
    console.log("no reason given for burning points");
  }
  let burned = await prisma.burned.findUnique({
    where: {
      wallet: wallet,
    },
  });
  if (!burned) {
    await prisma.burned.create({
      data: {
        wallet: wallet,
        points_burned: pointsToBurn,
      },
    });
    return true;
  } else {
    await prisma.burned.update({
      where: {
        wallet: wallet,
      },
      data: {
        points_burned: burned.points_burned + pointsToBurn,
        latest_burn_date: new Date(),
      },
    });
    return true;
  }
}
async function addPointsToNFTs() {
  var startTime = performance.now();
  const stakedNFTs = await prisma.nfts.findMany({
    where: {
      staked: true,
    },
  });
  //get sum of points_balance for all nfts
  const nfts_points_balance = await prisma.nfts.aggregate({
    _sum: {
      points_balance: true,
    },
  });
  const sum_points_balance_predistribution = nfts_points_balance._sum.points_balance;
  if (sum_points_balance_predistribution > 1500000) {
    return false;
  }

  for (let i = 0; i < stakedNFTs.length; i++) {
    let points_cap = stakedNFTs[i].points_cap;
    let points_to_add = stakedNFTs[i].points_per_period;
    let points_balance = stakedNFTs[i].points_balance;
    if (points_balance + points_to_add <= points_cap || points_cap == 0) {
      const updatedNFT = await prisma.nfts.update({
        where: {
          id: stakedNFTs[i].id,
        },
        data: {
          points_balance: { increment: points_to_add },
          points_earned: { increment: points_to_add },
        },
      });
      if (!updatedNFT) {
        let message = `ERROR: NFT ${stakedNFTs[i].name} couldn't update points! from ${stakedNFTs[i].points_balance} to ${
          stakedNFTs[i].points_balance + points_to_add
        } OWNER: ${updatedNFT.wallet}`;
        await prisma.logs.create({
          data: {
            log_type: "error",
            log_message: message,
            log_data: JSON.stringify({
              nft: stakedNFTs[i],
              points_to_add,
            }),
          },
        });
        console.log(message);
      }
    } else {
      //nft has reached points cap
      const updatedNFTToCap = await prisma.nfts.update({
        where: {
          id: stakedNFTs[i].id,
        },
        data: {
          points_balance: points_cap,
        },
      });
      if (updatedNFTToCap) {
        console.log(`NFT ${stakedNFTs[i].name} has reached points cap!`);
      }
    }
  }

  const nfts_points_balance_postdistribution = await prisma.nfts.aggregate({
    _sum: {
      points_balance: true,
    },
  });
  const sum_points_balance_postdistribution = nfts_points_balance_postdistribution._sum.points_balance;
  const points_distributed_today = sum_points_balance_postdistribution - sum_points_balance_predistribution;

  await prisma.logs.create({
    data: {
      log_type: "points_distribution",
      log_message: `Points distribution done ${points_distributed_today} distributed! Sum of points before distribution: ${sum_points_balance_predistribution} Sum of points after distribution: ${sum_points_balance_postdistribution}`,
      log_data: JSON.stringify({
        sum_points_balance_predistribution,
        sum_points_balance_postdistribution,
        points_distributed_today,
        number_of_nfts_distributed_to: stakedNFTs.length,
        unique_wallets_number: stakedNFTs.map((nft) => nft.wallet).filter((value, index, self) => self.indexOf(value) === index).length,
      }),
    },
  });

  var endTime = performance.now();
  console.log(`Adding points to NFTs done! It took ${(endTime - startTime) / 1000} seconds`);
  return true;
}

const startOwnersRefresh = async () => {
  await refreshOwnersOfAllNFTs("rebels");
  await refreshOwnersOfAllNFTs("onna");

  const timeNow = new Date();
  await sleep(1000);
  console.log("All collections refreshed and updated to database done! " + timeNow.toString());
  return true;
};
async function refreshOwnersOfAllNFTs(which_collection) {
  let contractAddress;
  if (which_collection === "rebels") {
    contractAddress = rebels_address;
  } else if (which_collection === "onna") {
    contractAddress = onna_address;
  }

  const nfts = await prisma.nfts.findMany({
    where: {
      collection: which_collection,
      // wallet: { not: "" },
    },
  });

  for (let i = 1; i <= nfts.length; i++) {
    let token_id = nfts[i - 1].token_id;
    const result = await getOwnerOfNFT(contractAddress, token_id);
    if (result?.owner) {
      // console.log("NFT " + token_id + " owner is " + result.owner + " (collection: " + which_collection)
      const nft = await prisma.nfts.findMany({
        where: {
          token_id,
          collection: which_collection,
        },
      });
      let from = nft[0]?.wallet;
      if (nft[0].wallet === result.owner) {
        continue;
      }

      const update_nft = await prisma.nfts.updateMany({
        where: {
          token_id: token_id,
          collection: which_collection,
        },
        data: {
          wallet: result.owner,
          staked: false,
          date_staked: undefined,
          points_balance: 0,
          points_earned: 0,
          points_spent: 0,
          latest_change: new Date().getTime().toString(),
        },
      });
      if (update_nft.length > 1) {
        console.log("FATAL ERROR: NFT " + token_id + " has more than one entry in database!");
        continue;
      }
      if (update_nft) {
        const points_lost = nft[0].points_balance;
        const burnedPoints = await burnPointsForWallet(nft[0].wallet, points_lost, "NFT transfered", nft[0].collection, nft[0].token_id);
        if (burnedPoints) {
          console.log(`Updated NFT ${which_collection} ${token_id} from ${from} to ${result.owner}, points reset`);
          await prisma.logs.create({
            data: {
              log_type: "updateNFT",
              log_message: `Updated NFT ${which_collection} ${token_id} from ${from} to ${result.owner}, points reset`,
              log_data: {
                collection: which_collection,
                token_id: token_id,
                from: from,
                to: result.owner,
              },
            },
          });
        } else {
          console.log(`Error: Failed to burn points for listing NFT ${nft.collection} ${nft.token_id}`);
        }
      } else {
        await prisma.logs.create({
          data: {
            log_type: "error",
            log_message: `Failed to update NFT ${which_collection} ${token_id} from ${from} to ${result.owner}`,
            log_data: {
              collection: which_collection,
              token_id: token_id,
              from: from,
              to: result.owner,
            },
          },
        });
        console.log(`Error: Failed to update NFT ${which_collection} ${token_id} from ${from} to ${result.owner}`);
      }
    } else {
      // console.log('perhaps burned? ', token_id, which_collection)
      //set the wallet to empty string
      // const update_nft = await prisma.nfts.updateMany({
      //   where: {
      //     token_id: token_id,
      //     collection: which_collection,
      //   },
      //   data: {
      //     wallet: "",
      //     staked: false,
      //     date_staked: undefined,
      //     points_balance: 0,
      //     points_earned: 0,
      //     points_spent: 0,
      //     latest_change: new Date().getTime().toString(),
      //   },
      // });
      // if (update_nft) {
      //   console.log("Probably burned tokenId, set wallet to empty " + token_id, which_collection);
      //   // maybe in future, for now its okay like this
      // }
    }
  }
}

async function getOwnerOfNFT(contractAddress, tokenID) {
  try {
    await sleep(10);
    //make api call to our api/getOwnerOfNFT
    return await fetch(`${process.env.ABSOLUTE_URL}/api/getOwnerOfNFT?contractAddress=${contractAddress}&tokenID=${tokenID}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        return data;
      });
  } catch (error) {
    // console.log(error);
    console.log("Error getting owner of NFT " + tokenID + " " + contractAddress);
    return false;
  }
}

async function midnightJob() {
  try {
    const ownersRefresh = await startOwnersRefresh();
    if (ownersRefresh) {
      console.log("All NFT owners are checked and updated to database");
    } else {
      console.log("Could not check owners of nfts, error!!!");
    }
  } catch (error) {
    console.log("Error checking owners of nfts");
    console.log(error);
  }
  const addingPointsToNFTs = await addPointsToNFTs();
  if (!addingPointsToNFTs) {
    console.log("Midnight job FAILED ERROR!!!!!! points are not added to NFTs or users");
  } else {
    console.log("Midnight job done, added all points to NFTs and users " + new Date().toString());
  }
}

//run a cron task every 2 hrs
cron.schedule("30 */2 * * *", async () => {
  console.log("running a task every 2 hours");
  startOwnersRefresh();
});

cron.schedule("0 0 * * *", async () => {
  console.log("running a task every midnight");

  midnightJob().catch((error) => {
    console.log("error on midnight job");
    console.log(error);
  });
});

console.log("rebelsCronNode.js for stargaze V2023 feb has started! --burning disabled ");

startOwnersRefresh();
