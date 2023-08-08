import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

import ProgressBar from "../../components/ProgressBar/ProgressBar";
import StakingData from "../../components/StakingData/StakingData";
import CustomFilter from "../../components/CustomFilter/CustomFilter";
import CustomSort from "../../components/CustomSort/CustomSort";
import { ProductModal } from "../../components";
import styles from "./marketplace.module.scss";
import { useWallet } from "@noahsaso/cosmodal";
import fetchAllMarketplace from "../../libs/fetchAllMarketplace";
import { AdSection, AdSectionSlider } from "../../components/AdSection/AdSection";

export async function getServerSideProps() {
  fetch(process.env.NEXT_PUBLIC_WHOLEPATH_FETCH + "/api/checkRaffles");
  return { props: {} };
}

const Marketplace = () => {
  const { address } = useWallet();
  let wallet = address;
  const [isOpenModal, setOpen] = useState(false);
  const [nftLists, setNftLists] = useState<any[]>([]);
  const [filteredNftList, setFilteredNftList] = useState<any[]>([]);
  const [menuList, setMenuList] = useState([
    { id: 0, name: "raffle", isCheck: true },
    { id: 1, name: "active", isCheck: true },
    // { id: 1, name: `Rebels`, isCheck: true },
    // { id: 2, name: `Wolf Hunters`, isCheck: true },
    // { id: 3, name: 'TSAS', isCheck: true },
    // { id: 4, name: `PS Lab`, isCheck: true },
    // { id: 5, name: `Fragments`, isCheck: true },
  ]);
  const [object, setObject] = useState();
  // const [nftShowlist, setNftShowList] = useState(false);

  useEffect(() => {
    fetchAllMarketplace(setNftLists);
  }, []);

  // useEffect(() => {
  //   if (nftLists.filter((item: any) => menuList.find((menu) => menu.name === item.type)?.isCheck).length) {
  //     setNftShowList(true);
  //   } else {
  //     setNftShowList(false);
  //   }
  // }, [nftLists, menuList]);

  useEffect(() => {
    // setFilteredNftList(nftLists)
    //find out if menu
    const activeRaffles = menuList.find((item) => item.name === "active")?.isCheck;
    //item.finish_time is unix timestamp
    //
    if (activeRaffles) {
      setFilteredNftList(nftLists.filter((item: any) => !item.finish_time || item.finish_time > Date.now() / 1000 - 86400));
    } else {
      setFilteredNftList(nftLists.filter((item: any) => item.finish_time));
    }
  }, [nftLists, menuList]);
  return (
    <>
      <AdSection id={0} />
      <Box
        sx={{
          background: {
            sm: `none`,
            ss: `#222222`,
          },
        }}
      >
        <ProductModal setOpen={setOpen} open={isOpenModal} object={object} />
        <Box
          sx={{
            maxWidth: {
              lg: `1164px`,
              ss: `90%`,
            },
            margin: `0 auto`,
            mt: 9,
            pb: 3,
          }}
        >
          <AdSectionSlider />
          <Typography
            sx={{
              display: {
                sm: `none`,
                ss: `block`,
              },
              textAlign: `center`,
              fontFamily: "Montserrat",
              fontWeight: 800,
              fontSize: `20px`,
              color: `#FFFFFF`,
              textTransform: `uppercase`,
            }}
          >
            marketplace
          </Typography>
          <ProgressBar filteredNftList={filteredNftList} />
          <StakingData wallet={wallet} />
          <Box>
            <Box
              sx={{
                width: `100%`,
                mt: 3,
              }}
            >
              <Box
                sx={{
                  display: `flex`,
                  justifyContent: `space-between`,
                  alignItems: `center`,
                  padding: `11px 20px`,
                  background: `#151414`,
                  border: `1px solid #FFC000`,
                  borderRadius: `5px 5px 0px 0px`,
                }}
              >
                <Typography
                  sx={{
                    display: {
                      sm: `block`,
                      ss: `none`,
                    },
                    fontFamily: "Montserrat",
                    color: `white`,
                    fontWeight: 800,
                    fontSize: `18px`,
                    textTransform: `uppercase`,
                  }}
                >
                  Marketplace
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Montserrat",
                    fontWeight: 800,
                    fontSize: `16px`,
                    color: `white`,
                  }}
                >
                  {filteredNftList.length} Items
                </Typography>
                <Box
                  sx={{
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: "center",
                    gap: `8px`,
                  }}
                >
                  <CustomFilter menuList={menuList} setMenuList={setMenuList} />
                  <CustomSort filteredNftList={filteredNftList} setFilteredNftList={setFilteredNftList} />
                </Box>
              </Box>

              <Box
                sx={{
                  mt: {
                    sm: 0,
                    ss: 2,
                  },
                  padding: {
                    sm: `20px`,
                    ss: 0,
                  },
                  background: `#222222;`,
                  position: `relative`,
                }}
              >
                {!filteredNftList.filter((item: any) => menuList.find((menu) => menu.name === item.type)?.isCheck).length && (
                  <Box
                    sx={{
                      minHeight: {
                        // sm: `685px`,
                        ss: `52vh`,
                      },
                      borderRadius: `0px 0px 5px 5px`,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{
                        color: `#FFFFFF`,
                        fontFamily: "Montserrat",
                        fontWeight: 800,
                        fontSize: `17px`,
                      }}
                    >
                      No items found, please change filters
                    </Typography>
                  </Box>
                )}
                {filteredNftList.filter((item: any) => menuList.find((menu) => menu.name === item.type)?.isCheck).length && (
                  <Box
                    sx={{
                      display: `flex`,
                      flexWrap: `wrap`,
                      // gap: `8px`,
                      rowGap: `2.3%`,
                      columnGap: {
                        sm: `3%`,
                        ss: `4%`,
                      },
                      height: {
                        // sm: `685px`,
                        ss: `auto`,
                      },
                      overflow: {
                        sm: `auto`,
                        ss: `none`,
                      },
                      borderRadius: `0px 0px 5px 5px`,
                      alignItems: `stretch`,
                    }}
                    className={styles.customScroll}
                  >
                    {filteredNftList
                      .filter((item: any) => menuList.find((menu) => menu.name === item.type)?.isCheck)
                      .map((item: any, idx: any) => (
                        <Box
                          key={idx}
                          sx={{
                            width: {
                              md: `22%`,
                              sm: `32%`,
                              ss: `47%`,
                            },
                            transition: `0.15s`,
                            my: {
                              sm: 0,
                              ss: `8px`,
                            },
                            border: `1px solid rgb(0,0,0,0)`,
                            borderRadius: "7px",
                            "&:hover": {
                              borderColor: `#FFC000`,
                            },
                          }}
                        >
                          <Box
                            sx={{
                              background: `#333333`,
                              borderRadius: `5px 5px 0px 0px`,
                              textAlign: `center`,
                              fontSize: `12px`,
                              color: `#FFFFFF`,
                              textTransform: `capitalize`,
                              padding: `12px 0px`,
                            }}
                          >
                            {item.title}
                          </Box>
                          <Box
                            sx={
                              {
                                // width: `246px`,
                                // height: `246px`
                              }
                            }
                          >
                            <Box
                              component={`img`}
                              src={`${process.env.NEXT_PUBLIC_PREFIX}/assets/marketplace${item.image}`}
                              sx={{
                                width: `100%`,
                              }}
                            />
                          </Box>

                          <Box
                            onClick={() => {
                              setOpen(true);
                              setObject(item);
                            }}
                            sx={{
                              background: `#333333`,
                              borderRadius: `0px 0px 5px 5px`,
                              textAlign: `center`,
                              fontSize: `13px`,
                              color: `#FFC000`,
                              fontWeight: 700,
                              textTransform: `uppercase`,
                              cursor: `pointer`,
                              padding: `12px 0px`,
                              border: `1px solid #FFC000`,
                              transition: `0.15s`,
                              "&:hover": {
                                color: `black`,
                                background: `#FFC000`,
                              },
                            }}
                          >
                            {item.winner ? "VIEW" : "PURCHASE"}
                          </Box>
                        </Box>
                      ))}
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <AdSection id={1} />
    </>
  );
};

export default Marketplace;
