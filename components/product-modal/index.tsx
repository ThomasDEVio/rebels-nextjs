import "./product.module.scss";
import styles from "./product.module.scss";
import RaffleModal from "./raffleModal";
import OtherModal from "./otherModal";
/*eslint-disable @next/next/no-img-element */

export default function ProductModal(props:any) {
  const { open, setOpen, object } = props;
  return (
    <>
      {open ? (
        <div className={styles.modal_container}>
          {object.type === "raffle" ? <RaffleModal object={object} setOpen={setOpen} /> : <OtherModal object={object} setOpen={setOpen} />}
        </div>
      ) : (
        <></>
      )}
    </>
  );
}
