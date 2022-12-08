import { Button, Typography } from "@mui/material";
import React, { useState } from "react";
import "./checkout.module.scss";
import Link from "next/link";
import Image from "next/future/image";
import closeImg from "../../public/assets/images/close-btn.png";
import styles from "./checkout.module.scss";

const CheckModal = ({ setCheckModalOpen, checkModalOpen }: any) => {
  const [popup, setPopup] = useState(false);
  return (
    <>
      {checkModalOpen ? (
        <div className={styles.check_container}>
          {popup ? (
            <div className={styles.check_container}>
              <div className={styles.popup_wrapper}>
                <Image alt="Close" className={styles.popup_close} onClick={() => setPopup(false)} src={closeImg} />
                <Typography variant="h3">PURCHASE CONFIRMED</Typography>
                <Link href="/marketplace">
                  <a>
                    <Button className={styles.marketplace_btn}>
                      <Typography variant="h5">BACK TO MARKETPLACE</Typography>
                    </Button>
                  </a>
                </Link>
              </div>
            </div>
          ) : (
            <></>
          )}
          <div className={styles.check_wrapper}>
            <div className={styles.title_bar}>
              <Typography variant="h2">CHECKOUT</Typography>
              <Image alt="Close" className={styles.check_close} onClick={() => setCheckModalOpen(false)} src={closeImg} />
            </div>
            <div className={styles.sub_block}>
              <div className={styles.sub_block_wrapper}>
                <div style={{ marginTop: "20px" }}>
                  <Typography variant="h5" sx={{ fontWeight: "400" }}>
                    MY amount of RBS available for purchase
                  </Typography>
                  <Typography variant="h5" sx={{ color: "#FFC000" }}>
                    1000 RBS
                  </Typography>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <Typography variant="h5" sx={{ fontWeight: "400" }}>
                    NFT price
                  </Typography>
                  <Typography variant="h5" sx={{ color: "#FFC000" }}>
                    50 RBS
                  </Typography>
                </div>
                <div className={styles.line}></div>
                <div style={{ marginTop: "20px" }}>
                  <Typography variant="h5" sx={{ fontWeight: "400" }}>
                    RBS you will have left after the purchase
                  </Typography>
                  <Typography variant="h5" sx={{ color: "#FFC000" }}>
                    850 RBS
                  </Typography>
                </div>
                <Button className={styles.pay_btn} onClick={() => setPopup(true)}>
                  <Typography variant="h6" sx={{ fontSize: "14px" }}>
                    PAY WITH MY RBS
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
