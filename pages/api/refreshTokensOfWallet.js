//@ts-nocheck
import prisma from "../../components/prisma";
import { dispatchQuery } from "../../contracts/sg721/messages/query";
import { SG721 as initContract } from "../../contracts/sg721/contract";
import { SigningCosmWasmClient } from "@cosmjs/cosmwasm-stargate";

export default async function handle(req, res) {
  const createQueryClient = () => {
    return SigningCosmWasmClient.connect("https://rpc.stargaze-apis.com/");
  };

  let Client = await createQueryClient();
  const contract = initContract(Client, "stars");

  const rebels_address = process.env.REBELS_ADDRESS;
  const onna_address = process.env.ONNA_ADDRESS;

  if (req.method === "GET") {
    let wallet = req.query.wallet.toLowerCase();
    // let wallet = "stars1hdllvadge2llv9r857qncjzdapawpscp78sc9v";
    const tokensForWallet = await getTokenForWallet(wallet);
    const statusOfRefreshTokensForWallet = await refreshTokensForWallet(wallet, tokensForWallet);

    return res.status(200).json(statusOfRefreshTokensForWallet);
  }

  async function refreshTokensForWallet(wallet, tokensForWallet) {
    let tokensFromDatabase = await prisma.nfts.findMany({
      where: {
        wallet: wallet,
      },
      select: {
        token_id: true,
        collection: true,
        wallet: true,
      },
    });

    console.log(tokensForWallet)
    // console.log(tokensFromDatabase)

    //for each nft found in database, check if it is in the tokensForWallet object and wallets match
    for (let i = 0; i < tokensFromDatabase.length; i++) {
      let token_id = tokensFromDatabase[i].token_id;
      let collection = tokensFromDatabase[i].collection;
      let wallet = tokensFromDatabase[i].wallet;
      if (tokensForWallet[collection]) {
        if (tokensForWallet[collection].tokens.includes(token_id.toString())) {
          //nothing
        }else{
          //if it is not in the tokensForWallet object, means it has a new wallet, update wallet, get new wallet from api
          let newOwner = await getOwnerForToken(collection, token_id);
          if (newOwner == null) {
            console.log("FATAL Error getting new owner for token: ", token_id, " in collection: ", collection, " for wallet: ", wallet);
            continue;
          }
          if(newOwner == wallet){
            // console.log("FATAL Error, new owner is the same as old owner for token: ", token_id, " in collection: ", collection, " for wallet: ", wallet);
            continue;
          }
          console.log("Updating token: ", token_id, " in collection: ", collection, " for wallet: ", wallet)
          let updatedToken = await prisma.nfts.updateMany({
            where: {
              token_id: parseInt(token_id),
              collection: collection,
            },
            data: {
              wallet: newOwner,
              staked: false,
              date_staked: undefined,
              points_balance: 0,
              points_earned: 0,
              points_spent: 0,
              latest_change: new Date().getTime().toString(),
            },
          });
          if (!updatedToken) {
            console.log("FATAL Error updating token: ", token_id, " in collection: ", collection, " for wallet: ", wallet);
            return false;
          }else{
            await prisma.logs.create({
              data: {
                log_type: "updateNFT",
                log_message: `Updated NFT ${collection} ${token_id} from ${wallet} to ${newOwner}, points reset`,
                log_data: {
                  collection: collection,
                  token_id: token_id,
                  from: wallet,
                  to: newOwner,
                },
              },
            });
          }
        }
      } else {
        console.log("Fatal error, collection not found: ", collection);
      }
    }

    return true;
  }

  async function getOwnerForToken(collection, tokenId) {
    let contractAddress = collection === "rebels" ? rebels_address : onna_address;
    try {
      const contractMessages = contract?.use(contractAddress); //rebels or onna
      const result = await dispatchQuery({
        messages: contractMessages,
        type: "owner_of",
        tokenId: tokenId.toString(),
      });
      return result.owner;
    } catch (e) {
      console.log(e);
      return null;
    }
  }

  async function getTokenForWallet(wallet) {
    const rebels = await getTokenForWalletFromContract(rebels_address, wallet);
    const onna = await getTokenForWalletFromContract(onna_address, wallet);
    return { rebels, onna };
  }

  async function getTokenForWalletFromContract(contractAddress, wallet) {
    try {
      const contractMessages = contract?.use(contractAddress); //rebels or onna
      const result = await dispatchQuery({
        messages: contractMessages,
        type: "tokens",
        address: wallet,
      });
      return { ...result, wallet, contractAddress };
    } catch (e) {
      return { error: e, wallet, contractAddress };
    }
  }
}
