export default function unstakeNFTs(nft, wallet) {
  try {
    //fetch via post
    return fetch(`${process.env.NEXT_PUBLIC_WHOLEPATH_FETCH}/api/unstakeNFTs`, {
      method: "POST",
      body: JSON.stringify({ nft, wallet }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        return data;
      });
  } catch (error) { 
    console.log(error);
  }
}
