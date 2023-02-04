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

  async function getTokenForWallet(wallet) {
    //stars1nv3hljcrnq23z0lmm2v7ffhpd95fmkzcnjdq8pc4z36mg3yevlvq7689gr
    //stars1rzhh7zus2p04qlkg9zhjng2m8d04preh3le8um9tnl9ucg8qr8rq9swald
    const contractMessages = contract?.use("stars1nv3hljcrnq23z0lmm2v7ffhpd95fmkzcnjdq8pc4z36mg3yevlvq7689gr");
    const result = await dispatchQuery({
      messages: contractMessages,
      type: "tokens",
      address: wallet,
      //'stars1r37j8sw90w48as3tvqket6swetkrch36cvkq84',
    });
    return result;
  }

  if (req.method === "GET") {
    let wallet = req.query.wallet || "stars1r37j8sw90w48as3tvqket6swetkrch36cvkq84";
    getTokenForWallet(wallet).then((result) => {
      res.status(200).json(result);
    });
  }
}
