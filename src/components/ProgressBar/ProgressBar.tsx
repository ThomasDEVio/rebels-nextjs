import { Box, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import fetchPercentageStaked from "../../libs/fetchPercentageStaked";

interface ProgressBarProps {
  filteredNftList: any[]
}

const ProgressBar = (props: ProgressBarProps) => {
  const { filteredNftList } = props;
  const [percentageStaked, setPercentageStaked] = useState<number>(0);
  useEffect(() => {
      fetchPercentageStaked(setPercentageStaked)
  }, [filteredNftList]);
  return (
    <Box sx={{
      marginTop: {
        sm: `85px`,
        ss: 0
      }
    }} >
      <Box sx={{
        display: {
          sm: `flex`,
          ss: `none`
        },
        alignItems: `center`
      }} >
        <Typography variant='h6' sx={{
          width: {
            sm: `25%`,
            ss: `100%`
          },
          color: `#FFC000`,
          fontSize: `20px`,
        }} >Total NFTs Staked</Typography>
        <Box sx={{
          width: {
            sm: `80%`,
            ss: `100%`
          },
          height: `24px`,
          position: `relative`,
          textAlign: `center`,
          background: ` #D9D9D9`,
          borderRadius: `50px`,
          ml: {
            sm: 3,
            ss: 0
          },
          mt: {
            sm: 0,
            ss: 3
          }
        }} >
          <Box sx={{
            height: `24px`,
            background: `#FFC000`,
            borderRadius: `50px`,
            width: `0%`,
          }} >
            <Typography sx={{
              fontFamily: 'Montserrat',
              color: `#151414`,
              fontWeight: 800,
              position: `absolute`,
              left: `50%`,
              transform: `translate(-50%,0)`,
              fontSize: `15px`,
            }} >{percentageStaked}%</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default ProgressBar