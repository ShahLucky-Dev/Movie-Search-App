let inp = document.getElementById("inp");
let btn = document.getElementById("btn");
let result = document.getElementById("result");

async function searchMovie() {
  const movieName = inp.value.trim();

  if (movieName === "") {
    alert("Enter valid movie name");
    return;
  }

  result.innerHTML = `<p class="status-msg">Loading...</p>`;

  try {
    let response = await fetch(
      `https://www.omdbapi.com/?apikey=fac55369&t=${encodeURIComponent(movieName)}`,
    );
    let data = await response.json();

    if (data.Response === "False") {
      result.innerHTML = `<p class="status-msg">Movie not found 😢</p>`;
      return;
    }

    const poster =
      data.Poster !== "N/A"
        ? data.Poster
        : "https://via.placeholder.com/220x330?text=No+Poster";

    result.innerHTML = `
      <div class="movie-card">
        <img id="poster" src="${poster}" alt="${data.Title} Poster" />
        <div class="detail">
          <h2>${data.Title}</h2>
          <div class="meta">
            <span class="badge">${data.Year}</span>
            <span class="badge">${data.Genre}</span>
            <span class="badge rating">⭐ ${data.imdbRating}</span>
          </div>
          <p class="plot">${data.Plot}</p>
        </div>
      </div>
    `;
  } catch (error) {
    result.innerHTML = `<p class="status-msg">Something went wrong. Please try again.</p>`;
  }
}

btn.addEventListener("click", searchMovie);
inp.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchMovie();
  }
});
