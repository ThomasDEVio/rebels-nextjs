import { useContracts } from "../contexts/contracts";
import { dispatchQuery } from "../contracts/sg721/messages/query";

export default function Test() {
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

getOwner();
return <div>Test</div>;
}
