import { playlistArr } from "./playlist.js";

const playListHtml = playlistArr
  .map(
    (song) => `
  <section class="card">
    <div class="card-start">
      <img src="./Images/${song.albumArt}" alt="${song.title} album art">
    </div>
    <div class="card-mid">
      <h4 class="card-title">${song.title}</h4>
      <p class="card-artist">${song.artist}</p>
    </div>
    <div class="card-end">
      <p class="card-menu">...</p>
    </div>
  </section>
`,
  )
  .join("");

document.getElementById("container").innerHTML = playListHtml;
