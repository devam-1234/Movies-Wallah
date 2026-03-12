const catalog = {
  "Trending Now": [
    { title: "Night Run", image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1200&q=80" },
    { title: "Silent Harbor", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80" },
    { title: "Crimson Code", image: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?auto=format&fit=crop&w=1200&q=80" },
    { title: "Wild Frontiers", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=80" }
  ],
  "Action Thrillers": [
    { title: "Rogue Signal", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80" },
    { title: "Onyx Protocol", image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=1200&q=80" },
    { title: "Break Point", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=1200&q=80" },
    { title: "No Return", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80" }
  ],
  "Family Picks": [
    { title: "Paws & Adventures", image: "https://images.unsplash.com/photo-1460881680858-30d872d5b530?auto=format&fit=crop&w=1200&q=80" },
    { title: "Summer Camp", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=80" },
    { title: "City of Balloons", image: "https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=1200&q=80" },
    { title: "Mystery Treehouse", image: "https://images.unsplash.com/photo-1499364615650-ec38552f4f34?auto=format&fit=crop&w=1200&q=80" }
  ],
  "Science Fiction": [
    { title: "Orbital Dawn", image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=1200&q=80" },
    { title: "Echoes of Titan", image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80" },
    { title: "Solar Divide", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80" },
    { title: "Beyond Zenith", image: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?auto=format&fit=crop&w=1200&q=80" }
  ]
};

const heroMovie = catalog["Science Fiction"][0];
const hero = document.getElementById("hero");
hero.style.backgroundImage = `url('${heroMovie.image}')`;

document.querySelectorAll(".movie-row").forEach((row) => {
  const movies = catalog[row.dataset.category] || [];

  movies.forEach((movie) => {
    const card = document.createElement("article");
    card.className = "movie-card";

    card.innerHTML = `
      <img src="${movie.image}" alt="${movie.title} thumbnail" loading="lazy">
      <button class="card-play" type="button" aria-label="Play ${movie.title}">▶</button>
      <p class="movie-title">${movie.title}</p>
    `;

    card.querySelector(".card-play").addEventListener("click", () => showToast(`Playing ${movie.title}`));
    row.appendChild(card);
  });
});

const heroPlayButton = document.getElementById("heroPlayButton");
heroPlayButton.addEventListener("click", () => showToast("Playing The Last Horizon"));

let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}
