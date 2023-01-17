import { useEffect, useState } from 'react'
import { Box, Typography } from '@mui/material'

import ProgressBar from '../../components/ProgressBar/ProgressBar'
import StakingData from '../../components/StakingData/StakingData'
import CustomFilter from '../../components/CustomFilter/CustomFilter'
import CustomSort from '../../components/CustomSort/CustomSort'
import { ProductModal } from '../../components'
import './marketplace.module.scss'
import { useWallet } from "@noahsaso/cosmodal";


const Marketplace = () => {
  const { address } = useWallet();
  let wallet = address;  const [isOpenModal, setOpen] = useState(false);
  const [nftLists, setNftLists] = useState<any[]>([
    { id: 0, name: `NO. 1`, img: `assets/images/team1.png`, price: 300, type: 'Rebels' },
    { id: 1, name: `NO. 2`, img: `assets/images/team2.png`, price: 500, type: `Rebels` },
    { id: 2, name: `NO. 3`, img: `assets/images/team3.png`, price: 200, type: `Rebels` },
    { id: 3, name: `NO. 4`, img: `assets/images/team4.png`, price: 800, type: `Rebels` },
    { id: 4, name: `NO. 5`, img: `assets/images/team5.png`, price: 100, type: `Rebels` },
    { id: 5, name: `NO. 6`, img: `assets/images/team1.png`, price: 450, type: `Rebels` },
    { id: 6, name: `NO. 7`, img: `assets/images/team2.png`, price: 120, type: `Rebels` },
    { id: 7, name: `NO. 8`, img: `assets/images/team3.png`, price: 100, type: `Rebels` },
    { id: 8, name: `NO. 9`, img: `assets/images/team4.png`, price: 450, type: `Rebels` },
    { id: 9, name: `NO. 10`, img: `assets/images/team5.png`, price: 120, type: `Rebels` },
  ])
  const [menuList, setMenuList] = useState([
    { id: 0, name: 'Rebels', isCheck: true },
    { id: 1, name: `Onna Mush`, isCheck: true },
    { id: 2, name: `Wolf Hunters`, isCheck: true },
    { id: 3, name: 'TSAS', isCheck: true },
    { id: 4, name: `PS Lab`, isCheck: true },
    { id: 5, name: `Fragments`, isCheck: true },
  ])
  const [object, setObject] = useState()
  const [nftShowlist, setNftShowList] = useState(false)

  useEffect(() => {
    if (nftLists.filter((item: any) => menuList.find(menu => menu.name === item.type)?.isCheck).length) {
      setNftShowList(true)
    } else {
      setNftShowList(false)
    }
  }, [nftLists, menuList])

  return (
    <Box sx={{
      background: {
        sm: `none`,
        ss: `#222222`
      }
    }} >
      <ProductModal setOpen={setOpen} open={isOpenModal} object={object} />
      <Box sx={{
        maxWidth: {
          lg: `1164px`,
          ss: `90%`
        },
        margin: `0 auto`,
        mt: 9,
        pb: 3
      }} >
        <Typography sx={{
          display: {
            sm: `none`,
            ss: `block`
          },
          textAlign: `center`,
          fontFamily: 'Montserrat',
          fontWeight: 800,
          fontSize: `20px`,
          color: `#FFFFFF`,
          textTransform: `uppercase`
        }} >marketplace</Typography>
        <ProgressBar />
        <StakingData wallet={wallet} />
        <Box>
          <Box sx={{
            width: `100%`,
            mt: 3
          }} >
            <Box sx={{
              display: `flex`,
              justifyContent: `space-between`,
              alignItems: `center`,
              padding: `11px 20px`,
              background: `#151414`,
              border: `1px solid #FFC000`,
              borderRadius: `5px 5px 0px 0px`
            }} >
              <Typography sx={{
                display: {
                  sm: `block`,
                  ss: `none`
                },
                fontFamily: 'Montserrat',
                color: `white`,
                fontWeight: 800,
                fontSize: `18px`,
                textTransform: `uppercase`
              }} >Marketplace</Typography>
              <Typography sx={{
                fontFamily: 'Montserrat',
                fontWeight: 800,
                fontSize: `20px`,
                color: `white`
              }} >
                {nftLists.length} Items
              </Typography>
              <Box sx={{
                display: `flex`,
                alignItems: `center`,
                justifyContent: 'center',
                gap: `8px`
              }} >
                <CustomFilter
                  nftLists={nftLists}
                  menuList={menuList}
                  setMenuList={setMenuList}
                  setNftLists={setNftLists}
                />
                <CustomSort
                  nftLists={nftLists}
                  setNftLists={setNftLists}
                />
              </Box>
            </Box>

            <Box sx={{
              mt: {
                sm: 0,
                ss: 2
              },
              padding: {
                sm: `20px`,
                ss: 0
              },
              background: `#222222;`,
              position: `relative`
            }}>
              {
                !nftShowlist &&
                <Box sx={{
                  minHeight: {
                    sm: `685px`,
                    ss: `52vh`
                  },
                  borderRadius: `0px 0px 5px 5px`,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }} >
                  <Typography sx={{
                    color: `#FFFFFF`,
                    fontFamily: 'Montserrat',
                    fontWeight: 800,
                    fontSize: `17px`,
                    textTransform: `uppercase`
                  }} >there are no nfts to purchase </Typography>
                </Box>
              }
              {
                nftShowlist && <Box sx={{
                  display: `flex`,
                  flexWrap: `wrap`,
                  // gap: `8px`,
                  rowGap: `2.3%`,
                  columnGap: {
                    sm: `3%`,
                    ss: `4%`
                  },
                  height: {
                    sm: `685px`,
                    ss: `auto`
                  },
                  overflow: {
                    sm: `auto`,
                    ss: `none`
                  },
                  borderRadius: `0px 0px 5px 5px`
                }}
                  className="custom-scroll"
                >
                  {
                    nftLists.filter((item: any) => menuList.find(menu => menu.name === item.type)?.isCheck).map((item: any, idx: any) =>
                      <Box
                        key={idx}
                        sx={{
                          width: {
                            md: `22%`,
                            sm: `32%`,
                            ss: `47%`
                          },
                          transition: `0.15s`,
                          my: {
                            sm: 0,
                            ss: `8px`
                          },
                          border: `1px solid rgb(0,0,0,0)`,
                          borderRadius: '7px',
                          '&:hover': {
                            borderColor: `#FFC000`,
                          }
                        }} >

                        <Box sx={{
                          background: `#333333`,
                          borderRadius: `5px 5px 0px 0px`,
                          textAlign: `center`,
                          fontSize: `12px`,
                          color: `#FFFFFF`,
                          textTransform: `uppearcase`,
                          padding: `12px 0px`
                        }} >{item.name}</Box>
                        <Box sx={{
                          // width: `246px`,
                          // height: `246px`
                        }} >
                          <Box
                            component={`img`}
                            src={item.img}
                            sx={{
                              width: `100%`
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
                            '&:hover': {
                              color: `black`,
                              background: `#FFC000`
                            }
                          }} >
                          purchase
                        </Box>
                      </Box>
                    )
                  }
                </Box>
              }
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Marketplace