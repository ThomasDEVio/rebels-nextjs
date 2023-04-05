export default function fetchAllNFTs(setNftLists, wallet, data) {
  const controller = new AbortController();
  const signal = controller.signal;
  let time_now = new Date();
  
  if(data?.length >= 0) {
    setLists(data);
  } else {
    try {
      
      if (process.env.NEXT_PUBLIC_BUILD_ENVIRONMENT === "development") console.log('this is the wallet', wallet);

      //fetching all NFTs from the DB
      fetch(`${process.env.NEXT_PUBLIC_WHOLEPATH_FETCH}/api/getNFTsFromDatabase?wallet=${wallet}`, { signal })
        .then((response) => response.json())
        .then((data) => {
          if (data?.nftsFromDB?.length > 0) {
            let nftsFromDB = data.nftsFromDB;
            setLists(nftsFromDB);
          }else{
            setNftLists([]);
          }
        });
    } catch (error) {
      console.log(error);
    }
    return () => controller.abort();
  }


  async function setLists(nftsFromDB) {
    setNftLists([]);
    for (let key of Object.keys(nftsFromDB)) {
      let element = nftsFromDB[key];
      
      let time_staked = new Date(element.date_staked);
      let Difference_In_Time = time_now.getTime() - time_staked.getTime();
      let Difference_In_Days = Math.ceil(parseFloat(Difference_In_Time / (1000 * 3600 * 24)));

      let name = element.name;
      let staked = element.staked;
      let token_id = element.token_id;
      let points_balance = element.points_balance;
      let days_staked = Difference_In_Days;
      let image_name = element.nft_metadata_number + ".webp";
      let collection = element.collection;
      let img = process.env.NEXT_PUBLIC_PREFIX + "/nft_images/" + element.collection + "/" + image_name;
      setNftLists((prevState) => [...prevState, { img, name, collection, token_id, staked, points_balance,days_staked}]);
    }
  }
}
