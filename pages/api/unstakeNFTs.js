import prisma from "../../components/prisma";
import { getCookie, deleteCookie } from "cookies-next";
import { ethers } from "ethers";

export default async function handle(req, res) {
  if (req.method === "GET") {
    res.status(201).send("GET");
  } else if (req.method === "POST") {
    try {
      let wallet = req.body.wallet.toLowerCase();
      let items = req.body.items;
      // let signedMessage = getCookie(wallet, { req, res });
      // const verified = ethers.utils
      //   .verifyMessage(process.env.NEXT_PUBLIC_SIGN_MESSAGE, signedMessage)
      //   .toLocaleLowerCase();

      // if (wallet !== verified) {
      //   console.log("Wallets don't match on stakeNFTs.js");
      //   console.log(wallet);
      //   console.log(verified);
      //   deleteCookie(wallet, { req, res });
      //   return res.status(500).json("Error on stake");
      // }

      if (wallet.length == 44) {
        let data = await unstakeNFTs(wallet, items);
        if (data?.length == 0) {
          return res.status(200).json("Empty");
        } else {
          return res.status(200).json(data);
        }
      } else {
        return res.status(500).json("Error on unstake 1");
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json("Error on unstake 2");
    }
  }

  async function unstakeIndividualNFT(collection, token_id, wallet) {
    let nft;
    try {
      nft = await prisma.nfts.findMany({
        where: { token_id, collection },
      });
    } catch (error) {
      console.log("Error on unstake on unstaking NFTS ", collection, token_id, wallet);
      console.log(error);
    }
    if (nft[0]?.staked == false) {
      return "Already unstaked";
    } else {
      let humanReadableDate = new Date();
      let update = await prisma.nfts.updateMany({
        where: { token_id, collection, wallet },
        data: { staked: false, date_staked: undefined, latest_change: humanReadableDate },
      });
      if (update) {
        return "Unstaked";
      } else {
        return "Error on unstake";
      }
    }
  }

  async function unstakeNFTs(wallet, items) {
    if (Object.keys(items).length === 0) {
      //must unstake all users NFTs based on wallet
      try {
        let humanReadableDate = new Date();
        let finishedUnstaking = await prisma.nfts.updateMany({
          where: { wallet, staked: true },
          data: { staked: false, date_staked: undefined, latest_change: humanReadableDate },
        });

        if (finishedUnstaking) {
          console.log("Unstaked all NFTs for wallet " + wallet);

          let postUnstakedNFTS = await prisma.nfts.findMany({
            where: { wallet, staked: true },
          });
          return { status: "success", message: `unstaked_all`, data: postUnstakedNFTS };
        } else {
          return { status: "Error", message: `Error on unstake 4` };
        }
      } catch (error) {
        console.log("Error on unstaking all users NFTs " + wallet);
        console.log(error);
        return { status: "Error", message: `Error on unstake 3` };
      }
    } else {
      //we have only one NFT
      let token_id = items.token_id;
      let which_collection = items.collection;

      let unstake_response = await unstakeIndividualNFT(which_collection, token_id, wallet);
      if (unstake_response == "Unstaked") {
        return { status: "success", message: `Unstaked NFT nr. ${token_id} from ${which_collection} collection` };
      }
      if (unstake_response == "Already unstaked") {
        return { status: "warning", message: `NFT nr. ${token_id} from ${which_collection} collection is already unstaked` };
      }
    }
  }
}
