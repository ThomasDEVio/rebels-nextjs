import formidable from "formidable";
import fs from "fs";
import prisma from "../../components/prisma";
const { join } = require("path");

export const config = {
  api: {
    bodyParser: false,
  },
};

const post = async (req, res) => {
  try {
    const form = new formidable.IncomingForm();
    form.parse(req, async function (err, fields, files) {
      const parsedFields = JSON.parse(fields.adData);
      const isRaffleCreated = await createRaffleFromFields(parsedFields);
      if (isRaffleCreated === true) {
        await saveFile(files.file, parsedFields.title);
        return res.status(201).json({ status: "success" });

      } else {
        return res.status(406).json({ status: "error", error: isRaffleCreated });
      }
    });

  } catch (error) {
    return res.status(406).json({ status: "error", error: error });
  }
};

const saveFile = async (file, title) => {
  const sanitizedTitle = sanitizeTitle(title);
  //create folder for ad
  const folderPath = join(process.env.featured_live_folder, sanitizedTitle.toLowerCase());
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
  }
  let fileName = "1.webp";
  let filePath = join(process.env.featured_live_folder, sanitizedTitle, fileName);
  try {
    const data = fs.readFileSync(file.filepath);
    fs.writeFileSync(filePath, data);
  } catch (error) {
    console.log("error on file");
    console.log(error);
  }
  return true;
};

export default function file(req, res) {
  req.method === "POST"
    ? post(req, res)
    : req.method === "PUT"
    ? console.log("PUT")
    : req.method === "DELETE"
    ? console.log("DELETE")
    : req.method === "GET"
    ? console.log("GET")
    : res.status(404).send("");
}

async function createRaffleFromFields(parsedFields) {
  const extra_ad_details = {
    "socials": {
        "discord": parsedFields.discord || "",
        "twitter": parsedFields.twitter || "",
    }
}

  try {
    const sanitizedTitle = sanitizeTitle(parsedFields.title);
    const ad = await prisma.ads.create({
      data: {
        type: "ads",
        title: parsedFields.title,
        description: parsedFields.description,
        image: `/${sanitizedTitle}/1.webp`,
        currency: "rbl",
        extra_ad_details: JSON.stringify(extra_ad_details)
      },
    });
    if (ad) {
      console.log("ad created");
      return true;
    } else {
      console.log("ad not created");
      return false;
    }
  } catch (error) {
    console.log("ad creation error");
    if(error.message.includes("Unique constraint failed")){
      return error.message;
    }
    console.log(error)
    return error.message;
  }
}

function sanitizeTitle(title) {
  //return title after removing all special characters and numbers
  //make sure to remove all spaces and replace them with "_"
  // make sure it doesnt start with a number or underscore

  return title.replace(/[^a-zA-Z ]/g, "").replace(/\s/g, "_").toLowerCase();
}
