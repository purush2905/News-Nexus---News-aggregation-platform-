const apiKey = "YOUR_NEWSAPI_KEY"; // NewsAPI key
const apiUrl = "https://newsapi.org/v2";

// DOM Elements
const main = document.querySelector("main");
const spinner = document.querySelector(".spinner-container");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

// ====== Utility Functions ======
function showSpinner() {
  spinner.style.display = "flex";
}
function hideSpinner() {
  spinner.style.display = "none";
}
function renderArticles(articles) {
  main.innerHTML = "";
  if (!articles || articles.length === 0) {
    main.innerHTML = `<p>No articles found.</p>`;
    return;
  }
  articles.forEach(article => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <a href="${article.url}" target="_blank">
        <img src="${article.urlToImage || 'https://via.placeholder.com/400x210'}" alt="News Image">
        <h4>${article.title || "No title"}</h4>
        <div class="publishbyDate">
          <p>${article.source.name || "Unknown"}</p>
          <span>|</span>
          <p>${new Date(article.publishedAt).toLocaleDateString()}</p>
        </div>
        <p class="desc">${article.description || ""}</p>
      </a>
    `;
    main.appendChild(card);
  });
}

// ====== API Calls ======
async function fetchNews(endpoint) {
  try {
    showSpinner();
    const res = await fetch(`${apiUrl}${endpoint}&apiKey=${apiKey}`);
    const data = await res.json();
    hideSpinner();
    if (data.status === "ok") {
      renderArticles(data.articles);
    } else {
      main.innerHTML = `<p>Error: ${data.message}</p>`;
    }
  } catch (err) {
    hideSpinner();
    main.innerHTML = `<p>Something went wrong. Please try again later.</p>`;
    console.error(err);
  }
}

// ====== Event Handlers ======
function displayEverything() {
  fetchNews(`/top-headlines?country=us`);
}
function displayTopHeadlines() {
  fetchNews(`/top-headlines?country=us`);
}
function displayCategory(category) {
  fetchNews(`/top-headlines?country=us&category=${category}`);
}
searchForm.addEventListener("submit", e => {
  e.preventDefault();
  const query = searchInput.value.trim();
  if (query) {
    fetchNews(`/everything?q=${encodeURIComponent(query)}`);
  }
});

// ====== Category Buttons ======
document.getElementById("businessItem").addEventListener("click", () => displayCategory("business"));
document.getElementById("entertainmentItem").addEventListener("click", () => displayCategory("entertainment"));
document.getElementById("generalItem").addEventListener("click", () => displayCategory("general"));
document.getElementById("healthItem").addEventListener("click", () => displayCategory("health"));
document.getElementById("scienceItem").addEventListener("click", () => displayCategory("science"));
document.getElementById("sportsItem").addEventListener("click", () => displayCategory("sports"));
document.getElementById("technologyItem").addEventListener("click", () => displayCategory("technology"));

// ====== Init ======
displayEverything();
