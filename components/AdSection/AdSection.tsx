import Link from "next/link";
import styles from "./AdSection.module.scss";
import Image from "next/image";
import twitter_b from "../../public/assets/images/twitter-b.png";
import discord_b from "../../public/assets/images/discord-b.png";
/*eslint-disable @next/next/no-img-element */

export function AdSection(props: any) {
  const { id } = props;
  //change className of first div depending on id if its 1 or 2
  let className = id == 1 ? styles.ad_sectionLeft : styles.ad_sectionRight;

  return (
    <div className={styles.ad_SideSection + " " + className}>
      <div className={styles.ad_section_container}>
        <div>
          <img src={process.env.NEXT_PUBLIC_PREFIX + "/assets/images/team2.png"} alt="" />
        </div>
        <div className={styles.adTextContainer}>
          <h4>Space Skellies</h4>
          <div className={styles.ad_section_text}>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam ex sapiente labore maxime quasi nobis molestias, quam
              necessitatibus inventore numquam esse aspernatur voluptatum dignissimos itaque vitae, aliquid illo odit voluptatibus.
            </p>
          </div>
          <Link href="#">Go to raffle</Link>

          <div className={styles.socialsContainer}>
            <Link href="https://twitter.com/Rebels__nft">
              <Image alt="" src={twitter_b} width={30} height={24} />
            </Link>
            <Link href="https://discord.gg/DQDBGVx2FB">
              <Image alt="" src={discord_b} width={30} height={23} />
            </Link>
          </div>
        </div>
      </div>
      <h6 className={styles.adsOverlay}>ads</h6>
    </div>
  );
}

export function AdSectionSlider(props: any) {
  return (
    <div style={{ paddingTop: "20px" }}>
      <div className={styles.ad_section_slider}>
        <img src={process.env.NEXT_PUBLIC_PREFIX + "/assets/images/team2.png"} alt="" />
        <div className={styles.adTextContainer}>
          <h4>Space Skellies</h4>
          <div className={styles.ad_section_text}>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry</p>
          </div>
          <Link href="#">Go to raffle</Link>
          <div className={styles.socialsContainer} style={{ paddingTop: "0" }}>
            <Link href="https://twitter.com/Rebels__nft">
              <Image alt="" src={twitter_b} width={30} height={24} />
            </Link>
            <Link href="https://discord.gg/DQDBGVx2FB">
              <Image alt="" src={discord_b} width={30} height={23} />
            </Link>
          </div>
        </div>
        <h6 className={styles.adsOverlay}>ads</h6>
      </div>
    </div>
  );
}
