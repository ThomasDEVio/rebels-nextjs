import { Button, Typography } from "@mui/material";
import React, { useState } from "react";
import "./checkout.module.scss";
import Link from "next/link";
import Image from "next/image";
import closeImg from "../../public/assets/images/close-btn.png";
import styles from "./checkout.module.scss";

async function buyRaffle(setPopup: Function) {
  setPopup(true);
}

const CheckModal = ({ setCheckModalOpen, checkModalOpen, setOpen, object, quantity }: any) => {
  const [popup, setPopup] = useState(false);
  const [userBalance, setUserBalance] = useState(0);

  //must find out how much rbl user has
  //must find out how many tickets user wants to buy and how much it costs
  let wallet = "stars1r37j8sw90w48as3tvqket6swetkrch36cvkq84";
  fetch(process.env.NEXT_PUBLIC_PREFIX + "/api/getUserBalance?wallet=" + wallet, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      setUserBalance(data);
    })
    .catch((err) => {
      console.log(err);
    });

  let ticketCosts = quantity * object.price;
  let difference = userBalance - ticketCosts;

  return (
    <>
      {checkModalOpen ? (
        <div className={styles.check_container}>
          {popup ? (
            <div className={styles.check_container}>
              <div className={styles.popup_wrapper}>
                <Image alt="Close" className={styles.popup_close} onClick={() => setPopup(false)} src={closeImg} width={14} height={14} />
                <Typography variant="h3">Purchase Confirmed</Typography>
                <Link href="/marketplace">
                  <Button
                    className={styles.marketplace_btn}
                    onClick={() => {
                      setPopup(false);
                      setCheckModalOpen(false);
                      setOpen(false);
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
                <Button className={styles.pay_btn} onClick={() => buyRaffle(setPopup)} disabled={difference < 0 } >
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
