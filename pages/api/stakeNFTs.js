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
        let data = await stakeNFTs(wallet, items);
        if (data?.length == 0) {
          return res.status(200).json("Empty");
        } else {
          return res.status(200).json(data);
        }
      } else {
        return res.status(500).json("Error on stake 1");
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json("Error on stake 2");
    }
  }

  async function stakeIndividualNFT(collection, token_id, wallet) {
    let nft;
    try {
      nft = await prisma.nfts.findMany({
        where: { token_id, collection },
      });
    } catch (error) {
      console.log("Error on stake on staking NFTS ", collection, token_id, wallet);
      console.log(error);
    }
    if (nft[0]?.staked == true) {
      return "Already Staked";
    } else {
      let humanReadableDate = new Date();
      let update = await prisma.nfts.updateMany({
        where: { wallet, token_id, collection },
        data: { staked: true, date_staked: new Date(), latest_change: humanReadableDate  },
      });
      if (update) {
        return "Staked";
      } else {
        return "Error on stake";
      }
    }
  }

  async function stakeNFTs(wallet, items) {
    if (Object.keys(items).length === 0) {
      //must stake all users NFTs based on wallet
      try {
        let humanReadableDate = new Date();
        let finishedStaking = await prisma.nfts.updateMany({
          where: { wallet, staked: false },
          data: { staked: true, date_staked: new Date(), latest_change: humanReadableDate  },
        });

        if (finishedStaking) {
          console.log("Staked all NFTs for wallet " + wallet);
          
          let postStakedNFTS = await prisma.nfts.findMany({
            where: { wallet, staked: true},
          });
          return { status: "success", message: `staked_all`, data: postStakedNFTS };
        } else {
          return { status: "Error", message: `Error on stake 4` };
        }
      } catch (error) {
        console.log("Error on stake on staking all users NFTs " + wallet);
        console.log(error);
        return "Error on stake 3";
      }
    } else {
      //we have only one NFT
      let token_id = items.token_id;
      let which_collection = items.collection;

      let stake_response = await stakeIndividualNFT(which_collection, token_id, wallet);
      if (stake_response == "Staked") {
        return { status: "success", message: `Staked NFT nr. ${token_id} from ${which_collection} collection` };
      }
      if (stake_response == "Already Staked") {
        return { status: "warning", message: `NFT nr. ${token_id} from ${which_collection} collection is already staked` };
      }
    }
  }
}
