//@ts-nocheck

import { dispatchQuery } from "../../contracts/sg721/messages/query";
import { SG721 as initContract } from "../../contracts/sg721/contract";
import { SigningCosmWasmClient } from "@cosmjs/cosmwasm-stargate";


export default async function handle(req, res) {
  const createQueryClient = () => {
    return SigningCosmWasmClient.connect("https://rpc.stargaze-apis.com/");
  };

  let Client = await createQueryClient();
  const contract = initContract(Client, "stars");

  async function getOwnerOfTokenID(tokenId) {
    const contractMessages = contract?.use("stars1rzhh7zus2p04qlkg9zhjng2m8d04preh3le8um9tnl9ucg8qr8rq9swald");//rebels or onna
    const result = await dispatchQuery({
      messages: contractMessages,
      type: "owner_of",
      tokenId: tokenId.toString(),
    });
    return {result, tokenId};
  }


  if (req.method === "GET") {
    let tokenID = req.query.tokenID || 1;
    getOwnerOfTokenID(tokenID).then((result) => {
      res.status(200).json(result);
    });
  }
}
