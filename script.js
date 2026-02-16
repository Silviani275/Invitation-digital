// ===============================
// FUNGSI BUKA UNDANGAN
// ===============================
function bukaUndangan() {

  var opening = document.querySelector(".opening");
  var isi = document.getElementById("isi");
  var musik = document.getElementById("musik");

  // Tambahkan animasi keluar
  opening.classList.add("fade-out");

  setTimeout(function() {

    opening.style.display = "none";
    isi.style.display = "block";
    isi.classList.add("fade-in");

    // Play musik
    musik.volume = 0;
    musik.play();

    let volume = 0;
    let fadeAudio = setInterval(function(){
    if (volume < 1) {
    volume += 0.05;
    musik.volume = volume;
  } else {
    clearInterval(fadeAudio);
  }
}, 200);
for (let i = 0; i < 20; i++) {
  createLove();
}

  startCountdown();
}, 1000);
}


// ===============================
// FUNGSI COUNTDOWN
// ===============================
function startCountdown() {

  var targetDate = new Date("December 20, 2026 09:00:00").getTime();

  setInterval(function() {

    var now = new Date().getTime();
    var distance = targetDate - now;

    if (distance < 0) return;

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = String(days).padStart(2, "0");
    document.getElementById("hours").innerText = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");

  }, 1000);
}


// ===============================
// RSVP WHATSAPP
// ===============================
function kirimRSVP() {

  var nama = document.getElementById("namaRSVP").value;
  var hadir = document.getElementById("kehadiran").value;

  if (nama === "") {
    alert("Isi nama dulu ya 💌");
    return;
  }

  var url = "https://wa.me/6281234567890?text=Konfirmasi%20Kehadiran:%0A" +
            "Nama: " + nama + "%0AStatus: " + hadir;

  window.open(url, "_blank");
}


// ===============================
// ANIMASI SCROLL
// ===============================
document.addEventListener("DOMContentLoaded", function() {

  const faders = document.querySelectorAll(".fade-in");

  const appearOptions = {
    threshold: 0.2
  };

  const appearOnScroll = new IntersectionObserver(function(entries, observer) {

    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("appear");
      observer.unobserve(entry.target);
    });

  }, appearOptions);

  faders.forEach(fader => {
    appearOnScroll.observe(fader);
  });

});
function kirimPesan() {

  var nama = document.getElementById("namaPesan").value;
  var pesan = document.getElementById("isiPesan").value;

  if (nama === "" || pesan === "") {
    alert("Isi nama dan pesan dulu ya 💌");
    return;
  }

  var container = document.getElementById("daftarPesan");

  var newMessage = document.createElement("div");
  newMessage.style.background = "rgba(255,255,255,0.1)";
  newMessage.style.padding = "15px";
  newMessage.style.margin = "15px auto";
  newMessage.style.width = "80%";
  newMessage.style.borderRadius = "15px";
  newMessage.innerHTML = "<strong>" + nama + "</strong><br>" + pesan;

  container.prepend(newMessage);

  document.getElementById("namaPesan").value = "";
  document.getElementById("isiPesan").value = "";
}
function createLove() {

  const love = document.createElement("div");
  love.innerHTML = "💖";
  love.style.position = "fixed";
  love.style.left = Math.random() * window.innerWidth + "px";
  love.style.top = window.innerHeight + "px";
  love.style.fontSize = "20px";
  love.style.animation = "loveFloat 3s ease forwards";

  document.body.appendChild(love);

  setTimeout(() => {
    love.remove();
  }, 3000);
}
