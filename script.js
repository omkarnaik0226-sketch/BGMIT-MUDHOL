// ===== Listing data =====
const LISTINGS = [
  {
    id: 1, title: "Misty Ridge Coffee Estate", region: "Coorg, Karnataka", category: "hills",
    price: 4200, rating: 4.9, guests: 4,
    desc: "A planter's bungalow inside a working coffee estate, wrapped in fog most mornings. Walk the plantation trails before breakfast is even laid out.",
    amenities: ["Estate walks", "Home-cooked meals", "Fireplace", "Free parking"],
    photos: [
      "https://images.unsplash.com/photo-1518733057094-95b53143d2a7?w=800&q=80",
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80",
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&q=80"
    ]
  },
  {
    id: 2, title: "The Old Portuguese House", region: "Fontainhas, Goa", category: "coast",
    price: 5600, rating: 4.8, guests: 3,
    desc: "A restored 200-year-old townhouse in Goa's Latin quarter — cobalt shutters, terracotta floors, five minutes from the river promenade.",
    amenities: ["Rooftop terrace", "Bicycles included", "AC", "Walk to cafes"],
    photos: [
      "https://images.unsplash.com/photo-1512958789358-4dc0ba53d0f4?w=800&q=80",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80",
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80"
    ]
  },
  {
    id: 3, title: "Haveli on the Ghats", region: "Udaipur, Rajasthan", category: "heritage",
    price: 6800, rating: 5.0, guests: 5,
    desc: "A family haveli overlooking Lake Pisola, with hand-painted ceilings and a rooftop where dinner is served under strings of marigold.",
    amenities: ["Lake view", "Rooftop dining", "Courtyard", "Turndown service"],
    photos: [
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80",
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
      "https://images.unsplash.com/photo-1524230507669-5ff97982bb5e?w=800&q=80"
    ]
  },
  {
    id: 4, title: "Spiti Stone Homestay", region: "Kaza, Himachal Pradesh", category: "desert",
    price: 2400, rating: 4.7, guests: 6,
    desc: "A traditional mud-and-stone house at 3,650m, kept warm by a bukhari stove. Nights here are colder, quieter, and unusually starlit.",
    amenities: ["Stargazing deck", "Bukhari heating", "Home meals", "Trek guide on call"],
    photos: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
      "https://images.unsplash.com/photo-1533130061792-64b345e4a833?w=800&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80"
    ]
  },
  {
    id: 5, title: "Backwater Houseboat", region: "Alleppey, Kerala", category: "riverside",
    price: 5200, rating: 4.8, guests: 4,
    desc: "A two-bedroom kettuvallam drifting slowly through the backwaters, with a cook on board and paddy fields on either bank.",
    amenities: ["Onboard cook", "Sundeck", "Fishing gear", "Sunset cruise"],
    photos: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80",
      "https://images.unsplash.com/photo-1580500550469-9748664ba4b7?w=800&q=80"
    ]
  },
  {
    id: 6, title: "Riverside Ashram Cottage", region: "Rishikesh, Uttarakhand", category: "riverside",
    price: 1800, rating: 4.6, guests: 2,
    desc: "A simple stone cottage steps from the Ganga, run by a family who leads sunrise yoga on the riverbank if you're up early enough.",
    amenities: ["Riverbank yoga", "Vegetarian meals", "Hammock", "Bonfire evenings"],
    photos: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
      "https://images.unsplash.com/photo-1601921804005-05a5c1c1c2b9?w=800&q=80"
    ]
  },
  {
    id: 7, title: "Gokarna Cliffside Hut", region: "Gokarna, Karnataka", category: "coast",
    price: 1500, rating: 4.5, guests: 2,
    desc: "A palm-thatch hut on the cliff path between Om Beach and Half Moon — fall asleep to the sea, wake up for the same view.",
    amenities: ["Beach access", "Hammock", "Shared kitchen", "Sunset point nearby"],
    photos: [
      "https://images.unsplash.com/photo-1590523278191-995cbcda646b?w=800&q=80",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80"
    ]
  },
  {
    id: 8, title: "Tea Planter's Cottage", region: "Munnar, Kerala", category: "hills",
    price: 3600, rating: 4.9, guests: 4,
    desc: "A colonial-era cottage set inside rolling tea gardens, with a wood-fired bath and mist that rolls in most evenings by five.",
    amenities: ["Tea garden walks", "Wood-fired bath", "Fireplace", "Factory visit"],
    photos: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800&q=80",
      "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=800&q=80"
    ]
  },
  {
    id: 9, title: "Desert Dune Camp", region: "Jaisalmer, Rajasthan", category: "desert",
    price: 3200, rating: 4.7, guests: 4,
    desc: "A private tent among the Sam dunes, with a folk music circle most nights and camel rides at first light.",
    amenities: ["Camel safari", "Folk music evenings", "Attached bath", "Desert bonfire"],
    photos: [
      "https://images.unsplash.com/photo-1509833606671-08a08bcd1c68?w=800&q=80",
      "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800&q=80",
      "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800&q=80"
    ]
  },
  {
    id: 10, title: "Chettinad Ancestral Home", region: "Karaikudi, Tamil Nadu", category: "heritage",
    price: 4800, rating: 4.8, guests: 6,
    desc: "A grand Chettinad mansion with Athangudi tile floors and teak pillars, kept by descendants who still cook the family recipes.",
    amenities: ["Heritage tour", "Traditional meals", "Courtyard", "Antique interiors"],
    photos: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80"
    ]
  },
  {
    id: 11, title: "Pondicherry French Villa", region: "White Town, Pondicherry", category: "coast",
    price: 5000, rating: 4.9, guests: 3,
    desc: "A mustard-yellow villa in the French Quarter, bicycle included, two streets from the promenade and its morning fishermen.",
    amenities: ["Bicycles included", "Courtyard garden", "AC", "Walk to promenade"],
    photos: [
      "https://images.unsplash.com/photo-1580977276076-ae4b8c219b8e?w=800&q=80",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80",
      "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?w=800&q=80"
    ]
  },
  {
    id: 12, title: "Darjeeling Tea View Room", region: "Darjeeling, West Bengal", category: "hills",
    price: 2800, rating: 4.6, guests: 2,
    desc: "A wood-panelled room above a working tea garden, with Kanchenjunga on clear mornings and a pot of first-flush always brewing.",
    amenities: ["Mountain view", "Tea tasting", "Fireplace", "Garden walks"],
    photos: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
      "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800&q=80",
      "https://images.unsplash.com/photo-1518991669955-9c7e78ec80ca?w=800&q=80"
    ]
  }
];

