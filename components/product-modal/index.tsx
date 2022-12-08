import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import "./product.module.scss";
import { Typography } from "@mui/material";
import CheckModal from "../checkout-modal";
import Image from "next/future/image";
import exit from "../../public/assets/images/exit.png";
import close from "../../public/assets/images/close-btn.png";
import styles from "./product.module.scss";
/*eslint-disable @next/next/no-img-element */

const subblockText = [
  {
    name: "background",
    text: "Legendary Cloak Burgundy",
  },
  {
    name: "Pants",
    text: "Legendary CLoak Burgundy",
  },
  {
    name: "Back Weapons",
    text: "Legendary Cloak Burgundy",
  },
  {
    name: "Skin",
    text: "Legendary Cloak Burgundy",
  },
  {
    name: "Belt",
    text: "Legendary Cloak Burgundy",
  },
  {
    name: "Belt",
    text: "Legendary Cloak Burgundy",
  },
  {
    name: "Shirt",
    text: "Legendary Cloak Burgundy",
  },
  {
    name: "Front Weapons",
    text: "Legendary Cloak Burgundy",
  },
  {
    name: "Glove",
    text: "Legendary Cloak Burgundy",
  },
  {
    name: "Helmet",
    text: "Legendary Cloak Burgundy",
  },
  {
    name: "Armor",
    text: "Legendary Cloak Burgundy",
  },
];

const modail_head_text = [
  {
    text1: "PROJECT",
    text2: "REBELS",
  },
  {
    text1: "COLLECTION",
    text2: "OG REBELS",
  },
  {
    text1: "NFTS",
    text2: "1",
  },
];

export default function ProductModal(props: any) {
  const { open, setOpen, object } = props;
  const [checkModalOpen, setCheckModalOpen] = useState<any>(false);

  return (
    <>
      {open ? (
        <div className={styles.modal_container}>
          <CheckModal setCheckModalOpen={setCheckModalOpen} checkModalOpen={checkModalOpen} />
          <div className={styles.product_container}>
            <Box className={styles.modal_wrapper}>
              <div className={styles.hidden_block}>
                <Box className={styles.hidden_title_bar}>
                  <Image alt="" className={styles.close_btn} onClick={() => setOpen(false)} src={exit} />
                  <Typography variant="h3">BUY NOW-REBEL #4232</Typography>
                </Box>
                <Box className={styles.hidden_block_wrapper}>
                  {modail_head_text.map((item, idx) => {
                    return (
                      <Box key={idx} className={styles.hidden_card}>
                        <Typography variant="h7" sx={{ color: "#FFC000" }}>
                          {item.text1}
                        </Typography>
                        <Typography variant="h3" sx={{ fontSize: "16px" }}>
                          {item.text2}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>
              </div>
              <img
                alt=""
                style={{ maxWidth: "466px", width: "100%", borderRadius: "5px 5px 0px 0px" }}
                src={process.env.NEXT_PUBLIC_PREFIX + "/" + object.img}
              />
              <Box className={styles.right_block}>
                <Box className={styles.center_block}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="h2">BUY NOW</Typography>
                    <Image alt="Close" className={styles.close_btn} onClick={() => setOpen(false)} src={close} />
                  </Box>
                  <Box className={styles.rectangle150}>
                    <Box sx={{ textAlign: "center" }}>
                      <Typography variant="h6" sx={{ fontSize: "15px", color: "#FFC000" }}>
                        PROJECT
                      </Typography>
                      <Typography variant="h6" sx={{ fontSize: "15px" }}>
                        REBELS
                      </Typography>
                    </Box>
                    <div className={styles.line}></div>
                    <Box sx={{ textAlign: "center" }}>
                      <Typography variant="h6" sx={{ fontSize: "15px", color: "#FFC000" }}>
                        COLLECTION
                      </Typography>
                      <Typography variant="h6" sx={{ fontSize: "15px" }}>
                        OG REBELS
                      </Typography>
                    </Box>
                    <div className={styles.line}></div>
                    <Box sx={{ textAlign: "center" }}>
                      <Typography variant="h6" sx={{ fontSize: "15px", color: "#FFC000" }}>
                        NFTS
                      </Typography>
                      <Typography variant="h6" sx={{ fontSize: "15px" }}>
                        1
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="h5" sx={{ fontWeight: "400" }}>
                    <Typography variant="h5">Description</Typography>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy
                    text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                  </Typography>
                </Box>

                <Box className={styles.buybtn_wrapper}>
                  <Box className={styles.text_bar}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontSize: "16px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="h4" sx={{ fontWeight: "400" }}>
                        Price:{" "}
                      </Typography>
                      &nbsp;50 RBS
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{
                        fontSize: "16px",
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <Typography variant="h4" sx={{ fontWeight: "400" }}>
                        Total supply:
                      </Typography>
                      &nbsp; 1 NFT
                    </Typography>
                  </Box>
                  <Button className={styles.buynow_btn} onClick={() => setCheckModalOpen(true)}>
                    <Typography variant="h6" sx={{ fontSize: "14px" }}>
                      BUY NOW
                    </Typography>
                  </Button>
                </Box>
              </Box>
            </Box>
            <Box className={styles.sub_block_wrapper}>
              {subblockText.map((item, idx) => {
                return (
                  <Box className={styles.block} key={idx}>
                    <Typography variant="h7" sx={{ fontSize: "15px", color: "#FFC000", whiteSpace: "nowrap" }}>
                      {item.name}
                    </Typography>
                    <br />
                    <Typography variant="h7" sx={{ fontSize: "14px" }}>
                      {item.text}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </div>
        </div>
      ) : (
        <></>
      )}
    </>
  );
}
