import { useCallback } from "react";
import styles from "./fullWidthForm.module.css";

/* eslint-disable react/no-unstable-nested-components  */
export default function FullWidthNumberForm(props) {
  // const [count, setCount] = useState(1);
  const { autoFocus, setQuantity, quantity, object } = props;

  function Child(props) {
    const { object } = props;
    const { ticket_cap, ticket_maxsupply } = object;

    let totalPlayers,
      totalTicketsPurchased = 0;

    try {
      totalPlayers = JSON.parse(object?.tickets_bought);
      Object.keys(totalPlayers).forEach(function (key) {
        totalTicketsPurchased += totalPlayers[key].amount;
      });
    } catch (error) {
      totalPlayers = {};
    }

    const decrement = useCallback(
      () =>
        setQuantity((oldCount) => {
          if (oldCount <= 1) {
            return oldCount;
          }
          return oldCount - 1;
        }),
      []
    );
    const increment = useCallback(
      () =>
        setQuantity((oldCount) => {
          if (ticket_cap > 0 || ticket_maxsupply > 0) {
            if (oldCount >= ticket_cap || (ticket_maxsupply > 0 && oldCount >= ticket_maxsupply - totalTicketsPurchased)) {
              return oldCount;
            }
            return oldCount + 1;
          }
          return oldCount + 1;
        }),
      [ticket_cap, ticket_maxsupply, totalTicketsPurchased]
    );

    return (
      <div className={styles.fullWidthNumber}>
        <button type="button" onClick={(e) => decrement(e)}>
          -
        </button>
        {ticket_cap > 0 ? (
          <input
            type="number"
            autoFocus={autoFocus}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
            name="item_amount"
            min="1"
            max={ticket_cap > ticket_maxsupply && ticket_maxsupply > 0 ? ticket_maxsupply : ticket_cap}
            defaultValue={quantity}
            required
          />
        ) : (
          <input
            type="number"
            autoFocus={autoFocus}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
            name="item_amount"
            min="1"
            defaultValue={quantity}
            required
          />
        )}
        <button type="button" onClick={(e) => increment(e)}>
          +
        </button>
      </div>
    );
  }
  return <Child object={object} />;
}
