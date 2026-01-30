 function surprise() {
  const text = document.getElementById("text");
  const musik = document.getElementById("musik");

  // putar musik
  musik.play();

  // ubah teks
  text.innerHTML =
    "Selamat ulang tahun Mandot ❤️<br><br>" +
    "Semoga kamu sehat bahagia selalu serta dipermudahkan jalan hidup ny dan dapat menggapai apa yang kmu inginkan✨<br><br>" +
    "Terima kasih dan Jangan Lupa Traktir nya 🌸<br><br>" +
    "💖BAHAGIA SELALU 💖";

  text.classList.add("red-text", "blur");
  text.style.fontSize = "20px";

  setTimeout(() => {
    text.classList.remove("blur");
  }, 600);

  createLove();
}
 function createLove() {
  for (let i = 0; i < 20; i++) {
    const love = document.createElement("div");
    love.className = "love";
    love.innerHTML = "❤️";

    love.style.left = Math.random() * 100 + "vw";
    love.style.animationDuration = (2 + Math.random() * 2) + "s";

    document.body.appendChild(love);

    setTimeout(() => {
      love.remove();
    }, 3000);
  }
}