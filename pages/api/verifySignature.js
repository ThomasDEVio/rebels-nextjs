// import prisma from "../../components/prisma";
// import { verifyKeplrSignature } from "@hanchon/evmos-keplr-message-verifier";

// export default async function handle(req, res) {
//   if (req.method === "POST") {
//     try {
//       //get data from post body
//       let object = req.body;
//       let data = await verifyMessage(object);
//       return res.status(200).json(data);
//     } catch (error) {
//       console.log(error);
//       return res.status(200).json("Error");
//     }
//   } else if (req.method === "GET") {
//     //not allowed
//     res.status(201).send("GET");
//   }
// }

// async function verifyMessage(object) {
//   console.log(object);
//   // Address, message and signature are the same as the previous step
//   //   const validSignature = verifyKeplrSignature(object.address, object.signature.pub_key.value, "somethingf", object.signature);
//   // if validSignature === true, the message was signed by that address
//   let data = Buffer.from("somethingf");
//   const validSignature = verifyADR36Amino(
//     "stars",
//     "stars1487lxvchzaxf0tvqs70tu99sl34gt5kf3tqeez",
//     "test",
//     new Uint8Array([
//       3, 37, 187, 253, 73, 177, 32, 8, 202, 8, 24, 166, 124, 250, 228, 238, 246, 56, 243, 68, 3, 142, 142, 165, 49, 161, 74, 88, 169, 189, 174, 146,
//       58,
//     ]),
//     object.signature.signature
//   );

//   if (validSignature) {
//     console.log("Signature is valid");
//     console.log(validSignature);
//     return "da";
//   } else {
//     console.log("Signature is invalid");
//     return "nu";
//   }
// }

// import { BACKGROUND_PORT, MessageRequester } from "@keplr-wallet/router";
// import { verifyADR36Amino } from "@keplr-wallet/cosmos";
// const {Buffer} = require('buffer');

// const Cosmos = require('@keplr-wallet/cosmos');

// async function verifyServerSide(object) {

//   const msg = Buffer.from("my message", 'hex').toString();
  
//   const prefix = "stars "; // change prefix for other chains...
  
//   const signatureBuffer = Buffer.from(signature, 'base64');
  
//   const uint8Signature = new Uint8Array(signatureBuffer); // Convert the buffer to an Uint8Array
  
//   const pubKeyValueBuffer = Buffer.from(key.value, 'base64'); // Decode the base64 encoded value
  
//   const pubKeyUint8Array = new Uint8Array(pubKeyValueBuffer); // Convert the buffer to an Uint8Array
  
//   const isRecovered = Cosmos.verifyADR36Amino(prefix, address, msg, pubKeyUint8Array, uint8Signature);
// }
