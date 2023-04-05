import { Box, Typography } from "@mui/material"
import { useEffect, useState } from "react"
import fetchStakingData from "../../libs/fetchStakingData";
import fetchPercentageStaked from "../../libs/fetchPercentageStaked";

const StakingData = (wallet:any) => {
  const [stakedData, setStakedData] = useState<any>({});
  const [percentageStaked, setPercentageStaked] = useState<number>(0);

  useEffect(() => {
    if(wallet){
      fetchStakingData(setStakedData,wallet.wallet)
    }
  }, [wallet]);
  useEffect(() => {
      fetchPercentageStaked(setPercentageStaked)
  }, []);

  return (
    <Box>

      {/* Desktop */}
      <Box sx={{
        display: {
          sm: `flex`,
          ss: `none`
        },
        marginTop: `21px`,
        background: `#333333`,
        borderRadius: `5px`,
        padding: `8px 0px`
      }} >
        <Box sx={{
          width: {
            sm: `33%`,
            ss: `100%`
          },
          textAlign: `center`,
          borderRight: {
            sm: `1px solid #FFC000`,
            ss: `none`
          },
          borderBottom: {
            sm: `none`,
            ss: `1px solid #FFC000`
          },
          padding: `12px 0px`
        }} >
          <Typography sx={{
            fontFamily: `Montserrat`,
            fontSize: `18px`,
            color: `#FFC000`,
            fontWeight: 600,
          }} >My staked NFTs</Typography>
          <Typography sx={{
            fontFamily: `Montserrat`,
            fontSize: `22px`,
            color: `white`,
            fontWeight: 900,
            textTransform: `uppercase`
          }} >{stakedData?.totalNFTsStakedByWallet} NFTs</Typography>
        </Box>
        <Box sx={{
          width: {
            sm: `33%`,
            ss: `100%`
          },
          textAlign: `center`,
          borderRight: {
            sm: `1px solid #FFC000`,
            ss: `none`
          },
          borderBottom: {
            sm: `none`,
            ss: `1px solid #FFC000`
          },
          padding: `16px 0px`,
        }} >
          <Typography sx={{
            fontFamily: `Montserrat`,
            fontSize: `18px`,
            color: `#FFC000`,
            fontWeight: 600,
          }} >Daily Earnings</Typography>
          <Typography sx={{
            fontFamily: `Montserrat`,
            fontSize: `22px`,
            color: `white`,
            fontWeight: 900,
            textTransform: `uppercase`
          }} >{stakedData?.dailyEarningsForWallet?._sum.points_per_period} rbl</Typography>
        </Box>
        <Box sx={{
          width: {
            sm: `33%`,
            ss: `100%`
          },
          textAlign: `center`,
          padding: `16px 0px`,
        }} >
          <Typography sx={{
            fontFamily: `Montserrat`,
            fontSize: `18px`,
            color: `#FFC000`,
            fontWeight: 600,
          }} >RBL Balance</Typography>
          <Typography sx={{
            fontFamily: `Montserrat`,
            fontSize: `22px`,
            color: `white`,
            fontWeight: 900,
            textTransform: `uppercase`
          }} >{stakedData?.totalEarningsForWallet?._sum.points_balance} rbl</Typography>
        </Box>
      </Box>

      {/* Mobile */}
      <Box sx={{
        mt: 1.5,
        display: {
          sm: `none`,
          ss: `flex`
        },
        justifyContent: `space-between`,
        flexWrap: `wrap`,
        gap: {
          sm: 2,
          ss: 1.5
        }
      }} >
        <Box sx={{
          width: `calc(50% - 10px)`,
          background: `#333333`,
          boxShadow: `0px 0px 5px 1px rgba(0, 0, 0, 0.25)`,
          borderRadius: `5px`,
          border: `none`,
          textAlign: `center`,
          padding: `24px 2px`
        }} >
          <Typography sx={{
            fontFamily: 'Montserrat',
            fontWeight: 500,
            fontSize: `13px`,
            color: `#FFC000`,
          }} >Total NFTs staked</Typography>
          <Typography sx={{
            fontFamily: 'Montserrat',
            fontWeight: 800,
            fontSize: `16px`,
            color: `#FFFFFF`
          }}  >
            {percentageStaked}%
          </Typography>
        </Box>
        <Box sx={{
          width: `calc(50% - 10px)`,
          background: `#333333`,
          boxShadow: `0px 0px 5px 1px rgba(0, 0, 0, 0.25)`,
          borderRadius: `5px`,
          border: `none`,
          textAlign: `center`,
          padding: `24px 2px`
        }} >
          <Typography sx={{
            fontFamily: 'Montserrat',
            fontWeight: 500,
            fontSize: `13px`,
            color: `#FFC000`,
          }} >My Staked NFTs</Typography>
          <Typography sx={{
            fontFamily: 'Montserrat',
            fontWeight: 800,
            fontSize: `16px`,
            textTransform: `uppercase`,
            color: `#FFFFFF`
          }}  >
            {stakedData?.totalNFTsStakedByWallet} nft{stakedData?.totalNFTsStakedByWallet > 1 ? 's' : ''}
          </Typography>
        </Box>
        <Box sx={{
          width: `calc(50% - 10px)`,
          background: `#333333`,
          boxShadow: `0px 0px 5px 1px rgba(0, 0, 0, 0.25)`,
          borderRadius: `5px`,
          border: `none`,
          textAlign: `center`,
          padding: `24px 2px`
        }} >
          <Typography sx={{
            fontFamily: 'Montserrat',
            fontWeight: 500,
            fontSize: `13px`,
            color: `#FFC000`,
          }} >Daily Earnings</Typography>
          <Typography sx={{
            fontFamily: 'Montserrat',
            fontWeight: 800,
            fontSize: `16px`,
            textTransform: `uppercase`,
            color: `#FFFFFF`
          }}  >
            {stakedData?.dailyEarningsForWallet?._sum.points_per_period} rbl
          </Typography>
        </Box>
        <Box sx={{
          width: `calc(50% - 10px)`,
          background: `#333333`,
          boxShadow: `0px 0px 5px 1px rgba(0, 0, 0, 0.25)`,
          borderRadius: `5px`,
          border: `none`,
          textAlign: `center`,
          padding: `24px 2px`
        }} >
          <Typography sx={{
            fontFamily: 'Montserrat',
            fontWeight: 500,
            fontSize: `13px`,
            color: `#FFC000`,
          }} >RBL Balance</Typography>
          <Typography sx={{
            fontFamily: 'Montserrat',
            fontWeight: 800,
            fontSize: `16px`,
            textTransform: `uppercase`,
            color: `#FFFFFF`
          }}  >
            {stakedData?.totalEarningsForWallet?._sum.points_balance} rbl
          </Typography>
        </Box>
      </Box>
    </Box>

  )
}

export default StakingData