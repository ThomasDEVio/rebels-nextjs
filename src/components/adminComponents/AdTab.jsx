import { useState } from "react";
/*eslint-disable @next/next/no-img-element */

function AdForm() {
  const [image, setImage] = useState(null);
  const [createObjectURL, setCreateObjectURL] = useState(null);

  const uploadToClient = (event) => {
    if (event.target.files && event.target.files[0]) {
      const i = event.target.files[0];

      setImage(i);
      setCreateObjectURL(URL.createObjectURL(i));
    }
  };

  const uploadToServer = async (event) => {
    event.preventDefault();
    const adData = {
      title: event.target.title.value,
      description: event.target.description.value,
      discord: event.target.discord.value,
      twitter: event.target.twitter.value,
    };
    if (image === null) {
      alert("Please select an image");
      return;
    }
    const body = new FormData();
    body.append("file", image);
    body.append("adData", JSON.stringify(adData));
    const response = await fetch(process.env.NEXT_PUBLIC_PREFIX + "/api/createAd", {
      method: "POST",
      body,
    });
    const responseDecoded = await response.json();
    if (responseDecoded?.status === "success") {
      alert("Ad uploaded successfully");
      //reload page
      window.location.reload();
    } else {
      if (responseDecoded?.error?.includes("Unique constraint failed")) {
        alert("Title already exists");
      } else {
        alert("Error uploading ad");
      }
    }
  };

  return (
    <form onSubmit={uploadToServer}>
      <label htmlFor="title">Unique Title</label>&nbsp;
      <input type="text" required id="title" name="title" placeholder="Title" />
      <br />
      <br />
      <label htmlFor="description">Description</label>&nbsp;
      <br />
      <textarea type="text" style={{ width: "400px", height: "300px" }} id="description" name="description" placeholder="Description"></textarea>
      <br />
      <br />
  
      <label htmlFor="discord">Discord</label>&nbsp;
      <input type="text" required id="discord" name="discord" placeholder="discord link" />
      <br />
      <br />
      <label htmlFor="twitter">Twitter</label>&nbsp;
      <input type="text" required id="twitter" name="twitter" placeholder="twitter link" />
      <br />
      <div>
        <div style={{ maxWidth: "300px", textAlign: "center", margin: "auto" }}>
          <img alt="" src={createObjectURL} style={{ maxWidth: "100%" }} />
        </div>
        <h4>Select Image</h4>
        <p>Please upload only 1 webp image and try to keep filesize as low as possible, less than 100KB, thanks.</p>
        <p>For multiple images contact Thomas.</p>
        <input type="file" name="myImage" onChange={uploadToClient} />
      </div>
      <br />
      <button className="defaultButton" type="submit">
        Upload ad
      </button>
    </form>
  );
}

function RemoveAd() {
  async function removeAd(title) {
    fetch(process.env.NEXT_PUBLIC_PREFIX + "/api/helpers/deleteAd", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    })
      .then((res) => res.json())
      .then((data) => {
        //if the ad is deleted, alert the user
        alert(data.message);
      });
  }

  function openPromt() {
    //open a javascript prompt and get the title from the user
    const title = prompt("Please enter the title of the ad you want to delete");
    // make sure we replace ad - part and make everything lowercase before finding in database
    removeAd(title);
    //send title to backend
  }

  return (
    <div>
      <p>Press button below & copy the exact title from the marketplace and paste into prompt.</p>
      <button className="defaultButton" onClick={openPromt}>
        Delete Ad
      </button>
    </div>
  );
}

export function AdsTab() {
  return (
    <>
      <div style={{ textAlign: "center" }}>
        <h1>Add ads</h1>
        <AdForm />
      </div>
      <div style={{ textAlign: "center" }}>
        <h1>Remove ads</h1>
        <RemoveAd />
      </div>
    </>
  );
}
