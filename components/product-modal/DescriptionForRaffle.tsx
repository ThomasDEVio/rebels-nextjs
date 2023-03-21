import "./product.module.scss";
import { Typography } from "@mui/material";
import Link from "next/link";
import Image from "next/image";
import twitter_b from "../../public/assets/images/twitter-b.png";
import discord_b from "../../public/assets/images/discord-b.png";
import styles from "./product.module.scss";
import parse from "html-react-parser";

export default function DescriptionForRaffle(props: any) {
  const { object } = props;
  return (
    <>
      <Typography variant="h5">Description</Typography>
      <Typography variant="h5" sx={{ fontWeight: "400", lineHeight: "1.6rem", marginTop: "10px" }}>
        {parse(object.description)}
      </Typography>
      <div className={styles.socialsContainer}>
        <Link href="https://twitter.com/Rebels__nft">
          <Image alt="" src={twitter_b} width={30} height={24} />
        </Link>
        <Link href="https://discord.gg/DQDBGVx2FB">
          <Image alt="" src={discord_b} width={30} height={23} />
        </Link>
      </div>
    </>
  );
}
