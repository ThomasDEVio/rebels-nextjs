export default function fetchAllNFTs(setNftLists,wallet){
    const controller = new AbortController();
    const signal = controller.signal;
  
    try {
      //fetching all NFTs from the DB
      fetch(`${process.env.NEXT_PUBLIC_WHOLEPATH_FETCH}/api/getNFTsFromDatabase?wallet=${wallet}`, { signal })
        .then((response) => response.json())
        .then((data) => {
          setNftLists([]);
          if (data?.nftsFromDB?.length > 0) {
            let nftsFromDB = data.nftsFromDB;
            for (let key of Object.keys(nftsFromDB)) {
              let element = nftsFromDB[key];
              let name = element.name;
              let staked = element.staked;
              let token_id = element.token_id;
              let image_name = token_id + ".webp";
              let collection = element.collection;
              let img = process.env.NEXT_PUBLIC_PREFIX + "/nft_images/" + element.collection + "/" + image_name;
              setNftLists((prevState) => [...prevState, { img, name, collection, token_id, staked }]);
            }
          }
        });
    } catch (error) {
      console.log(error);
    }
    return () => controller.abort();
  }