// ===== State =====
let activeFilter = "all";
let activeSearch = "";
let currentGalleryIndex = 0;
let currentListing = null;

// ===== Elements =====
const grid = document.getElementById("listingGrid");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const filterScroll = document.getElementById("filterScroll");
const searchForm = document.getElementById("searchForm");
const destinationInput = document.getElementById("destination");

// ===== Render listings =====
function renderListings(){
  const filtered = LISTINGS.filter(l => {
    const matchesFilter = activeFilter === "all" || l.category === activeFilter;
    const q = activeSearch.trim().toLowerCase();
    const matchesSearch = !q || l.title.toLowerCase().includes(q) || l.region.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  grid.innerHTML = "";
  emptyState.hidden = filtered.length !== 0;
  resultCount.textContent = `${filtered.length} stay${filtered.length === 1 ? "" : "s"}`;

  filtered.forEach(listing => {
    const card = document.createElement("article");
    card.className = "card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${listing.title}`);
    card.innerHTML = `
      <div class="card-photo-wrap">
        <div class="tape" aria-hidden="true"></div>
        <img src="${listing.photos[0]}" alt="${listing.title}" loading="lazy">
        <div class="stamp"><span>${listing.rating.toFixed(1)}</span></div>
      </div>
      <div class="card-body">
        <p class="card-region">${listing.region}</p>
        <h3 class="card-title">${listing.title}</h3>
        <p class="card-meta">Up to ${listing.guests} guests</p>
        <div class="card-footer">
          <span class="card-price">&#8377;${listing.price.toLocaleString("en-IN")}<small> / night</small></span>
        </div>
      </div>
    `;
    card.addEventListener("click", () => openModal(listing));
    card.addEventListener("keydown", e => { if(e.key === "Enter") openModal(listing); });
    grid.appendChild(card);
  });
}

// ===== Filters =====
filterScroll.addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if(!btn) return;
  filterScroll.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.filter;
  renderListings();
});

// ===== Search =====
searchForm.addEventListener("submit", e => {
  e.preventDefault();
  activeSearch = destinationInput.value;
  renderListings();
  document.getElementById("browse").scrollIntoView({ behavior: "smooth" });
});

// ===== Modal =====
const overlay = document.getElementById("modalOverlay");
const modalImg = document.getElementById("modalImg");
const modalRegion = document.getElementById("modalRegion");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalAmenities = document.getElementById("modalAmenities");
const modalPrice = document.getElementById("modalPrice");
const modalRating = document.getElementById("modalRating");
const galDots = document.getElementById("galDots");

function openModal(listing){
  currentListing = listing;
  currentGalleryIndex = 0;
  modalRegion.textContent = listing.region;
  modalTitle.textContent = listing.title;
  modalDesc.textContent = listing.desc;
  modalPrice.innerHTML = `&#8377;${listing.price.toLocaleString("en-IN")}`;
  modalRating.textContent = listing.rating.toFixed(1);
  modalAmenities.innerHTML = listing.amenities.map(a => `<li>${a}</li>`).join("");
  renderGallery();
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(){
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

function renderGallery(){
  if(!currentListing) return;
  modalImg.src = currentListing.photos[currentGalleryIndex];
  modalImg.alt = currentListing.title;
  galDots.innerHTML = currentListing.photos.map((_, i) =>
    `<span class="${i === currentGalleryIndex ? "active" : ""}"></span>`
  ).join("");
}

document.getElementById("modalClose").addEventListener("click", closeModal);
overlay.addEventListener("click", e => { if(e.target === overlay) closeModal(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeModal(); });

document.getElementById("galPrev").addEventListener("click", () => {
  if(!currentListing) return;
  currentGalleryIndex = (currentGalleryIndex - 1 + currentListing.photos.length) % currentListing.photos.length;
  renderGallery();
});
document.getElementById("galNext").addEventListener("click", () => {
  if(!currentListing) return;
  currentGalleryIndex = (currentGalleryIndex + 1) % currentListing.photos.length;
  renderGallery();
});

// ===== Init =====
renderListings();
