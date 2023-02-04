//@ts-nocheck

import { dispatchQuery } from "../../contracts/sg721/messages/query";
import { SG721 as initContract } from "../../contracts/sg721/contract";
import { SigningCosmWasmClient } from "@cosmjs/cosmwasm-stargate";

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
/// INSTEAD OF 2500 GET number of tokens minted for each contract, using num_tokens
export default async function handle(req, res) {
  const createQueryClient = () => {
    return SigningCosmWasmClient.connect("https://rpc.stargaze-apis.com/");
  };

  let Client = await createQueryClient();
  const contract = initContract(Client, "stars");

  async function getOwnerOfTokenID(tokenId) {
    const contractMessages = contract?.use("stars1rzhh7zus2p04qlkg9zhjng2m8d04preh3le8um9tnl9ucg8qr8rq9swald");
    const result = await dispatchQuery({
      messages: contractMessages,
      type: "owner_of",
      tokenId: tokenId.toString(),
    });
    return {result, tokenId};
  }
  async function getOwnersFor2500() {
    //    get owners of first 1000 tokens based on tokenID using getOwnerOfTokenID
    let owners = [];
    for (let i = 1; i <= 250; i++) {
      try {
        owners.push(await getOwnerOfTokenID(i));
      } catch (e) {
        owners.push('burned token nr: '+ i);
        // console.log(e);
      }
    }
    return owners;
  }

  if (req.method === "GET") {
    getOwnersFor2500().then((result) => {
      res.status(200).json(result);
    });
  }
}
