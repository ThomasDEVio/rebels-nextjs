import React from "react";
import styles from "./styles.module.scss";
import {  useWallet } from "@noahsaso/cosmodal";

const TestSigner = () => {
  const {  address, walletClient } = useWallet();

  const chainId = "stargaze-1";

  async function sign() {
    const offlineSignerAmino = await walletClient.getOfflineSigner(chainId);

    try {
        const signature = await walletClient.signAmino(chainId, address, {
          chain_id: chainId,
          account_number: "0",
          sequence: "0",
          fee: {
            gas: "0",
            amount: [],
          },
          msgs: [process.env.NEXT_PUBLIC_SIGN_MESSAGE],
          memo: "",
        });
      
        
        console.log(signature);
        const response = await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/verifySignature", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            signature: signature.signature.signature,
            address: address,
            pub_key: signature.signature.pub_key.value,
          }),
        });
        alert(await response.json())
        // console.log(await response.json())
      } catch (error) {
        console.log(error);
        // alert(error)
      }
  }
  return (
    <div className={styles.home_container}>
      <div className={styles.home_wrapper}>
        <h1>Test</h1>
        <button onClick={sign}>Sign</button>
      </div>
    </div>
  );
};

export default TestSigner;
