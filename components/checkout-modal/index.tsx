import { Button, Typography } from "@mui/material";
import React, { useState } from "react";
import "./checkout.module.scss";
import Link from "next/link";
import Image from "next/image";
import closeImg from "../../public/assets/images/close-btn.png";
import styles from "./checkout.module.scss";
import { useWallet } from "@noahsaso/cosmodal";
import { Notify } from "notiflix/build/notiflix-notify-aio";
import { setCookie, getCookie, deleteCookie } from "cookies-next";
import { signKeplr, verifyKeplr } from "../../libs/signVerifyKeplr";

async function buyRaffle(setPurchaseConfirmedPopup: Function, wallet: String, item: any, ticketAmount: number, walletClient: any) {
  var signatureFromCookie = getCookie("signature");
  console.log("Cookie found");
  if (signatureFromCookie == undefined) {
    //request sign
    const signatureFresh = await signKeplr(walletClient, wallet);
    if (signatureFresh == undefined) return Notify.warning("Signature failed, please try again");
    const base64Signature = btoa(JSON.stringify(signatureFresh));
    setCookie("signature", base64Signature, { sameSite: "strict", secure: true });
    await buyRaffle(setPurchaseConfirmedPopup, wallet, item, ticketAmount, walletClient);
    return;
  }
  if (typeof signatureFromCookie == "string") {
    //test if signature is valid
    const signatureValid = await verifyKeplr(JSON.parse(atob(signatureFromCookie)), wallet );
    if (!signatureValid) {
      console.log("Signature invalid");
      deleteCookie("signature");
      await buyRaffle(setPurchaseConfirmedPopup, wallet, item, ticketAmount, walletClient);
      return;
    }
  }

  let options = {
    wallet,
    amount: ticketAmount,
    title: item.title,
  };
  //check if they gots the cookie if not request sign
  //if they do have the cookie then just send the request

  fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/buyTicketRaffle", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ options: options }),
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.response == "modified") {
        setPurchaseConfirmedPopup(true);
      } else {
        Notify.warning(data.response);
      }
    });
}

// eslint-disable-next-line no-unused-vars
const CheckModal = ({ setCheckModalOpen, checkModalOpen, setOpen, object, quantity }: any) => {
  const [purchaseConfirmedPopup, setPurchaseConfirmedPopup] = useState(false);
  const [userBalance, setUserBalance] = useState(0);

  const { error, address, walletClient } = useWallet();
  if (error) console.log(error);
  let wallet = address || "";
  if (wallet.length > 0) {
    //must find out how much rbl user has
    //must find out how many tickets user wants to buy and how much it costs
    fetch(process.env.NEXT_PUBLIC_PREFIX + "/api/getUserBalance?wallet=" + wallet, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setUserBalance(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }
  let ticketCosts = quantity * object.price;
  let difference = userBalance - ticketCosts;

  return (
    <>
      {checkModalOpen ? (
        <div className={styles.check_container}>
          {purchaseConfirmedPopup ? (
            <div className={styles.check_container}>
              <div className={styles.popup_wrapper}>
                <Image
                  alt="Close"
                  className={styles.popup_close}
                  onClick={() => setPurchaseConfirmedPopup(false)}
                  src={closeImg}
                  width={14}
                  height={14}
                />
                <Typography variant="h3">Purchase Confirmed</Typography>
                <Link href="/marketplace">
                  <Button
                    className={styles.marketplace_btn}
                    onClick={() => {
                      // setPurchaseConfirmedPopup(false);
                      // setCheckModalOpen(false);
                      // setOpen(false);
                      window.location.reload();
                    }}
                  >
                    <Typography variant="h5">Back to Marketplace</Typography>
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <></>
          )}
          <div className={styles.check_wrapper}>
            <div className={styles.title_bar}>
              <Typography variant="h2">Checkout</Typography>
              <Image alt="Close" className={styles.check_close} onClick={() => setCheckModalOpen(false)} src={closeImg} width={14} height={14} />
            </div>
            <div className={styles.sub_block}>
              <div className={styles.sub_block_wrapper}>
                <div style={{ marginTop: "20px" }}>
                  <Typography variant="h5" sx={{ fontWeight: "400" }}>
                    RBL available
                  </Typography>
                  <Typography variant="h5" sx={{ color: "#FFC000" }}>
                    {userBalance} RBL
                  </Typography>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <Typography variant="h5" sx={{ fontWeight: "400" }}>
                    Tickets price
                  </Typography>
                  <Typography variant="h5" sx={{ color: "#FFC000" }}>
                    {ticketCosts} RBL
                  </Typography>
                </div>
                <div className={styles.line}></div>
                <div style={{ marginTop: "20px" }}>
                  <Typography variant="h5" sx={{ fontWeight: "400" }}>
                    RBL you will have left after the purchase
                  </Typography>
                  <Typography variant="h5" sx={{ color: "#FFC000" }}>
                    {difference < 0 ? <>Insufficient RBL</> : <>{difference} RBL</>}
                  </Typography>
                </div>
                <Button
                  className={styles.pay_btn}
                  onClick={() => buyRaffle(setPurchaseConfirmedPopup, wallet, object, quantity, walletClient)}
                  disabled={difference < 0}
                >
                  <Typography variant="h6" sx={{ fontSize: "14px" }}>
                    PAY WITH MY RBL
                  </Typography>
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <></>
      )}
    </>
  );
};

export default CheckModal;
