import { dispatchQuery } from "../../contracts/sg721/messages/query";
import { SG721 as initContract } from "../../contracts/sg721/contract";
import { SigningCosmWasmClient } from "@cosmjs/cosmwasm-stargate";

export default async function handle(req, res) {
  const createQueryClient = () => {
    return SigningCosmWasmClient.connect("https://rpc.stargaze-apis.com/");
  };

  let Client = await createQueryClient();
  const contract = initContract(Client, "stars");

  async function getOwnerOfTokenID(contractAddress, tokenId) {
   try{
    const contractMessages = contract?.use(contractAddress); //rebels or onna
    const result = await dispatchQuery({
      messages: contractMessages,
      type: "owner_of",
      tokenId: tokenId.toString(),
    });
    return { ...result, tokenId, contractAddress };
   }catch(e){
    return {error: e, tokenId, contractAddress};
   }
  }

  if (req.method === "GET") {
    let tokenID = req.query.tokenID;
    let contractAddress = req.query.contractAddress;
    if (contractAddress?.length != 64) {
      return res.status(400).json({ error: "contractAddress is not valid", contractAddress });
    }
    if (typeof tokenID != 'string') {
      return res.status(400).json({ error: "tokenID is not valid", tokenID });
    }
    await getOwnerOfTokenID(contractAddress, tokenID).then((result) => {
      return res.status(200).json(result);
    });
  }
}
