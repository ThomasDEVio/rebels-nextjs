import prisma from "../../../components/prisma";

export default async function handler(req, res) {
  //get the title from the post request
  //afterwards make sure we sanitize the title
  //sanitizing means we make everything lowercase
  //we remove "RAFFLE - " if found
  //search in database for the title, non case sensitive
  //if found, delete the ad
  //if not found, return error
  if (req.method === "POST") {
    try {
      const title = req.body.title;
      const sanitizedTitle = title.toLowerCase().replace("ad - ", "");
      const ad = await prisma.ads.findFirst({
        where: {
          title: {
            contains: sanitizedTitle,
          },
        },
      });
      if (ad) {
        const deletedAd = await prisma.ads.delete({
          where: {
            id: ad.id,
          },
        });
        if (deletedAd) {
          res.status(200).json({ message: "Ad deleted" });
        } else {
          res.status(200).json({ message: "Ad not deleted" });
        }
      }else{
        console.log(ad)
        res.status(200).json({ message: "Ad not found" });
      }
    } catch (error) {
      console.log(error);
      res.status(406).json({ message: "Ad error" });
    }
  }
}
