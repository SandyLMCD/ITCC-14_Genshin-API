const API_ROOT = "https://gsi.fly.dev/";

// Get DOM elements
const searchButton = document.querySelector("#searchBtn");
const searchInput = document.querySelector("#searchInput");
const contentDiv = document.querySelector("#results");

// Fetch character info from GSHIMPACT API
async function getCharacterInfo(name) {
  if (!name) return "⚠️ Please enter a character name.";

  try {
    const response = await fetch(
      `https://gsi.fly.dev/characters/search?name=${encodeURIComponent(name)}`
    );
    if (!response.ok) throw new Error("API request failed");

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      return `
        <div class="results-container">
          <div class="no-results">
            <div class="error-icon">❌</div>
            <h3 class="error-title">No Results Found</h3>
            <p class="error-message">No character found for "<strong>${name}</strong>"</p>
          </div>
        </div>
      `;
    }

    // Take the first matching character
    const character = data.results[0];
    return `
      <div class="results-container">
        <div class="character-card">
          <div class="character-header">
            <h2 class="character-name">${character.name}</h2>
            <span class="character-rarity">${character.rarity.replace(
              "_",
              " "
            )}</span>
          </div>
          <div class="character-details">
            <div class="detail-item">
              <span class="detail-label">Vision:</span>
              <span class="detail-value">${character.vision}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Weapon:</span>
              <span class="detail-value">${character.weapon}</span>
            </div>
          </div>
          <div class="character-actions">
            <a href="${character.wiki_url}" target="_blank" class="wiki-link">
              <span class="link-icon">🔗</span>
              <span class="link-text">View Wiki</span>
            </a>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    console.error(error);
    return `
      <div class="results-container">
        <div class="error-container">
          <div class="error-icon">⚠️</div>
          <h3 class="error-title">Error</h3>
          <p class="error-message">An error occurred while fetching data. Please try again.</p>
        </div>
      </div>
    `;
  }
}

// Handle search
async function handleSearch() {
  const name = searchInput.value.trim();
  contentDiv.innerHTML = `
    <div class="results-container">
      <div class="loading-container">
        <div class="loading-spinner"></div>
        <p class="loading-text">Searching...</p>
      </div>
    </div>
  `;
  const result = await getCharacterInfo(name);
  contentDiv.innerHTML = result;
}

// Add event listener to search button
searchButton.addEventListener("click", handleSearch);

// Optional: Allow Enter key to trigger search
searchInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    handleSearch();
  }
});
