import * as React from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Typography from "@mui/material/Typography";
import { useEffect } from "react";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 360,
  bgcolor: "#151414",
  border: "2px solid #FFC000",
  bosshadow: 24,
  borderRadius: `5px`,
  padding: `36px 0px`,
};

const CustomModal = (props: any) => {
  const { isOpenModal, closeModal, isModalStake } = props;
  useEffect(() => {
    //close modal after 2 seconds
    if (isModalStake.isStake || isModalStake.isUnStake || isModalStake.isStakeAll || isModalStake.isUnStakeAll) {
      const timer = setTimeout(() => {
        closeModal();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isModalStake, closeModal]);
  

  return (
    <Modal
      aria-labelledby="transition-modal-title"
      aria-describedby="transition-modal-description"
      open={isOpenModal}
      onClose={closeModal}
      closeAfterTransition
      BackdropComponent={Backdrop}
      BackdropProps={{
        timeout: 500,
      }}
    >
      <Fade in={isOpenModal}>
        <Box sx={style}>
          <Typography
            sx={{
              fontFamily: "Montserrat",
              fontSize: `20px`,
              color: `white`,
              textAlign: `center`,
              fontWeight: 800,
            }}
          >
            {isModalStake.isStake &&
              `Your NFT has been staked successfully`}
            {isModalStake.isStakeAll &&
              `Your NFTs have been staked successfully`}
              {isModalStake.isUnStake &&
              `Your NFT has been unstaked successfully`}
            {isModalStake.isUnStakeAll &&
              `Your NFTs have been unstaked successfully`}
          </Typography>
        </Box>
      </Fade>
    </Modal>
  );
};
export default CustomModal;
