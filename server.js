const http = require("http");

const movies = [
  { id: 1, title: "The Dark Knight", releaseYear: 2008, genre: "Action", rating: 9.0, posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { id: 2, title: "Gladiator", releaseYear: 2000, genre: "Action", rating: 8.5, posterUrl: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg" },
  { id: 3, title: "Avengers: Endgame", releaseYear: 2019, genre: "Action", rating: 8.4, posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
  { id: 4, title: "John Wick", releaseYear: 2014, genre: "Action", rating: 7.4, posterUrl: "https://image.tmdb.org/t/p/w500/wXqWR7dHncNPVeSLVnmiTq05SM.jpg" },
  { id: 5, title: "Top Gun: Maverick", releaseYear: 2022, genre: "Action", rating: 8.3, posterUrl: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg" },
  { id: 6, title: "Mad Max: Fury Road", releaseYear: 2015, genre: "Action", rating: 8.1, posterUrl: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg" },
  { id: 7, title: "The Shawshank Redemption", releaseYear: 1994, genre: "Drama", rating: 9.3, posterUrl: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg" },
  { id: 8, title: "Forrest Gump", releaseYear: 1994, genre: "Drama", rating: 8.8, posterUrl: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg" },
  { id: 9, title: "Schindler's List", releaseYear: 1993, genre: "Drama", rating: 8.9, posterUrl: "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg" },
  { id: 10, title: "Joker", releaseYear: 2019, genre: "Drama", rating: 8.4, posterUrl: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
  { id: 11, title: "1917", releaseYear: 2019, genre: "Drama", rating: 8.3, posterUrl: "https://image.tmdb.org/t/p/w500/iZf0KyrE25z1sage4SYFLCCrMi9.jpg" },
  { id: 12, title: "The Godfather", releaseYear: 1972, genre: "Crime", rating: 9.2, posterUrl: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLeMMovrE8fk.jpg" },
  { id: 13, title: "Pulp Fiction", releaseYear: 1994, genre: "Crime", rating: 8.9, posterUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg" },
  { id: 14, title: "Goodfellas", releaseYear: 1990, genre: "Crime", rating: 8.7, posterUrl: "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg" },
  { id: 15, title: "The Departed", releaseYear: 2006, genre: "Crime", rating: 8.5, posterUrl: "https://image.tmdb.org/t/p/w500/nT97ifVT2J1yMQmeq20Qblg61T.jpg" },
  { id: 16, title: "Parasite", releaseYear: 2019, genre: "Crime", rating: 8.5, posterUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" },
  { id: 17, title: "Inception", releaseYear: 2010, genre: "Sci-Fi", rating: 8.7, posterUrl: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg" },
  { id: 18, title: "The Matrix", releaseYear: 1999, genre: "Sci-Fi", rating: 8.7, posterUrl: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
  { id: 19, title: "Interstellar", releaseYear: 2014, genre: "Sci-Fi", rating: 8.6, posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
  { id: 20, title: "Spider-Man: No Way Home", releaseYear: 2021, genre: "Sci-Fi", rating: 8.2, posterUrl: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg" },
  { id: 21, title: "The Silence of the Lambs", releaseYear: 1991, genre: "Thriller", rating: 8.6, posterUrl: "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg" },
  { id: 22, title: "Knives Out", releaseYear: 2019, genre: "Thriller", rating: 7.9, posterUrl: "https://image.tmdb.org/t/p/w500/pThyQovXQrws2hmharmonJWfm0R.jpg" },
  { id: 23, title: "Get Out", releaseYear: 2017, genre: "Horror", rating: 7.7, posterUrl: "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg" },
  { id: 24, title: "A Quiet Place", releaseYear: 2018, genre: "Horror", rating: 7.5, posterUrl: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg" },
  { id: 25, title: "The Lion King", releaseYear: 1994, genre: "Animation", rating: 8.5, posterUrl: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg" },
  { id: 26, title: "Toy Story", releaseYear: 1995, genre: "Animation", rating: 8.3, posterUrl: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg" },
];

const tvShows = [
  { id: 101, title: "Stranger Things", releaseYear: 2016, genre: "Sci-Fi", rating: 8.7, posterUrl: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg" },
  { id: 102, title: "Wednesday", releaseYear: 2022, genre: "Comedy", rating: 8.1, posterUrl: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg" },
  { id: 103, title: "Squid Game", releaseYear: 2021, genre: "Thriller", rating: 8.0, posterUrl: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg" },
  { id: 104, title: "The Witcher", releaseYear: 2019, genre: "Fantasy", rating: 8.2, posterUrl: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg" },
  { id: 105, title: "Ozark", releaseYear: 2017, genre: "Crime", rating: 8.4, posterUrl: "https://image.tmdb.org/t/p/w500/pCGyPVrI9Fzw6rE1noNFBNYnKg0.jpg" },
  { id: 106, title: "The Last of Us", releaseYear: 2023, genre: "Drama", rating: 8.8, posterUrl: "https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg" },
  { id: 107, title: "Breaking Bad", releaseYear: 2008, genre: "Crime", rating: 9.5, posterUrl: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg" },
  { id: 108, title: "Game of Thrones", releaseYear: 2011, genre: "Fantasy", rating: 9.3, posterUrl: "https://image.tmdb.org/t/p/w500/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg" },
  { id: 109, title: "Mindhunter", releaseYear: 2017, genre: "Crime", rating: 8.6, posterUrl: "https://image.tmdb.org/t/p/w500/lDHpDPCEFjSROADEfvJN27izp3a.jpg" },
  { id: 110, title: "Narcos", releaseYear: 2015, genre: "Crime", rating: 8.8, posterUrl: "https://image.tmdb.org/t/p/w500/rTmal9fDbwh5F0waol2hq35U4ah.jpg" },
  { id: 111, title: "The Crown", releaseYear: 2016, genre: "Drama", rating: 8.7, posterUrl: "https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg" },
  { id: 112, title: "Money Heist", releaseYear: 2017, genre: "Crime", rating: 8.2, posterUrl: "https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg" },
  { id: 113, title: "Dark", releaseYear: 2017, genre: "Sci-Fi", rating: 8.8, posterUrl: "https://image.tmdb.org/t/p/w500/apbrbWs5M6DQOC67UIlEBbXJxF2.jpg" },
  { id: 114, title: "Black Mirror", releaseYear: 2011, genre: "Sci-Fi", rating: 8.8, posterUrl: "https://image.tmdb.org/t/p/w500/7PRddO7z7mcPi21nZTCMGShAyy1.jpg" },
  { id: 115, title: "House of Cards", releaseYear: 2013, genre: "Drama", rating: 8.7, posterUrl: "https://image.tmdb.org/t/p/w500/hKWxWjFwnMvkWQawbhvC0Y7ygQ8.jpg" },
];

const trending = [
  { id: 1, title: "The Last of Us", releaseYear: 2023, genre: "Drama", rating: 8.8, posterUrl: "https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg" },
  { id: 2, title: "Stranger Things", releaseYear: 2016, genre: "Sci-Fi", rating: 8.7, posterUrl: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg" },
  { id: 3, title: "Wednesday", releaseYear: 2022, genre: "Comedy", rating: 8.1, posterUrl: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg" },
  { id: 4, title: "Squid Game", releaseYear: 2021, genre: "Thriller", rating: 8.0, posterUrl: "https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg" },
  { id: 18, title: "The Matrix", releaseYear: 1999, genre: "Sci-Fi", rating: 8.7, posterUrl: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
  { id: 19, title: "Interstellar", releaseYear: 2014, genre: "Sci-Fi", rating: 8.6, posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
  { id: 20, title: "Spider-Man: No Way Home", releaseYear: 2021, genre: "Sci-Fi", rating: 8.2, posterUrl: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg" },
  { id: 21, title: "The Silence of the Lambs", releaseYear: 1991, genre: "Thriller", rating: 8.6, posterUrl: "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg" },
  { id: 22, title: "Se7en", releaseYear: 1995, genre: "Thriller", rating: 8.6, posterUrl: "https://image.tmdb.org/t/p/w500/69Sns8WoET6CfaYlIkHbla4l7n.jpg" },
  { id: 23, title: "Get Out", releaseYear: 2017, genre: "Horror", rating: 7.7, posterUrl: "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg" },
];

const PORT = 5065;

const ROUTES = {
  "/movies": movies,
  "/tvshows": tvShows,
  "/trending": trending,
};

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = req.url.split("?")[0];
  const data = ROUTES[url];

  if (data) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
  }
});

server.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
  console.log("Available endpoints:");
  Object.keys(ROUTES).forEach((route) => console.log(`  GET http://localhost:${PORT}${route}`));
});
