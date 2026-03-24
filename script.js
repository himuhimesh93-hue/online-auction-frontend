const API_BASE_URL = "https://online-auction-backend-2.onrender.com";

// Load auctions
async function loadAuctions() {
  const res = await fetch(`${API_BASE_URL}/auctions`);
  const data = await res.json();

  const container = document.getElementById("auction-list");
  container.innerHTML = "";

  data.forEach(item => {
    container.innerHTML += `
      <div>
        <h3>${item.name}</h3>
        <p>Price: ₹${item.price}</p>
      </div>
    `;
  });
}