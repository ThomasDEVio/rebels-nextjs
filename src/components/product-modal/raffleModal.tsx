import Box from "@mui/material/Box";
import "./product.module.scss";
import { Typography } from "@mui/material";
import Image from "next/image";
import exit from "/public/assets/images/exit.png";
import close from "/public/assets/images/close-btn.png";
import styles from "./product.module.scss";
import React from "react";
import ParticipantsList from "../participantsList/participantsList";
import { useWallet } from "@noahsaso/cosmodal";
import RaffleWon from "../RaffleWon/RaffleWon";
import BuyButtonWithQuantity from "./BuyButtonWithQuantity";
import DescriptionForRaffle from "./DescriptionForRaffle";
/*eslint-disable @next/next/no-img-element */

export default function RaffleModal(props: any) {
  const { object, setOpen } = props;
  const { error, address } = useWallet();
  if (error) console.log(error);
  let wallet = address || "";

  let totalPlayers: any = {},
    totalPlayersCount,
    totalTicketsPurchased = 0;

  try {
    totalPlayers = JSON.parse(object?.tickets_bought);
    Object.keys(totalPlayers).forEach(function (key) {
      totalTicketsPurchased += totalPlayers[key].amount;
    });
  } catch (error) {
    totalPlayers = {};
  }
  totalPlayersCount = Object.keys(totalPlayers).length;
  const my_tickets = totalPlayers?.[wallet]?.amount || 0;

  let attributes: any = {};

  try {
    const parsedExtraRaffleDetails = JSON.parse(object.extra_raffle_details);
    attributes = JSON.parse(parsedExtraRaffleDetails.attributes) || [];
  } catch (error) {
    attributes = {};
  }

  const modal_head_text = [
    {
      title: "My Tickets",
      value: my_tickets,
    },
    {
      title: "Total Winners",
      value: object.multiple_winners || "-",
    },
    {
      title: "Unique wallets",
      value: totalPlayersCount,
    },
    {
      title: "Tickets sold",
      value: totalTicketsPurchased,
    },
    {
      title: "Tickets Supply",
      value: object.ticket_maxsupply,
    },
  ];

  return (
    <>
      <div className={styles.product_container + " " + styles.raffleContainer}>
        <Box className={styles.modal_wrapper}>
          <div className={styles.hidden_block}>
            <Box className={styles.hidden_title_bar}>
              <Image alt="" className={styles.close_btn} onClick={() => setOpen(false)} src={exit} width={14} height={13} />
              <Typography variant="h3">Raffle - {object.title}</Typography>
            </Box>
            <Box className={styles.hidden_block_wrapper}>
              {modal_head_text.map((item, idx) => {
                if(item.title == "Tickets Supply" && item.value === 0) return null;
                return (
                  <Box key={idx} className={styles.hidden_card}>
                    <Typography variant="h7" sx={{ color: "#FFC000" }}>
                      {item.title}
                    </Typography>
                    <Typography variant="h3" sx={{ fontSize: "16px" }}>
                      {item.value}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </div>
          <div className={styles.left_block}>
            <img
              alt=""
              style={{ maxWidth: "466px", width: "100%", borderRadius: "5px 5px 0px 0px" }}
              src={process.env.NEXT_PUBLIC_PREFIX + "/assets/marketplace" + object.image}
            />
            <div className={styles.hideOnMobile}>
              <DescriptionForRaffle object={object} />
            </div>
          </div>
          <Box className={styles.right_block}>
            <Box className={styles.center_block}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography variant="h2">Raffle - {object.title}</Typography>
                <Image alt="Close" className={styles.close_btn} onClick={() => setOpen(false)} src={close} width={14} height={14} />
              </Box>
              <Box className={styles.rectangle150}>
                {modal_head_text.map((item, idx) => {
                if(item.title == "Tickets Supply" && item.value === 0) return null;
                  return (
                    <React.Fragment key={idx}>
                      {idx != 0 && <div className={styles.line}></div>}
                      <Box sx={{ textAlign: "center" }}>
                        <Typography variant="h6" sx={{ fontSize: "15px", color: "#FFC000" }}>
                          {item.title}
                        </Typography>
                        <Typography variant="h6" sx={{ fontSize: "15px" }}>
                          {item.value}
                        </Typography>
                      </Box>
                    </React.Fragment>
                  );
                })}
              </Box>
            </Box>

            <div className={styles.raffleRightsideDoubleContainer}>
              <div>
                {object.winner ? (
                  <RaffleWon winner={object.winner} totalPlayers={totalPlayers} />
                ) : (
                  <BuyButtonWithQuantity object={object} setOpen={setOpen} />
                )}
                <div className={styles.hideOnDesktop + " " + styles.descriptionContainerForMobile}>
                  <DescriptionForRaffle object={object} />
                </div>
                <Box className={styles.sub_block_wrapper}>
                  {attributes &&
                    Object.keys(attributes).map((item, idx) => {
                      let trait_type = attributes[item].trait_type;
                      let value = attributes[item].value;
                      return (
                        <Box className={styles.block} key={idx}>
                          <div>
                            <Typography variant="h7" sx={{ fontSize: "15px", color: "#FFC000", whiteSpace: "nowrap" }}>
                              {trait_type}
                            </Typography>
                            <br />
                            <Typography variant="h7" sx={{ fontSize: "14px" }}>
                              {value}
                            </Typography>
                          </div>
                        </Box>
                      );
                    })}
                </Box>
              </div>
              <div>
                <ParticipantsList totalPlayers={totalPlayers} />
              </div>
            </div>
          </Box>
        </Box>
      </div>
    </>
  );
}
