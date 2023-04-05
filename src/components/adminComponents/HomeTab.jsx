async function handleSubmitAdd(event) {
  event.preventDefault();
  let wallet = event.target.wallet.value;
  let pointsToAdd = event.target.pointsToAdd.value;

  try {
    let dataToSend = {
      wallet,
      pointsToAdd,
    };
    const endpoint = process.env.NEXT_PUBLIC_PREFIX + "/api/helpers/modifyPointsSecr";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dataToSend),
    };
    const response = await fetch(endpoint, options);
    const result = await response.json();
    if (result.response == "failed" || result.response == "error") {
      console.log(result.response);
      alert("Failed to modify, maybe wrong wallet address or no NFTs owned by this wallet");
    } else {
      alert("Success! Refresh page to see changes.");
      event.target.wallet.value = "";
      event.target.pointsToAdd.value = "";
    }
  } catch (error) {
    alert("Error updating points");
    console.log(error);
  }
}
function AddPoints() {
  return (
    <form onSubmit={handleSubmitAdd} style={{ textAlign: "center" }}>
      <label style={{ margin: "10px", display: "inline-block" }}>Add RBL normal points </label>
      <br />
      <input type="text" placeholder="Enter wallet" name="wallet" minLength={44} maxLength={44} required />
      <input type="number" placeholder="Normal Points to add" name="pointsToAdd" min="0" step="1" required />
      <br />
      <br />
      <button className="defaultButton" type="submit" style={{ background: "#c0c0c0", color: "#fff", fontWeight: "bold", padding: "10px" }}>
        Add normal points
      </button>
    </form>
  );
}

export default function HomeTab() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Home</h1>
      <h2>Add points</h2>
      <br />
      <br />
      <AddPoints />
    </div>
  );
}
