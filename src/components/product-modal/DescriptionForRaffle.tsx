import "./product.module.scss";
import { Typography } from "@mui/material";
import Image from "next/image";
import twitter_b from "/public/assets/images/twitter-b.png";
import discord_b from "/public/assets/images/discord-b.png";
import styles from "./product.module.scss";
import parse from "html-react-parser";

export default function DescriptionForRaffle(props: any) {
  const { object } = props;
  let extra_raffle_details = object.extra_raffle_details;
  let socials: any = {};
  try {
    socials = JSON.parse(extra_raffle_details)?.socials;
  } catch (error) {
    socials = {};
  }
  return (
    <>
      <Typography variant="h5">Description</Typography>
      <br/>
      <Typography variant="h5" sx={{ fontWeight: "400", lineHeight: "1.6rem", marginTop: "10px" }} className={styles.descriptionContainer}>
        {parse(object.description)}
        {/* <a href="https://dyno.gg/form/9b51c825">https://dyno.gg/form/9b51c825</a> */}
      </Typography>
      <div className={styles.socialsContainer}>
        {typeof socials === "object" &&
          Object.keys(socials).map((social: any, index: number) => {
            if (socials[social].length < 1) return null;
            return (
              <a target="_blank" href={socials[social]} key={index} rel="noopener noreferrer">
                {social === "discord" && <Image alt="" src={discord_b} width={30} height={24} />}
                {social === "twitter" && <Image alt="" src={twitter_b} width={30} height={24} />}
              </a>
            );
          })}
      </div>
    </>
  );
}
