import prisma from "../components/prisma.js";

 async function changePointsPerPeriod() {
    //for each nft
    //change points_per_period to 1
    const nfts = await prisma.nfts.findMany()
    for (const nft of nfts) {
        await prisma.nfts.update({
            where: {
                id: nft.id
            },
            data: {
                points_per_period: 1
            }
        })
    }
}
changePointsPerPeriod()