import React from "react";
import { Typography } from "@mui/material";
import Image from "next/image";
import { cardText, SlickComponent, SlickMobileComponent } from "../../components";
import styles from "./about.module.css";

import about_image from "../../public/assets/images/about.png";
import twitter from "../../public/assets/images/twitter.png";

const About = () => {
  return (
    <div className={styles.about_container}>
      <div className={styles.about_wrapper}>
        <div className={styles.rect_angle1}>
          <Typography variant="h3">About</Typography>
          <div className={styles.text_block}>
            <div className={styles.text_wrapper} style={{ marginTop: "10px" }}>
              <div className={styles.text_bar1}>
                <Typography variant="h7" className={styles.lettersping}>
                  <span className={styles.span700}>Rebels NFT</span>&nbsp;is a community-driven project building out a diversified DeFi ecosystem and
                  innovative NFT Staking System supporting multiple networks. Rebels have partnered with Space Skellies and set up a Stargaze
                  Validator Node with commissions going to holders.
                </Typography>
                <div style={{ marginTop: "20px" }}>
                  <Typography variant="h7" className={styles.lettersping}>
                    <span className={styles.span700}>Rebels treasury</span>&nbsp;has also staked STARS, JUNO, TORI, EVMOS which continue providing
                    yield and profits for the treasury and our NFT holders. The treasury also purchases Blue Chip NFTs to add into the vault.
                    Everything we do within the ecosystem is executed with a long term, balanced outlook and with input from the Rebels community.
                  </Typography>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <Typography variant="h7" className={styles.lettersping}>
                    <span className={styles.span700}>Our Mission</span>&nbsp;is to bring together a community of likeminded people, partnering with
                    High Quality NFT projects across networks and creating an ecosystem which supports and fosters the burgeoning NFT Web3 scene
                    within the crypto space.
                  </Typography>
                </div>
              </div>
              <div className={styles.text_bar2}>
                <Typography variant="h7" className={styles.lettersping}>
                  <span className={styles.span700}>Rebels is developing an ongoing value proposition</span>&nbsp; for our community not only through
                  NFT Utility, but also by crafting an exciting and rich sci-fi fantasy narrative, through world building, animations and
                  gamification.
                </Typography>
                <div style={{ marginTop: "14px" }}>
                  <Typography variant="h7" className={styles.lettersping}>
                    <span className={styles.span700}>All core Rebels NFT collections can be staked</span>&nbsp; in the Dapp to receive Rebels Token as
                    the APR reward. The tokens can be utilised in the Rebels Marketplace to purchase items such as NFTs, exclusive 1/1s, comic books,
                    gaming arena tickets, WL booking, raffles, physical merchandise. These items will be released in phases and will evolve as we
                    continue to innovate.
                  </Typography>
                </div>
                <Typography variant="h5" sx={{ color: "#FFC000" }} className={styles.text}>
                  Welcome to the Rebellion!
                </Typography>
              </div>
            </div>
            <Image className={styles.nft1_img} alt="" src={about_image} />
          </div>
        </div>
        <div className={styles.slider_block}>
          <Typography variant="h3" sx={{ fontWeight: "700", color: "#FFC000" }}>
            The Rebels Team
          </Typography>
          <div className={styles.slider_body}>
            <SlickComponent>
              {cardText.map((item, idx) => {
                return (
                  <div key={idx} className={styles.card_body}>
                    <div className={styles.card_body_img}>
                      <Image className={styles.pos_rel} fill object-fit="contain" alt="" src={process.env.NEXT_PUBLIC_PREFIX + item.imgurl} />
                    </div>
                    <div className={styles.card_text_body}>
                      <div className={styles.card_text}>
                        <Typography variant="h7">
                          <span className={styles.nft_name}>{item.teammember_name}</span>
                          <div className={styles.sub_name}>{item.subname}</div>
                          {item.text}
                        </Typography>
                      </div>
                    </div>

                    {item.twitterLink && (
                      <a target="_blank" href={item.twitterLink} rel="noopener noreferrer">
                        <Image className={styles.social_item} src={twitter} alt="Twitter" width={24} height={20} />
                      </a>
                    )}
                  </div>
                );
              })}
            </SlickComponent>
          </div>
          <div className={styles.slider_body_mobile}>
            <SlickMobileComponent>
              {cardText.map((item, idx) => {
                return (
                  <div key={idx} className={styles.card_body}>
                    <div className={styles.card_body_img}>
                      <Image className={styles.pos_rel} fill object-fit="contain" alt="" src={process.env.NEXT_PUBLIC_PREFIX + item.imgurl} />
                    </div>
                    <div className={styles.card_text_body}>
                      <div className={styles.card_text}>
                        <Typography variant="h7">
                          <span className={styles.nft_name}>{item.teammember_name}</span>
                          <div className={styles.sub_name}>{item.subname}</div>
                          {item.text}
                        </Typography>
                      </div>
                    </div>

                    {item.twitterLink && (
                      <a target="_blank" href={item.twitterLink} rel="noopener noreferrer">
                        <Image className={styles.social_item} src={twitter} alt="Twitter" width={24} height={20} />
                      </a>
                    )}
                  </div>
                );
              })}
            </SlickMobileComponent>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
