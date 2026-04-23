const movies = {
  action: ["Avengers", "Batman"],
  comedy: ["Mr Bean", "Dhamaal"]
};

function showMovies(type) {
  const list = document.getElementById("movies");
  list.innerHTML = "";

  movies[type].forEach(movie => {
    const li = document.createElement("li");
    li.textContent = movie;
    list.appendChild(li);
  });
}