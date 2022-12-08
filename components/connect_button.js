import { useWalletManager, useWallet, WalletConnectionStatus } from "@noahsaso/cosmodal";
import { Button, Typography } from "@mui/material";
import styles from "./header/header.module.scss";
export default function WalletConnect() {
  // const wallet = useContext(WalletContext);

  const { connect, disconnect } = useWalletManager();
  const { status, error, address } = useWallet();

  
  return status === WalletConnectionStatus.Connected ? (
    <Button className={styles.wallet_btn} onClick={disconnect} >
      <Typography variant="h6">{address.slice(30)}</Typography>
    </Button>
  ) : (
    <>
      <Button className={styles.wallet_btn} onClick={connect}>
        <Typography variant="h6">Connect Wallet</Typography>
      </Button>
      {error && <p>{error instanceof Error ? error.message : `${error}`}</p>}
    </>
  );
}
