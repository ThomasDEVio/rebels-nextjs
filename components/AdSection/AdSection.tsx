import styles from "./AdSection.module.scss";
import Image from "next/image";
import twitter_b from "../../public/assets/images/twitter-b.png";
import discord_b from "../../public/assets/images/discord-b.png";
import Carousel from "react-multi-carousel";
import { useEffect, useState } from "react";
import parse from "html-react-parser";
/*eslint-disable @next/next/no-img-element */

async function getAds() {
  const res = await fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/getAds", {
    method: "POST",
  });
  const data = await res.json();
  return data;
}

export function AdSection(props: any) {
  const { id } = props;
  //change className of first div depending on id if its 1 or 2
  let className = id == 0 ? styles.ad_sectionLeft : styles.ad_sectionRight;
  const [data, setData] = useState<any[]>([]);
  useEffect(() => {
    getAds().then((data) => {
      if (data) {
        setData(data);
        if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log(data);
      }
    });
  }, []);

  let extra_ad_details = data[id]?.extra_ad_details;
  let socials: any = {};
  try {
    socials = JSON.parse(extra_ad_details)?.socials;
  } catch (error) {
    socials = {};
  }

  //if data is empty return null
  if (typeof data[id] === "undefined") {
    return <></>;
  }
  return (
    <div className={styles.ad_SideSection + " " + className}>
      <div className={styles.ad_section_container}>
        <div>
          <img src={process.env.NEXT_PUBLIC_PREFIX + "/assets/featured" + data[id]?.image} alt="" />
        </div>
        <div className={styles.adTextContainer}>
          <h4>{data[id]?.title}</h4>
          <div className={styles.ad_section_text}>
            <p>{parse(data[id]?.description)}</p>
          </div>

          <Socials socials={socials} />
        </div>
      </div>
      <h6 className={styles.adsOverlay}>ads</h6>
    </div>
  );
}

export function AdSectionSlider() {
  const [data, setData] = useState<any[]>([]);
  useEffect(() => {
    getAds().then((data) => {
      if (data) {
        setData(data);
      }
    });
  }, []);

  //if data is empty return null
  if (data.length == 0) {
    return null;
  }
  return (
    <div style={{ paddingTop: "20px" }} className={styles.addSectionSliderContainer}>
      <Carousel
        additionalTransfrom={0}
        autoPlaySpeed={3000}
        className=""
        containerClass="adsSliderContainer"
        dotListClass=""
        draggable
        focusOnSelect={false}
        infinite
        itemClass="addSliderItem"
        keyBoardControl
        minimumTouchDrag={100}
        pauseOnHover
        renderArrowsWhenDisabled={false}
        renderButtonGroupOutside={false}
        renderDotsOutside={true}
        responsive={{
          desktop: {
            breakpoint: {
              max: 3000,
              min: 1024,
            },
            items: 1,
            partialVisibilityGutter: 100,
          },
          tablet: {
            breakpoint: {
              max: 1024,
              min: 650,
            },
            items: 1,
            // partialVisibilityGutter: 100
          },
          mobile: {
            breakpoint: {
              max: 650,
              min: 0,
            },
            items: 1,
            // partialVisibilityGutter: 100
          },
        }}
        rewind={true}
        rewindWithAnimation={true}
        shouldResetAutoplay
        showDots={true}
        sliderClass=""
        slidesToSlide={1}
        swipeable
      >
        {data.map((item: any, idx) => {
          let extra_ad_details = item?.extra_ad_details;
          let socials: any = {};
          try {
            socials = JSON.parse(extra_ad_details)?.socials;
          } catch (error) {
            socials = {};
          }
          return (
            <div key={idx} className={styles.ad_section_slider}>
              <img src={process.env.NEXT_PUBLIC_PREFIX + "/assets/featured" + item.image} alt="" />
              <div className={styles.adTextContainer}>
                <h4>{item.title}</h4>
                <div className={styles.ad_section_text}>
                  <p>{parse(item.description)}</p>
                </div>
                <Socials socials={socials} />
              </div>
              <h6 className={styles.adsOverlay}>ads</h6>
            </div>
          );
        })}
      </Carousel>
    </div>
  );
}

function Socials(props: any) {
  let { socials } = props;
  return (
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
  );
}
