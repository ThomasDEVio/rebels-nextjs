import * as React from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Typography from "@mui/material/Typography";
import { useEffect } from "react";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "#151414",
  border: "2px solid #FFC000",
  boxShadow: 24,
  borderRadius: `5px`,
  padding: `36px 15px`,
  maxWidth: "70%",
  width: "360px",
  zIndex: 9999,
};

const CustomModal = (props: any) => {
  const { isOpenModal, closeModal, isModalStake,setUnstakeAllConfirmation } = props;

  useEffect(() => {
    //close modal after 2 seconds
    if (isModalStake.isStake || isModalStake.isStakeAll || isModalStake.isUnStake) {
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
            {isModalStake.isStake && `Your NFT has been staked successfully`}
            {isModalStake.isStakeAll && `Your NFTs have been staked successfully`}
            {isModalStake.isUnStake && `Your NFT has been unstaked successfully`}
          </Typography>
          <div style={{ color: "white", textAlign: "center" }}>
            {isModalStake.isUnStakeAll && <UnstakeAllSection setUnstakeAllConfirmation={setUnstakeAllConfirmation}/>}
          </div>
        </Box>
      </Fade>
    </Modal>
  );
};
export default CustomModal;


function UnstakeAllSection(props:any) {
  const { setUnstakeAllConfirmation } = props;
  return (
    <div>
      <h2 className="yellowHeading">warning</h2>
      <h5>You are about to unstake all your NFTs</h5>
      <div>
        <button onClick={() => setUnstakeAllConfirmation(true)} className="yellowButton">
          Confirm
        </button>
      </div>
    </div>
  );
}
