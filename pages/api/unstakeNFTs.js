import prisma from "../../components/prisma";
import { getCookie, deleteCookie } from "cookies-next";
import { ethers } from "ethers";

export default async function handle(req, res) {
  if (req.method === "GET") {
    res.status(201).send("GET");
  } else if (req.method === "POST") {
    try {
      let wallet = req.body.wallet.toLowerCase();
      let nft = req.body.nft;
      //   let signedMessage = getCookie(wallet, { req, res });
      //   const verified = ethers.utils
      //     .verifyMessage(process.env.NEXT_PUBLIC_SIGN_MESSAGE, signedMessage)
      //     .toLocaleLowerCase();

      //   if (wallet !== verified) {
      //     console.log("Wallets don't match on unstakeNFTs.js");
      //     console.log(wallet);
      //     console.log(verified);
      //     deleteCookie(wallet, { req, res });
      //     return res.status(500).json("Error");
      //   }

      if (wallet.length == 44) {
        let data = await unstakeNFTs(wallet, nft);
        if (data?.length == 0) {
          return res.status(200).json("Empty");
        } else {
          return res.status(200).json(data);
        }
      } else {
        return res.status(500).json("Error");
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json("Error");
    }
  }

  async function unstakeIndividualNFT(wallet, name) {
    let nft;
    try {
      nft = await prisma.nfts.findMany({
        where: { name },
      });
    } catch (error) {
      console.log("Error on staking NFTS ", name, wallet);
      console.log(error);
    }
    if (nft[0]?.staked == false) {
      console.log("already unstaked");
      return { status: "Error", message: `Already Unstaked"` };
    } else {
      //update first nft with the name and wallet
      let NftToUpdate = await prisma.nfts.findMany({
        where: { name, wallet },
      });
      //check we only have one
      if (NftToUpdate.length > 1) {
        console.log("Error on unstaking NFTS ", name, wallet);
        console.log("More than one NFT with the same name and wallet");
        return "Can't unstake yet! Possibly unrevealed NFTs";
      }
      let unixTimestamp = Math.round(new Date().getTime() / 1000);
      let update = await prisma.nfts.update({
        where: { id: NftToUpdate[0].id },
        data: { staked: false, date_staked: null, points_balance: 0, latest_change: unixTimestamp.toString() },
      });

      if (update) {
        console.log("Unstaked NFT: " + name + " for wallet: " + wallet)
        return "Unstaked";
      } else {
        return "Error";
      }
    }
  }

  async function unstakeNFTs(wallet, nfts) {
    if (Object.keys(nfts).length === 0) {
      //must unstake all users NFTs based on wallet
      console.log("Unstaking all NFTs for wallet: " + wallet);
      try {
        let nfts = await prisma.nfts.findMany({
          where: { wallet, staked: true },
        });

        for (let i = 0; i < nfts.length; i++) {
          let nft_name = nfts[i].name;
          await unstakeIndividualNFT(wallet, nft_name);
        }
         
        let postUnstakedNFTS = await prisma.nfts.findMany({
          where: { wallet},
        });

        return { status: "success", message: `unstaked_all`, data: postUnstakedNFTS };
      } catch (error) {
        console.log(error);
        return { status: "Error", message: `Error on unstake 4` };
      }
    } else {
      //we have only one NFT
      let token_id = nfts.token_id;
      let which_collection = nfts.collection;

      let unstake_response = await unstakeIndividualNFT(wallet, nfts.name);
      if (unstake_response == "Unstaked") {
        return { status: "success", message: `Unstaked NFT nr. ${token_id} from ${which_collection} collection` };
      }
      if (unstake_response == "Already unstaked") {
        return { status: "warning", message: `NFT nr. ${token_id} from ${which_collection} collection is already unstaked` };
      }
    }
  }
}
