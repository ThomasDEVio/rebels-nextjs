import { serializeSignDoc } from "./serializeSignDoc";
import { Bech32Address } from "@keplr-wallet/cosmos";
const buffer_1 = require("buffer/");
const crypto_1 = require("@keplr-wallet/crypto");

function checkAndValidateADR36AminoSignDoc(signDoc, bech32PrefixAccAddr) {
  const hasOnlyMsgSignData = (() => {
    if (signDoc && signDoc.msgs && Array.isArray(signDoc.msgs) && signDoc.msgs.length === 1) {
      const msg = signDoc.msgs[0];
      return msg.type === "Confirm ownership";
    } else {
      return false;
    }
  })();
  if (!hasOnlyMsgSignData) {
    return false;
  }

  if (signDoc.memo !== "") {
    throw new Error("Memo should be empty string for ADR-36 signing");
  }
  if (signDoc.account_number !== "0") {
    throw new Error('Account number should be "0" for ADR-36 signing');
  }
  if (signDoc.sequence !== "0") {
    throw new Error('Sequence should be "0" for ADR-36 signing');
  }
  if (signDoc.fee.gas !== "0") {
    throw new Error('Gas should be "0" for ADR-36 signing');
  }

  const msg = signDoc.msgs[0];
  if (msg.type !== "Confirm ownership") {
    throw new Error(`Invalid type of ADR-36 sign msg: ${msg.type}`);
  }
  if (!msg.value) {
    throw new Error("Empty value in the msg");
  }
  const signer = msg.value.signer;
  if (!signer) {
    throw new Error("Empty signer in the ADR-36 msg");
  }
   Bech32Address.validate(signer, bech32PrefixAccAddr);
  const data = msg.value.data;
  if (!data) {
    throw new Error("Empty data in the ADR-36 msg");
  }
  const rawData = buffer_1.Buffer.from(data, "base64");
  // Validate the data is encoded as base64.
  if (rawData.toString("base64") !== data) {
    throw new Error("Data is not encoded by base64");
  }
  if (rawData.length === 0) {
    throw new Error("Empty data in the ADR-36 msg");
  }
  return true;
}
exports.checkAndValidateADR36AminoSignDoc = checkAndValidateADR36AminoSignDoc;
function makeADR36AminoSignDoc(signer, data) {
  if (typeof data === "string") {
    data = buffer_1.Buffer.from(data).toString("base64");
  } else {
    data = buffer_1.Buffer.from(data).toString("base64");
  }
  return {
    chain_id: "stargaze-1",
    account_number: "0",
    sequence: "0",
    fee: {
      gas: "0",
      amount: [{ denom: "ustars", amount: "0" }],
    },
    msgs: [
      {
        type: "Confirm ownership",
        value: {
          signer,
          data,
        },
      },
    ],
    memo: "",
  };
}
exports.makeADR36AminoSignDoc = makeADR36AminoSignDoc;
function verifyADR36AminoSignDoc(bech32PrefixAccAddr, signDoc, pubKey, signature) {
  if (!checkAndValidateADR36AminoSignDoc(signDoc, bech32PrefixAccAddr)) {
    throw new Error("Invalid sign doc for ADR-36");
  }
  const cryptoPubKey = new crypto_1.PubKeySecp256k1(pubKey);
  const expectedSigner = new Bech32Address(cryptoPubKey.getAddress()).toBech32(bech32PrefixAccAddr);
  const signer = signDoc.msgs[0].value.signer;
  if (expectedSigner !== signer) {
    throw new Error("Unmatched signer");
  }
  const msg = serializeSignDoc(signDoc);
  return cryptoPubKey.verify(msg, signature);
}
exports.verifyADR36AminoSignDoc = verifyADR36AminoSignDoc;

export function verifyADR36Amino(bech32PrefixAccAddr, signer, data, pubKey, signature) {
  const signDoc = makeADR36AminoSignDoc(signer, data);
  return verifyADR36AminoSignDoc(bech32PrefixAccAddr, signDoc, pubKey, signature);
}
//# sourceMappingURL=amino.js.map
