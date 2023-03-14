import React from "react";
import styles from "./styles.module.scss";


import { makeSignDoc } from "@cosmjs/amino"
import {
  WalletConnectionStatus,
  useWallet,
  useWalletManager,
  ChainInfoID,
} from "@noahsaso/cosmodal"

const TestSigner = () => {
  const {
    status: walletStatus,
    error,
    name,
    address,
    publicKey,
    walletClient,
  } = useWallet()

  const chainId = "stargaze-1";
  var message = "Sign this message to prove ownership of this wallet address!";
  //add new line to message var
  message += "\n   yeaa"

  console.log(walletClient)
  //turn message to base64
  const messageBase64 = Buffer.from(message).toString("base64");

  async function sign() {
    const offlineSignerAmino = await walletClient.getOfflineSignerOnlyAmino(chainId)

    console.log(offlineSignerAmino)
    //convert walletClient to text to be able to alert it
    if (window.keplr) {
      try {
        const signature = await walletClient.signArbitrary(chainId, address, message);
      //  //send signature via post to api
      //   const response = await fetch(`${process.env.NEXT_PUBLIC_WHOLEPATH_FETCH}/api/verifySignature`, {
      //       method: "POST",
      //       body: JSON.stringify({ signature, message, address }),
      //       headers: {
      //           "Content-Type": "application/json",
      //       },
      //   });

    //   const signature = await  window.keplr.signAmino(address, {
    //     chain_id: "",
    //     account_number: "0",
    //     sequence: "0",
    //     fee: {
    //         gas: "0",
    //         amount: [],
    //     },
    //     msgs: [
    //         {
    //             type: "sign/MsgSignData",
    //             value: {
    //                 signer: address,
    //                 data: messageBase64,
    //             },
    //         },
    //     ],
    //     memo: "",
    // })
        
        console.log(signature);
        // console.log(await response.json())
      } catch (error) {
        console.log(error);
        // alert(error)
      }
    }else{
    //   const testMobile = await walletClient.signAmino(address, {
    //     chain_id: "",
    //     account_number: "0",
    //     sequence: "0",
    //     fee: {
    //         gas: "0",
    //         amount: [],
    //     },
    //     msgs: [
    //         {
    //             type: "sign/MsgSignData",
    //             value: {
    //                 signer: address,
    //                 data: "something mobile",
    //             },
    //         },
    //     ],
    //     memo: "",
    // })

    // alert(testMobile)
    
    
      // const signDocAmino = makeSignDoc(
      //   [
      //     {
      //       type: "sign/MsgSignData",
      //       value: {
      //           signer: address,
      //           data: messageBase64,
      //       },
      //   }
      //   ],
      //   {
      //     gas: '0',
      //     amount: [],
      //   },
      //   "",
      //   '',
      //   0,
      //   0
      // )
      const signature = await walletClient.signAmino(chainId, address, {
        chain_id: "",
        account_number: "0",
        sequence: "0",
        fee: {
            gas: "0",
            amount: [],
        },
        msgs: [
            {
                type: "sign/MsgSignData",
                value: {
                    signer: address,
                    data: messageBase64,
                },
            },
        ],
        memo: "",
    })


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
