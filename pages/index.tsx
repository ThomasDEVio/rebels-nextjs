import React from 'react'

import styles from './styles.module.scss'
import Image from "next/future/image"
import welcome from "../public/assets/images/welcome.png";
import welcome2 from "../public/assets/images/welcome2.png";
import main_img from "../public/assets/images/main-img.png";

const Home = () => {

  return (
    <div className={styles.home_container}>
      <div className={styles.home_wrapper}>
        <Image priority alt="" className={styles.welcome_img} src={welcome}/>
        <Image priority alt="" className={styles.welcome2_img} src={welcome2}/>
        <Image priority alt="" className={styles.main_img} src={main_img}/>
      </div>
    </div>
  )
}

export default Home;