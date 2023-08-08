import { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import ProgressBar from "../../components/ProgressBar/ProgressBar";
import StakingData from "../../components/StakingData/StakingData";
import StakingModal from "../../components/StakingModal/StakingModal";
import "./staking.module.scss";
import sleep from "../../libs/sleep";

import { useWallet } from "@noahsaso/cosmodal";
import fetchAllNFTs from "../../libs/fetchAllNFTs";
import stakeNFTs from "../../libs/stakeNFTsHelper";
import unstakeNFTs from "../../libs/unstakeNFTsHelper";

import { Notify } from "notiflix/build/notiflix-notify-aio";
import { deleteCookie, setCookie } from "cookies-next";
import { signKeplr } from "../../libs/signVerifyKeplr";

async function errorOnAction(message: string, walletClient: any, wallet: string) {
  Notify.warning(message);
  deleteCookie("signature");
  const signatureFresh = await signKeplr(walletClient, wallet);
  if (signatureFresh == undefined) return Notify.warning("Signature failed, please try again");
  const base64Signature = btoa(JSON.stringify(signatureFresh));
  setCookie("signature", base64Signature, { sameSite: "strict", secure: true });
}
//disable eslint
/* eslint-disable */

const Staking = () => {
  const { error, address, walletClient } = useWallet();
  let wallet = address || "";

  const [nftLists, setNftLists] = useState<any[]>([]);
  const [unstakedLists, setUnstakedLists] = useState<any[]>([]);
  const [stakedLists, setStakedLists] = useState<any[]>([]);
  const [isOpenModal, setOpenModal] = useState(false);
  const [unstakeModalData, setUnstakeModalData] = useState<any>({}); //data for unstake modal
  const [isModalStake, setModalStake] = useState({
    isStake: false,
    isStakeAll: false,
    isUnStake: false,
    isUnStakeConfirmation: false,
    isUnStakeAll: false,
  });
  const [unstakeAllConfirmation, setUnstakeAllConfirmation] = useState(false);

  const [isTab, setTab] = useState({
    stake: true,
    unStake: false,
  });
  useEffect(() => {
    if (wallet?.length === 44) {
      fetchAllNFTs(setNftLists, wallet);

      if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log("wallet changed");
    } else {
      //if wallet is not connected
      setNftLists([]);
    }
  }, [wallet]);

  useEffect(() => {
    if (unstakeAllConfirmation) {
      // console.log('unstaking all', unstakeAllConfirmation);
      handleUnstakeAll();
      //close modal
      setOpenModal(false);
      setUnstakeAllConfirmation(false);
      setModalStake({
        ...isModalStake,
        isStake: false,
        isStakeAll: false,
        isUnStake: false,
        isUnStakeAll: false,
      });
    }
  }, [unstakeAllConfirmation]);

  useEffect(() => {
    let stakedListTemp = new Array();
    let unstakedListTemp = new Array();
    setStakedLists([]);
    setUnstakedLists([]);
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
    console.log(stakingResponse);
    if (stakingResponse.status === "success") {
      setOpenModal(true);
      setModalStake({
        ...isModalStake,
        isStake: false,
        isStakeAll: true,
        isUnStake: false,
        isUnStakeAll: false,
      });
      fetchAllNFTs(setNftLists, wallet, stakingResponse.data);
    } else {
      errorOnAction(stakingResponse, walletClient, wallet);
      console.log(stakingResponse.status);
      console.log(stakingResponse.message);
    }
  }

  async function handleUnstakeAll() {
    if (unstakeAllConfirmation) {
      const unstakingResponse = await unstakeNFTs({}, wallet);
      console.log(unstakingResponse);
      if (unstakingResponse.status === "success") {
        fetchAllNFTs(setNftLists, wallet, unstakingResponse.data);
      } else {
        errorOnAction(unstakingResponse, walletClient, wallet);
        console.log(unstakingResponse.status);
        console.log(unstakingResponse.message);
      }
    }
  }
  async function handleStaking(item: any) {
    const stakingResponse = await stakeNFTs(item, wallet);
    if (stakingResponse.status === "success") {
      setOpenModal(true);
      setModalStake({
        isUnStake: false,
        isUnStakeAll: false,
        isUnStakeConfirmation: false,
        isStakeAll: false,
        isStake: true,
      });
      fetchAllNFTs(setNftLists, wallet);
    } else {
      errorOnAction(stakingResponse, walletClient, wallet);
      console.log("handleStaking");
      console.log(stakingResponse.status);
      console.log(stakingResponse.message);
    }
  }

  async function handleUnstake(item: any) {
    const unstakingResponse = await unstakeNFTs(item, wallet);
    if (unstakingResponse.status === "success") {
      await sleep(400);
      setOpenModal(true);
      setModalStake({
        isUnStake: true,
        isUnStakeConfirmation: false,
        isUnStakeAll: false,
        isStakeAll: false,
        isStake: false,
      });
      fetchAllNFTs(setNftLists, wallet);
    } else {
      errorOnAction(unstakingResponse, walletClient, wallet);
      console.log("handleUnstake");
      console.log(unstakingResponse.status);
      console.log(unstakingResponse.message);
    }
  }

  async function openUnstakeModal(item: any) {
    setUnstakeModalData(item);
    setOpenModal(true);
    setModalStake({
      isUnStake: false,
      isUnStakeConfirmation: true,
      isUnStakeAll: false,
      isStakeAll: false,
      isStake: false,
    });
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
          }}
        >
          Staking
        </Typography>
        <ProgressBar filteredNftList={nftLists} />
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
                My Wallet
              </Typography>
              <Box
                onClick={() => {
                  handleStakeAll();
                }}
                disabled={unstakedLists.length === 0}
                component={`button`}
                sx={{
                  background: unstakedLists.length !== 0 ? `#FFC000` : `#919191`,
                  borderRadius: `5px`,
                  padding: `12px 31px`,
                  color: `#151414`,
                  cursor: `pointer`,
                  border: `none`,
                  userSelect: `none`,
                }}
              >
                Stake All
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
                    }}
                  >
                    No NFTs to stake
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
                Staked NFTs
              </Typography>
              <Box
                onClick={() => {
                  setOpenModal(true);
                  setModalStake({
                    isUnStakeAll: true,
                    isUnStakeConfirmation: false,
                    isStakeAll: false,
                    isUnStake: false,
                    isStake: false,
                  });
                }}
                component={`button`}
                sx={{
                  background: stakedLists.length !== 0 ? `#FFC000` : `#919191`,
                  borderRadius: `5px`,
                  padding: `12px 31px`,
                  color: `#151414`,
                  cursor: `pointer`,
                  border: `none`,
                  userSelect: `none`,
                }}
                disabled={stakedLists.length === 0}
              >
                Unstake All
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
                    }}
                  >
                    No staked NFTs found!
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
                    //staked lists on desktop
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
                            sx={{
                              background: `#333333`,
                              fontSize: `12px`,
                              color: `#FFFFFF`,
                              textTransform: `uppearcase`,
                              padding: `12px 12px 0`,
                            }}
                          >
                            Days staked:
                            <b>
                              {item.days_staked} {item.days_staked == 1 ? "day" : "days"}
                            </b>
                          </Box>
                          <Box
                            sx={{
                              background: `#333333`,
                              fontSize: `12px`,
                              color: `#FFFFFF`,
                              textTransform: `uppearcase`,
                              padding: `12px 12px 20px`,
                            }}
                          >
                            Accumulated points: <b>{item.points_balance} RBL</b>
                          </Box>
                          <Box
                            onClick={() => {
                              openUnstakeModal(item);
                            }}
                            sx={{
                              background: `#333333`,
                              borderRadius: `0px 0px 5px 5px`,
                              textAlign: `center`,
                              fontSize: `13px`,
                              color: `#FFC000`,
                              fontWeight: 700,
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
            My Wallet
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
            Staked NFTs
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
                  }}
                >
                  No NFTs to stake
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
                  }}
                >
                  No staked NFTs found!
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
                            sx={{
                              background: `#333333`,
                              fontSize: `12px`,
                              color: `#FFFFFF`,
                              textTransform: `uppearcase`,
                              padding: `12px 12px 0`,
                            }}
                          >
                            Days staked:
                            <b>
                              {item.days_staked} {item.days_staked == 1 ? "day" : "days"}
                            </b>
                          </Box>
                          <Box
                            sx={{
                              background: `#333333`,
                              fontSize: `12px`,
                              color: `#FFFFFF`,
                              textTransform: `uppearcase`,
                              padding: `12px 12px 20px`,
                            }}
                          >
                            Accumulated points: <b>{item.points_balance} RBL</b>
                          </Box>
                          <Box
                            onClick={() => {
                              openUnstakeModal(item);
                            }}
                            sx={{
                              background: `#333333`,
                              borderRadius: `0px 0px 5px 5px`,
                              textAlign: `center`,
                              fontSize: `13px`,
                              color: `#FFC000`,
                              fontWeight: 700,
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
            disabled={unstakedLists.length === 0}
            component={`button`}
            sx={{
              width: `90%`,
              background: `#333333`,
              borderRadius: `5px`,
              padding: `12px 31px`,
              cursor: `pointer`,
              border: `1px solid #FFC000`,
              color: `#FFC000`,
              userSelect: `none`,
            }}
          >
            Stake All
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
              setOpenModal(true);
              setModalStake({
                isUnStakeAll: true,
                isStakeAll: false,
                isUnStakeConfirmation: false,
                isUnStake: false,
                isStake: false,
              });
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
              userSelect: `none`,
            }}
            disabled={stakedLists.length === 0}
          >
            Unstake All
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
        setUnstakeAllConfirmation={setUnstakeAllConfirmation}
        isModalStake={isModalStake}
        unstakeModalData={unstakeModalData}
        setUnstakeModalData={setUnstakeModalData}
      />
    </Box>
  );
};

export default Staking;
