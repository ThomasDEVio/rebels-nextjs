export default function fetchAllMarketplace(setNftLists) {
  const controller = new AbortController();
  const signal = controller.signal;

  try {
    //fetching all NFTs from the DB
    fetch(`${process.env.NEXT_PUBLIC_WHOLEPATH_FETCH}/api/getMarketplace`, { method: "POST", signal })
      .then((response) => response.json())
      .then((data) => {
        if (data?.length > 0) {
          setNftLists(data);
        }
      });
  } catch (error) {
    console.log(error);
  }
  return () => controller.abort();
}
