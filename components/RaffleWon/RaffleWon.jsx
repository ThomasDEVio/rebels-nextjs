import styles from "./raffleWon.module.css";

export default function RaffleWon(props) {
    const totalPlayers = props.totalPlayers;
    let winner_address = props.winner.toLowerCase();
    let winners_tickets_amount = totalPlayers?.[winner_address]?.amount;
    let winners_array = [];
  
    if (winner_address.length > 50) {
      //we have multiple winners
      try {
        winners_array = JSON.parse(winner_address);
        //sory winners by ticket amount
        winner_address = winners_array.sort((a, b) => {
          return totalPlayers?.[b]?.amount - totalPlayers?.[a]?.amount;
        });
      } catch (error) {
        console.log(error);
      }
    }
  
    let multipleWinners = typeof winner_address === "object" ? styles.multipleWinners : "";
    return (
      <div className={styles.raffleEnded + ` ${multipleWinners} ` + styles.fullWidth}>
        <div>
          <h4>Raffle Ended</h4>
          <div className={styles.raffleWinnerContainer}>
            {typeof winner_address == "string" ? (
              <>
                <h4>
                  {winner_address}
                </h4>
                <span>
                  Won raffle with {winners_tickets_amount} {winners_tickets_amount == 1 ? "ticket" : "tickets"}
                </span>
              </>
            ) : (
              <div className={styles.winnersTable}>
                <div className={styles.winnersTableHead}>
                  <div>
                    <span>Winner</span>
                    <span>Tickets</span>
                  </div>
                </div>
                <div className={styles.winnersTableBody}>
                  {winner_address.map((winner, index) => {
                    //make a table with all winners & their ticket amounts, sort by ticket amount
                    return (
                      <div key={index}>
                        <span>{winner}</span>
                        <span>{totalPlayers?.[winner]?.amount}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
  