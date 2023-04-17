import prisma from "@/components/prisma";

export default async function handle(req,res){

    let data = await prisma.nfts.findMany();

    let allUniqueWallets = [];

    //push all unique wallets into an array
    data.forEach((nft)=>{
        if(!allUniqueWallets.includes(nft.wallet)){
            allUniqueWallets.push(nft.wallet)
        }
    })

    //find out how many nfts each wallet has
    let allWallets = [];
    allUniqueWallets.forEach((wallet)=>{
        let walletObject = {
            wallet: wallet,
            nfts: 0
        }
        data.forEach((nft)=>{
            if(nft.wallet === wallet){
                walletObject.nfts += 1
            }
        })
        allWallets.push(walletObject)
    })

    //for each wallet found in allWallets, add the number of nfts to the total
    let totalNfts = 0;
    allWallets.forEach((wallet)=>{
        totalNfts += wallet.nfts
    })

    return res.status(200).json({totalNfts,message: "Snapshot of all holders and number of wallets, empty wallet means burned.", allWallets})
}