//@ts-nocheck
import prisma from "../../components/prisma";
import { dispatchQuery } from "../../contracts/sg721/messages/query";
import { SG721 as initContract } from "../../contracts/sg721/contract";
import { SigningCosmWasmClient } from "@cosmjs/cosmwasm-stargate";

export default async function handle(req, res) {
  const createQueryClient = () => {
    return SigningCosmWasmClient.connect("https://rpc.stargaze-apis.com/");
  };

  console.log("refreshTokensOfWallet api called")
  let Client = await createQueryClient();
  const contract = initContract(Client, "stars");

  const rebels_address = process.env.REBELS_ADDRESS;
  const onna_address = process.env.ONNA_ADDRESS;

  if (req.method === "GET") {
    let wallet = req.query.wallet.toLowerCase();
    if(wallet?.length != 44) return false;
    const tokensForWallet = await getTokensForWallet(wallet);
    const statusOfRefreshTokensForWallet = await refreshTokensForWallet(wallet, tokensForWallet);
    return res.status(200).json(statusOfRefreshTokensForWallet);
  }

  async function getTokensForWallet(wallet) {
    let collections = {
      rebels: {
        tokens: [],
        address: rebels_address,
      },
      onna: {
        tokens: [],
        address: onna_address,
      },
    };

    for (let collection in collections) {
      let tokens = await getAllTokensForWalletFromContract(collections[collection].address, wallet);
      collections[collection].tokens = tokens?.tokens_To_Return;
    }
    return collections;
  }

  async function getAllTokensForWalletFromContract(contractAddress, wallet) {
    try {
      if (!wallet) {
        console.log('wtf no wallet provided1')
        return { error: "No wallet provided", wallet, contractAddress };
      }
      let tokens_To_Return = [];
      const contractMessages = contract?.use(contractAddress); //rebels or onna
      let result = await dispatchQuery({
        messages: contractMessages,
        type: "tokens_paginated",
        paginationKey: 0,
        address: wallet,
      });
      if (result.tokens.length < 30 || (result.tokens.length > 30 && result.tokens.length < 100)) {
        tokens_To_Return = [...tokens_To_Return, ...result.tokens];
      }
      if (result.tokens.length == 30 || result.tokens.length == 100) {
        //means we need to paginate
        tokens_To_Return = [...tokens_To_Return, ...result.tokens];
        let pagination = 1;
        while (result.tokens.length == 30 || result.tokens.length == 100) {
          result = await getTokensPaginated(contractAddress, wallet, pagination);
          tokens_To_Return = [...tokens_To_Return, ...result.tokens];
          pagination++;
        }

        if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") {
          console.log("length of initial_result.tokens: ", result.tokens.length);
          console.log("length of tokens_To_Return: ", tokens_To_Return.length);
        }
      }
      //before returning tokens_to_return, check if there are duplicates and remove them from the array
      let uniqueTokens = [...new Set(tokens_To_Return)];
      tokens_To_Return = uniqueTokens;

      return { tokens_To_Return };
    } catch (e) {
      console.log("error: ", e);
      return { error: e, wallet, contractAddress };
    }
  }

  async function getTokensPaginated(contractAddress, wallet, pagination) {
    if (!wallet) {
      console.log('wtf no wallet provided')
      return { error: "No wallet provided", wallet, contractAddress };
    }
    const contractMessages = contract?.use(contractAddress); //rebels or onna

    let result = await dispatchQuery({
      messages: contractMessages,
      type: "tokens_paginated",
      paginationKey: pagination,
      address: wallet,
    });
    return result;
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

    if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") {
      console.log(tokensForWallet);
      console.log(tokensFromDatabase);
    }

    //for each nft found in database, check if it is in the tokensForWallet object and wallets match
    for (let i = 0; i < tokensFromDatabase.length; i++) {
      let token_id = tokensFromDatabase[i].token_id;
      let collection = tokensFromDatabase[i].collection;
      let wallet = tokensFromDatabase[i].wallet;
      if (tokensForWallet[collection]) {
        if (tokensForWallet[collection].tokens.includes(token_id.toString())) {
          //nothing
        } else {
          //if it is not in the tokensForWallet object, means it has a new wallet, update wallet, get new wallet from api
          let newOwner = await getOwnerForToken(collection, token_id);
          if (newOwner == null) {
            console.log("FATAL Error getting new owner for token: ", token_id, " in collection: ", collection, " for wallet: ", wallet);
            continue;
          }
          if (newOwner == wallet) {
            console.log("Error1, new owner is the same as old owner for token: ", token_id, " in collection: ", collection, " for wallet: ", wallet);
            // continue;
          }
          console.log("Updating token: ", token_id, " in collection: ", collection, " for wallet: ", wallet);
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
          } else {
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

    //for each nft found in tokensForWallet, check if it is in the tokensFromDatabase object and wallets match
    for (let collection in tokensForWallet) {
      for (let i = 0; i < tokensForWallet[collection].tokens.length; i++) {
        let token_id = tokensForWallet[collection].tokens[i];
        let tokenFromDatabase = await prisma.nfts.findFirst({
          where: {
            token_id: parseInt(token_id),
            collection: collection,
          },
          select: {
            token_id: true,
            collection: true,
            wallet: true,
          },
        });
        if (tokenFromDatabase) {
          if (tokenFromDatabase.wallet == wallet) {
            //nothing
          } else {
            //if it is not in the tokensForWallet object, means it has a new wallet, update wallet, get new wallet from api
            let newOwner = await getOwnerForToken(collection, token_id);
            if (newOwner == null) {
              console.log("FATAL Error getting new owner for token: ", token_id, " in collection: ", collection, " for wallet: ", wallet);
              continue;
            }
            if (newOwner == wallet) {
              console.log(
                "Error2, new owner is the same as old owner for token: ",
                token_id,
                " in collection: ",
                collection,
                " for wallet: ",
                wallet
                , " newOwner: ", newOwner
              );
              // continue;
            }
            console.log("Updating token: ", token_id, " in collection: ", collection, " for wallet: ", wallet);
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
            } else {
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
          //if it is not in the tokensFromDatabase object, means it is a new token, add it to the database
          console.log("Should add new token: ", token_id, " in collection: ", collection, " for wallet: ", wallet);
        }
      }
    }

    return tokensForWallet;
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
}
