import { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import ProgressBar from "../../components/ProgressBar/ProgressBar";
import StakingData from "../../components/StakingData/StakingData";
import StakingModal from "../../components/StakingModal/StakingModal";
import "./staking.module.scss";

import { useWallet } from "@noahsaso/cosmodal";
import fetchAllNFTs from "../../libs/fetchAllNFTs";
import stakeNFTs from "../../libs/stakeNFTsHelper";
import unstakeNFTs from "../../libs/unstakeNFTsHelper";

const Staking = () => {
  const { address } = useWallet();
  let wallet = address;

  const [nftLists, setNftLists] = useState<any[]>([]);
  const [unstakedLists, setUnstakedLists] = useState<any[]>([]);
  const [stakedLists, setStakedLists] = useState<any[]>([]);
  const [isOpenModal, setOpenModal] = useState(false);
  const [isModalStake, setModalStake] = useState({
    isStake: false,
    isStakeAll: false,
    isUnStake: false,
    isUnStakeAll: false,
  });

  const [isTab, setTab] = useState({
    stake: true,
    unStake: false,
  });
  useEffect(() => {
    if (wallet?.length === 44) {
      fetchAllNFTs(setNftLists, wallet);
    } else {
      //if wallet is not connected
      setNftLists([]);
    }
  }, [wallet]);

  useEffect(() => {
    let stakedListTemp = new Array();
    let unstakedListTemp = new Array();
    setStakedLists([]);
    nftLists.forEach((item) => {
      if (item.staked) {
        stakedListTemp.push(item);
      } else {
        unstakedListTemp.push(item);
      }
    });

    setStakedLists(stakedListTemp);
    setUnstakedLists(unstakedListTemp);
  }, [nftLists]);

  async function handleStakeAll() {
    const stakingResponse = await stakeNFTs({}, wallet);
    if (stakingResponse.status === "success") {
      setOpenModal(true);
      setModalStake({
        ...isModalStake,
        isStake: false,
        isStakeAll: true,
        isUnStake: false,
        isUnStakeAll: false,
      });
      fetchAllNFTs(setNftLists, wallet);
    } else {
      console.log('handleStakeAll')
      console.log(stakingResponse.status);
      console.log(stakingResponse.message);
    }
  }
  async function handleUnstakeAll() {
    const unstakingResponse = await unstakeNFTs({}, wallet);
    if (unstakingResponse.status === "success") {
      setOpenModal(true);
      setModalStake({
        ...isModalStake,
        isStake: false,
        isStakeAll: false,
        isUnStake: false,
        isUnStakeAll: true,
      });
      fetchAllNFTs(setNftLists, wallet);
    } else {
      console.log('handleUnstakeAll')
      console.log(unstakingResponse.status);
      console.log(unstakingResponse.message);
    }
  }
  async function handleStaking(item: any) {
    const stakingResponse = await stakeNFTs(item, wallet);
    console.log(stakingResponse);
    if (stakingResponse.status === "success") {
      setOpenModal(true);
      setModalStake({
        ...isModalStake,
        isStake: true,
        isStakeAll: false,
        isUnStake: false,
        isUnStakeAll: false,
      });
      fetchAllNFTs(setNftLists, wallet);
    } else {
      console.log('handleStaking')
      console.log(stakingResponse.status);
      console.log(stakingResponse.message);
    }
  }

  async function handleUnstake(item: any) {
    const unstakingResponse = await unstakeNFTs(item, wallet);
    if (unstakingResponse.status === "success") {
      setOpenModal(true);
      setModalStake({
        ...isModalStake,
        isStake: false,
        isStakeAll: false,
        isUnStake: true,
        isUnStakeAll: false,
      });
      fetchAllNFTs(setNftLists, wallet);
    } else {
      console.log('handleUnstake')
      console.log(unstakingResponse.status);
      console.log(unstakingResponse.message);
    }
  }
  return (
    <Box
      sx={{
        background: {
          sm: `none`,
          ss: `#222222`,
        },
      }}
    >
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
          staking
        </Typography>
        <ProgressBar />
        <StakingData wallet={wallet} />

        {/* Desktop  */}
        <Box
          sx={{
            display: {
              sm: `flex`,
              ss: `none`,
            },
            justifyContent: `space-between`,
            mt: 3,
          }}
        >
          <Box
            sx={{
              width: `49%`,
              background: `#222`,
            }}
          >
            <Box
              sx={{
                display: {
                  sm: `flex`,
                  ss: `none`,
                },
                justifyContent: `space-between`,
                alignItems: `center`,
                padding: `9px 20px`,
                border: `1px solid #FFC000`,
                background: `#151414`,
                borderRadius: `5px`,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Montserrat",
                  color: `white`,
                  fontWeight: 800,
                  fontSize: `18px`,
                }}
              >
                MY WALLET
              </Typography>
              <Box
                onClick={() => {
                  handleStakeAll();
                }}
                component={`button`}
                sx={{
                  background: unstakedLists.length !== 0 ? `#FFC000` : `#919191`,
                  borderRadius: `5px`,
                  padding: `12px 31px`,
                  color: `#151414`,
                  cursor: `pointer`,
                  border: `none`,
                }}
              >
                STAKE ALL
              </Box>
            </Box>

            <Box
              sx={{
                padding: `20px`,
                background: `#222222;`,
                position: `relative`,
                borderRadius: `0 0 5px 5px`,
              }}
            >
              {unstakedLists.length === 0 && (
                <Box
                  sx={{
                    minHeight: `685px`,
                  }}
                >
                  <Typography
                    sx={{
                      width: `100%`,
                      textAlign: `center`,
                      color: `#FFFFFF`,
                      fontFamily: "Montserrat",
                      fontWeight: 800,
                      fontSize: `17px`,
                      position: `absolute`,
                      left: `50%`,
                      top: `50%`,
                      transform: `translate(-50%,-50%)`,
                      textTransform: `uppercase`,
                    }}
                  >
                    there are no nfts to stake{" "}
                  </Typography>
                </Box>
              )}

              {unstakedLists.length > 0 && (
                <Box
                  sx={{
                    paddingRight: `8px`,
                    display: `flex`,
                    flexWrap: `wrap`,
                    justifyContent: `space-between`,
                    // height: `685px`, thomas removed testing
                    overflow: `auto`,
                    rowGap: `10px`,
                  }}
                  className="custom-scroll"
                >
                  {unstakedLists.map((item: any, idx: any) => {
                    if (item.staked === true) return null;

                    return (
                      <Box
                        key={idx}
                        sx={{
                          width: {
                            sm: `49%`,
                            ss: `100%`,
                          },
                        }}
                      >
                        <Box
                          sx={{
                            transition: `0.15s`,
                            "&:hover": {
                              border: `2px solid #FFC000`,
                              borderRadius: `8px`,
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
                              textTransform: `uppearcase`,
                              padding: `12px 0px`,
                            }}
                          >
                            {item?.name}
                          </Box>
                          <Box
                            component={`img`}
                            src={item?.img}
                            sx={{
                              width: `100%`,
                            }}
                          />
                          <Box
                            onClick={() => handleStaking(item)}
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
                            Stake
                          </Box>
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              )}
            </Box>
          </Box>

          <Box
            sx={{
              width: `49%`,
            }}
          >
            <Box
              sx={{
                display: {
                  sm: `flex`,
                  ss: `none`,
                },
                justifyContent: `space-between`,
                alignItems: `center`,
                padding: `9px 20px`,
                background: `#151414`,
                border: `1px solid #FFC000`,
                borderRadius: `5px`,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "Montserrat",
                  color: `white`,
                  fontWeight: 800,
                  fontSize: `18px`,
                }}
              >
                STAKED NFTs
              </Typography>
              <Box
                onClick={() => {
                  handleUnstakeAll();
                }}
                component={`button`}
                sx={{
                  background: stakedLists.length !== 0 ? `#FFC000` : `#919191`,
                  borderRadius: `5px`,
                  padding: `12px 31px`,
                  color: `#151414`,
                  cursor: `pointer`,
                  border: `none`,
                }}
              >
                UNSTAKE ALL
              </Box>
            </Box>

            <Box
              sx={{
                padding: `20px`,
                background: `#222222;`,
                position: `relative`,
                borderRadius: `0 0 5px 5px`,
              }}
            >
              {stakedLists.length === 0 && (
                <Box
                  sx={{
                    minHeight: `685px`,
                  }}
                >
                  <Typography
                    sx={{
                      width: `100%`,
                      textAlign: `center`,
                      color: `#FFFFFF`,
                      fontFamily: "Montserrat",
                      fontWeight: 800,
                      fontSize: `17px`,
                      position: `absolute`,
                      left: `50%`,
                      top: `50%`,
                      transform: `translate(-50%,-50%)`,
                      textTransform: `uppercase`,
                    }}
                  >
                    you didnt stake any nfts yet
                  </Typography>
                </Box>
              )}

              {stakedLists.length > 0 && (
                <Box
                  sx={{
                    paddingRight: `8px`,
                    display: `flex`,
                    flexWrap: `wrap`,
                    justifyContent: `space-between`,
                    // height: `685px`, thomas removed testing
                    overflow: `auto`,
                    rowGap: `10px`,
                  }}
                  className="custom-scroll"
                >
                  {stakedLists.map((item: any, idx: any) => {
                    //staked lists on mobile
                    return (
                      <Box
                        key={idx}
                        sx={{
                          width: {
                            sm: `49%`,
                            ss: `100%`,
                          },
                        }}
                      >
                        <Box
                          sx={{
                            transition: `0.15s`,
                            "&:hover": {
                              border: `2px solid #FFC000`,
                              borderRadius: `8px`,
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
                              textTransform: `uppearcase`,
                              padding: `12px 0px`,
                            }}
                          >
                            {item.name}
                          </Box>
                          <Box
                            component={`img`}
                            src={item.img}
                            sx={{
                              width: `100%`,
                            }}
                          />
                          <Box
                            onClick={() => {
                              handleUnstake(item);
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
                            Unstake
                          </Box>
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              )}
            </Box>
          </Box>
        </Box>

        {/* Mobile */}
        <Box
          sx={{
            display: {
              sm: `none`,
              ss: `flex`,
            },
            alignItems: `center`,
            borderRadius: `5px`,
            mt: 4,
            border: `2px solid #FFC000`,
            background: "#FFC000",
          }}
        >
          <Box
            onClick={() => setTab({ ...isTab, stake: true, unStake: false })}
            sx={{
              width: `49%`,
              background: isTab.stake ? `#FFC000` : `#151414`,
              color: isTab.stake ? `#151414` : `#FFC000`,
              padding: 2,
              textAlign: `center`,
              cursor: `pointer`,
              borderRadius: isTab.stake ? 0 : `5px 0px 0px 5px`,
            }}
          >
            MY WALLET
          </Box>
          <Box
            onClick={() => setTab({ ...isTab, stake: false, unStake: true })}
            sx={{
              width: `49%`,
              background: isTab.unStake ? `#FFC000` : `#151414`,
              color: isTab.unStake ? `#151414` : `#FFC000`,
              padding: 2,
              textAlign: `center`,
              cursor: `pointer`,
              borderRadius: isTab.unStake ? 0 : `0px 5px 5px 0px`,
            }}
          >
            STAKED NFTS
          </Box>
        </Box>

        {isTab.stake && (
          <Box
            sx={{
              display: {
                sm: `none`,
                ss: `block`,
              },
              py: 1.5,
              background: `#222222;`,
              position: `relative`,
              borderRadius: `0 0 5px 5px`,
              marginBottom: `80px`,
            }}
          >
            {unstakedLists.length === 0 && (
              <Box
                sx={{
                  minHeight: `49vh`,
                }}
              >
                <Typography
                  sx={{
                    width: `100%`,
                    textAlign: `center`,
                    color: `#FFFFFF`,
                    fontFamily: "Montserrat",
                    fontWeight: 800,
                    fontSize: `17px`,
                    position: `absolute`,
                    left: `50%`,
                    top: `50%`,
                    transform: `translate(-50%,-50%)`,
                    textTransform: `uppercase`,
                  }}
                >
                  there are no nfts to stake{" "}
                </Typography>
              </Box>
            )}

            {unstakedLists.length > 0 && (
              <Box>
                <Box
                  sx={{
                    display: `flex`,
                    flexWrap: `wrap`,
                    justifyContent: `space-between`,
                    // overflow: `auto`,
                    rowGap: `16px`,
                    // height: `450px`,
                    // pr: 1
                  }}
                  className="custom-scroll"
                >
                  {unstakedLists.map((item: any, idx: any) => {
                    if (item.staked === true) return null;
                    return (
                      <Box
                        key={idx}
                        sx={{
                          width: `48%`,
                        }}
                      >
                        <Box
                          sx={{
                            transition: `0.15s`,
                            "&:hover": {
                              border: `2px solid #FFC000`,
                              borderRadius: `8px`,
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
                              textTransform: `uppearcase`,
                              padding: `12px 0px`,
                            }}
                          >
                            {item?.name}
                          </Box>
                          <Box
                            component={`img`}
                            src={item?.img}
                            sx={{
                              width: `100%`,
                            }}
                          />
                          <Box
                            onClick={() => {
                              handleStaking(item);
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
                            Stake
                          </Box>
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            )}
          </Box>
        )}
        {isTab.unStake && (
          <Box
            sx={{
              display: {
                sm: `none`,
                ss: `block`,
              },
              py: 1.5,
              background: `#222222;`,
              position: `relative`,
              borderRadius: `0 0 5px 5px`,
              marginBottom: `80px`,
            }}
          >
            {stakedLists.length === 0 && (
              <Box
                sx={{
                  minHeight: `49vh`,
                }}
              >
                <Typography
                  sx={{
                    width: `100%`,
                    textAlign: `center`,
                    color: `#FFFFFF`,
                    fontFamily: "Montserrat",
                    fontWeight: 800,
                    fontSize: `17px`,
                    position: `absolute`,
                    left: `50%`,
                    top: `50%`,
                    transform: `translate(-50%,-50%)`,
                    textTransform: `uppercase`,
                  }}
                >
                  you didnt stake any nfts yet
                </Typography>
              </Box>
            )}

            {stakedLists.length > 0 && (
              <Box>
                <Box
                  sx={{
                    display: `flex`,
                    flexWrap: `wrap`,
                    justifyContent: `space-between`,
                    // overflow: `auto`,
                    rowGap: `16px`,
                    // height: `450px`,
                    // pr: 1
                  }}
                  className="custom-scroll"
                >
                  {stakedLists.map((item: any, idx: any) => {
                    //staked lists on desktop
                    return (
                      <Box
                        key={idx}
                        sx={{
                          width: `48%`,
                        }}
                      >
                        <Box
                          sx={{
                            transition: `0.15s`,
                            "&:hover": {
                              border: `2px solid #FFC000`,
                              borderRadius: `8px`,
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
                              textTransform: `uppearcase`,
                              padding: `12px 0px`,
                            }}
                          >
                            {item?.name}
                          </Box>
                          <Box
                            component={`img`}
                            src={item?.img}
                            sx={{
                              width: `100%`,
                            }}
                          />
                          <Box
                            // onClick={() => handleStaking(idx)}
                            onClick={() => {
                              handleUnstake(item);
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
                            Unstake
                          </Box>
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            )}
          </Box>
        )}
      </Box>
      {isTab.stake && unstakedLists.length > 0 && (
        <Box
          sx={{
            display: {
              sm: `none`,
              ss: `flex`,
            },
            position: `fixed`,
            bottom: `0px`,
            width: `100%`,
            left: `50%`,
            transform: `translate(-50%,0px)`,
            justifyContent: `center`,
            padding: `24px 0px`,
            background: `#151414`,
          }}
        >
          <Box
            onClick={() => {
              handleStakeAll();
            }}
            component={`button`}
            sx={{
              width: `90%`,
              background: `#333333`,
              borderRadius: `5px`,
              padding: `12px 31px`,
              cursor: `pointer`,
              border: `1px solid #FFC000`,
              color: `#FFC000`,
            }}
          >
            STAKE ALL
          </Box>
        </Box>
      )}

      {isTab.unStake && stakedLists.length > 0 && (
        <Box
          sx={{
            display: {
              sm: `none`,
              ss: `flex`,
            },
            position: `fixed`,
            bottom: `0px`,
            width: `100%`,
            left: `50%`,
            transform: `translate(-50%,0px)`,
            justifyContent: `center`,
            padding: `24px 0px`,
            background: `#151414`,
          }}
        >
          <Box
            onClick={() => {
              handleUnstakeAll();
            }}
            component={`button`}
            sx={{
              width: `90%`,
              background: `#333333`,
              borderRadius: `5px`,
              padding: `12px 31px`,
              cursor: `pointer`,
              border: `1px solid #FFC000`,
              color: `#FFC000`,
            }}
          >
            UNSTAKE ALL
          </Box>
        </Box>
      )}

      <StakingModal
        isOpenModal={isOpenModal}
        setOpenModal={isOpenModal}
        closeModal={() => setOpenModal(false)}
        handleStaking={handleStaking}
        handleUnstake={handleUnstake}
        handleStakeAll={handleStakeAll}
        handleUnstakeAll={handleUnstakeAll}
        isModalStake={isModalStake}
      />
    </Box>
  );
};

export default Staking;
