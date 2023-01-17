import React from "react";
import styles from "./styles.module.scss";
import { verifyKeplrSignature } from "@hanchon/evmos-keplr-message-verifier";

const TestSigner = () => {
  async function sign() {
    if (window.keplr) {
      try {
        const chainId = "evmos_9001-2";
        const message = "somethingf";
        const address = "evmos1047ra8sa36mjaefuhy28kpd5phtncwamlrv4jn";
        const signature = await window.keplr.signArbitrary(chainId, address, message);
        console.log(signature);

       //send signature via post to api
        const response = await fetch(`${process.env.NEXT_PUBLIC_WHOLEPATH_FETCH}/api/verifySignature`, {
            method: "POST",
            body: JSON.stringify({ signature, message, address }),
            headers: {
                "Content-Type": "application/json",
            },
        });
        const data = await response.json;
        console.log(data);
      } catch (error) {
        console.log(error);
      }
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
