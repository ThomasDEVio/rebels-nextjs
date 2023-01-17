import prisma from "../../components/prisma";
import { verifyKeplrSignature } from "@hanchon/evmos-keplr-message-verifier";

export default async function handle(req, res) {
  if (req.method === "POST") {
    try {
      //get data from post body
      let object = req.body;
      let data = await verifyMessage(object);
      return res.status(200).json(data);
    } catch (error) {
      console.log(error);
      return res.status(200).json("Error");
    }
  } else if (req.method === "GET") {
    //not allowed
    res.status(201).send("GET");
  }
}

async function verifyMessage(object) {
  console.log(object);
// Address, message and signature are the same as the previous step
const validSignature = verifyKeplrSignature(object.address, object.signature.pub_key.value, "somethingf", object.signature)
// if validSignature === true, the message was signed by that address

  if (validSignature) {
    console.log("Signature is valid");
    console.log(validSignature);
    return "da"
  } else {
    console.log("Signature is invalid");
    return  "nu"
  }
}
