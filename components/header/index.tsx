import React, { useState, useEffect } from "react";
import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "./header.module.scss";
import Image from "next/image";
import logo from "../../public/assets/images/logo.png";
import logo_text from "../../public/assets/images/logo-text.png";
import menu from "../../public/assets/images/menu.png";
import twitter_b from "../../public/assets/images/twitter-b.png";
import discord_b from "../../public/assets/images/discord-b.png";
import menu_foot_b from "../../public/assets/images/menu-foot-b.png";
import ConnectButton from ".././connect_button";


const Header = () => {
  const hideMenu = React.useRef<any>(null);
  const [flag, setFlag] = useState(false);
  const Path = useRouter();

  useEffect(() => {
    if (flag) {
      hideMenu.current.style.height = "100vh";
    } else {
      hideMenu.current.style.height = "0px";
    }
  }, [flag]);

  return (
    <div className={styles.header_container}>
      <div className={styles.header_wrapper}>
        <Link href="/" className={styles.logo_bar}>
            <Image alt="Logo" className={styles.logo_img} src={logo} />
            <Image alt="" className={styles.logo_text} src={logo_text} />
        </Link>
        <Image alt="" className={styles.menu_icon} onClick={() => setFlag(!flag)} src={menu}  width={16} height={16} />
        <div className={styles.nav_bar}>
          <div className={styles.nav_items}>
            <Link href="/" className={styles.item}>
                <Typography variant="h6" className={`${Path.pathname === "/" ? "colorffc" : "colorfff"}`}>
                  HOME
                </Typography>
            </Link>
            <Link href="/about" className={styles.item}>
                <Typography variant="h6" className={`${Path.pathname === "/about" ? "colorffc" : "colorfff"}`}>
                  ABOUT
                </Typography>
            </Link>
            <Link href="/staking" className={styles.item}>
                <Typography variant="h6" className={`${Path.pathname === "/staking" ? "colorffc" : "colorfff"}`}>
                  STAKING
                </Typography>
            </Link>
            <Link href="/marketplace" className={styles.item}>
                <Typography variant="h6" className={`${Path.pathname === "/marketplace" ? "colorffc" : "colorfff"}`}>
                  MARKETPLACE
                </Typography>
            </Link>
          </div>
          <div>
            {/* <Button className={styles.wallet_btn} onClick={()=>keplrInit()}>
              <Typography variant="h6">Connect wallet</Typography>
            </Button> */}
            <ConnectButton />
          </div>
        </div>
      </div>
      <Box ref={hideMenu} className={styles.hide_items}>
        <div className={styles.hide_items_wrapper}>
          {/* <Button className={`${styles.hide_wallet_btn} ${account ? "bgcolorFFC" : "bgcolor333"}`} onClick={()=>keplrInit()}>
            <Typography variant="h6">Connect your wallet</Typography>
          </Button> */}
          
          <ConnectButton />

          <Link href="/" className={styles.item} onClick={() => setFlag(!flag)}>
              <Button className={`${Path.pathname === "/" ? "colorffc" : ""}`}>
                <Typography variant="h4">HOME</Typography>
              </Button>
          </Link>
          <Link href="/about" className={styles.item} onClick={() => setFlag(!flag)}>
              <Button className={`${Path.pathname === "/about" ? "colorffc" : ""}`}>
                <Typography variant="h4">ABOUT</Typography>
              </Button>
          </Link>
          <Link href="/staking" className={styles.item} onClick={() => setFlag(!flag)}>
              <Button className={`${Path.pathname === "/staking" ? "colorffc" : ""}`}>
                <Typography variant="h4">STAKING</Typography>
              </Button>
          </Link>
          <Link href="/marketplace" className={styles.item} onClick={() => setFlag(!flag)}>
              <Button className={`${Path.pathname === "/marketplace" ? "colorffc" : ""}`}>
                <Typography variant="h4">MARKETPLACE</Typography>
              </Button>
          </Link>
        </div>
        <div className={styles.menu_foot_items}>
          <Button className={styles.menu_foot_item}>
            <Image alt="" src={twitter_b} width={20} height={16}/>
          </Button>
          <Button className={styles.menu_foot_item}>
            <Image alt="" src={discord_b} width={21} height={16} />
          </Button>
          <Button className={styles.menu_foot_item}>
            <Image alt="" src={menu_foot_b} width={29} height={16} />
          </Button>
        </div>
      </Box>
    </div>
  );
};

export default Header;
