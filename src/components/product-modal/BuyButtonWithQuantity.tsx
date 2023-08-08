import { useState } from "react";
import CheckModal from "../checkout-modal";
import styles from "./product.module.scss";
import FullWidthNumberForm from "../FullWidthNumberForm/FullWidthNumberForm";
import CountdownTo from ".././countdown.jsx";
import Button from "@mui/material/Button";
import { Typography } from "@mui/material";
import Box from "@mui/material/Box";

export default function BuyButtonWithQuantity(props: any) {
  const { object, setOpen } = props;
  const [checkModalOpen, setCheckModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);

  let pricePerTicket = object.price;

  //find out how many tickets were sold
  let totalPlayers: any = {},
    totalTicketsPurchased = 0;

  try {
    totalPlayers = JSON.parse(object?.tickets_bought);
    Object.keys(totalPlayers).forEach(function (key) {
      totalTicketsPurchased += totalPlayers[key].amount;
    });
  } catch (error) {
    totalPlayers = {};
  }
  const ticket_maxsupply = object.ticket_maxsupply;


  return (
    <>
      <CheckModal setCheckModalOpen={setCheckModalOpen} checkModalOpen={checkModalOpen} setOpen={setOpen} object={object} quantity={quantity} />
      <Box className={styles.buybtn_wrapper}>
        <Box className={styles.text_bar}>
          <Typography
            variant="h4"
            sx={{
              fontSize: "14px",
              display: "flex",
              alignItems: "flex-end",
            }}
          >
            Price:
            <b>&nbsp;{pricePerTicket} RBL / ticket</b>
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontSize: "14px",
              display: "flex",
              alignItems: "flex-end",
            }}
          >
            Time Left:
            <b>
              &nbsp;
              <CountdownTo finish_time={object.finish_time} />
            </b>
          </Typography>
        </Box>
        <FullWidthNumberForm object={object} setQuantity={setQuantity} quantity={quantity} />
        <Button className={styles.buynow_btn} onClick={() => setCheckModalOpen(true)} disabled={totalTicketsPurchased >= ticket_maxsupply ? true : false}>
          <Typography variant="h6" sx={{ fontSize: "14px" }}>
            Buy Tickets
          </Typography>
        </Button>
      </Box>
    </>
  );
}
