export default function fetchStakingData(setStakedData, wallet) {
  const controller = new AbortController();
  const signal = controller.signal;

  try {
    //fetching all data for users from db
    //get total NFTs staked from database
    //get number of NFTs staked owned by wallet
    //get daily earnings for wallet
    //get total earnings for wallet, total of all points held by their NFTs
    fetch(`${process.env.NEXT_PUBLIC_WHOLEPATH_FETCH}/api/getStakedData?wallet=${wallet}`, { signal })
      .then((response) => response.json())
      .then((data) => {
        setStakedData([]);
        if (data) {
          setStakedData(data);
        }
      });
  } catch (error) {
    console.log(error);
  }
  return () => controller.abort();
}
