// Sample data for auctions
const auctions = [
    { id: 1, name: 'Antique Vase', description: 'A beautiful antique vase from the 19th century.', currentBid: 50, image: 'placeholder.jpg' },
    { id: 2, name: 'Vintage Watch', description: 'A classic vintage watch in excellent condition.', currentBid: 100, image: 'placeholder.jpg' },
    { id: 3, name: 'Rare Book', description: 'A first edition of a famous novel.', currentBid: 75, image: 'placeholder.jpg' },
    // Add more auctions as needed
];

// Function to load auctions on auctions.html
function loadAuctions() {
    const auctionGrid = document.getElementById('auctionGrid');
    if (auctionGrid) {
        auctions.forEach(auction => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'auction-item';
            itemDiv.innerHTML = `
                <img src="${auction.image}" alt="${auction.name}">
                <h4>${auction.name}</h4>
                <p>Current Bid: $${auction.currentBid}</p>
                <a href="item.html?id=${auction.id}" class="btn">View Details</a>
            `;
            auctionGrid.appendChild(itemDiv);
        });
    }
}

// Function to load item details on item.html
function loadItemDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));
    const auction = auctions.find(a => a.id === id);
    const itemContainer = document.getElementById('itemContainer');
    if (itemContainer && auction) {
        itemContainer.innerHTML = `
            <img src="${auction.image}" alt="${auction.name}" style="max-width: 300px;">
            <h3>${auction.name}</h3>
            <p>${auction.description}</p>
            <p>Current Bid: $${auction.currentBid}</p>
        `;
    }
}

// Handle login form
function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    // Simple validation (in real app, send to server)
    if (username && password) {
        alert('Login successful!');
        // Redirect or update UI
    } else {
        alert('Please fill in all fields.');
    }
}

// Handle register form
function handleRegister(event) {
    event.preventDefault();
    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
    }
    if (username && email && password) {
        alert('Registration successful!');
        // Redirect to login
        window.location.href = 'login.html';
    } else {
        alert('Please fill in all fields.');
    }
}

// Handle bid form
function handleBid(event) {
    event.preventDefault();
    const bidAmount = parseFloat(document.getElementById('bidAmount').value);
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));
    const auction = auctions.find(a => a.id === id);
    if (auction && bidAmount > auction.currentBid) {
        auction.currentBid = bidAmount;
        alert('Bid placed successfully!');
        loadItemDetails(); // Refresh details
    } else {
        alert('Bid must be higher than current bid.');
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    loadAuctions();
    loadItemDetails();
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    const bidForm = document.getElementById('bidForm');
    if (bidForm) {
        bidForm.addEventListener('submit', handleBid);
    }
});