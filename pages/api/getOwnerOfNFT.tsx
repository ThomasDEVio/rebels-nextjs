//@ts-nocheck

import { dispatchQuery } from "../../contracts/sg721/messages/query";
import { SG721 as initContract } from '../../contracts/sg721/contract'
import { SigningCosmWasmClient } from '@cosmjs/cosmwasm-stargate'

export default async function handle(req, res) {
  const createQueryClient = () => {
    return SigningCosmWasmClient.connect("https://rpc.stargaze-apis.com/")
  }
  

  let txSigner = "stars1r37j8sw90w48as3tvqket6swetkrch36cvkq84"//test
  // eslint-disable-next-line react-hooks/rules-of-hooks
  // const contract = initContract(SigningCosmWasmClient, txSigner)
  let Client = await createQueryClient();
      const contract = initContract(Client, txSigner)

  async function getOwner() {
    const contractT = contract?.use("stars1rzhh7zus2p04qlkg9zhjng2m8d04preh3le8um9tnl9ucg8qr8rq9swald");
    const result = await dispatchQuery({
      messages: contractT,
      type: "owner_of",
      tokenId: "1019",
      address: "stars1r37j8sw90w48as3tvqket6swetkrch36cvkq84",
      //'stars1r37j8sw90w48as3tvqket6swetkrch36cvkq84',
    });
    console.log(result);
    return result;
  }
  
  if(req.method === 'GET'){
    getOwner().then((result) => {
      res.status(200).json(result);
    });
  }
}
