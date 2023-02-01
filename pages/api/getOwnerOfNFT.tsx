import { useContracts } from "../../contexts/contracts";
import { dispatchQuery } from "../../contracts/sg721/messages/query";

export default function handle(req, res) {

  if(req.method === 'GET'){
    getOwner().then((result) => {
      res.status(200).json(result);
    });
  }
  // async function getOwnersForFirst100() {
  //   const contractT = contract?.use("stars1rzhh7zus2p04qlkg9zhjng2m8d04preh3le8um9tnl9ucg8qr8rq9swald");

  //   for (let i = 1; i < 3; i++) {
  //     const result = await dispatchQuery({
  //       messages: contractT,
  //       type: "owner_of",
  //       tokenId: i.toString(),
  //       address: "stars1r37j8sw90w48as3tvqket6swetkrch36cvkq84",
  //       //'stars1r37j8sw90w48as3tvqket6swetkrch36cvkq84',
  //     });
  //     console.log(i, result);
  //   }
  // }
  // getOwnersForFirst100();
  
}
// eslint-disable-next-line react-hooks/rules-of-hooks
const { sg721: contract } = useContracts();
async function getOwner() {
  const contractT = contract?.use("stars1rzhh7zus2p04qlkg9zhjng2m8d04preh3le8um9tnl9ucg8qr8rq9swald");
  const result = await dispatchQuery({
    messages: contractT,
    type: "owner_of",
    tokenId: "1",
    address: "stars1r37j8sw90w48as3tvqket6swetkrch36cvkq84",
    //'stars1r37j8sw90w48as3tvqket6swetkrch36cvkq84',
  });
  console.log(result);
  return result;
}
