const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("active");
});

const header = document.getElementById("header");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScroll && currentScroll > 150) {
    header.style.transform = "translateY(-100%)";
  } else if (currentScroll < lastScroll) {
    header.style.transform = "translateY(0)";
  }

  lastScroll = currentScroll;
});

document.getElementById("top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const cookie = document.getElementById("cookie");

if (localStorage.getItem("cookieAccepted")) {
  cookie.style.display = "none";
}

document.getElementById("exploreBtn").addEventListener("click", () => {
  document.querySelector(".gallery").scrollIntoView({
    behavior: "smooth",
  });
});

document.getElementById("acceptCookie").addEventListener("click", () => {
  localStorage.setItem("cookieAccepted", "true");
  cookie.style.display = "none";
});

const galleryTrack = document.getElementById("galleryTrack");
const scrollLeftBtn = document.getElementById("scrollLeft");
const scrollRightBtn = document.getElementById("scrollRight");

const scrollAmount = 320;

scrollRightBtn.addEventListener("click", () => {
  if (
    galleryTrack.scrollLeft + galleryTrack.clientWidth >=
    galleryTrack.scrollWidth
  ) {
    galleryTrack.scrollLeft = 0;
  } else {
    galleryTrack.scrollLeft += scrollAmount;
  }
});

scrollLeftBtn.addEventListener("click", () => {
  if (galleryTrack.scrollLeft <= 0) {
    galleryTrack.scrollLeft =
      galleryTrack.scrollWidth - galleryTrack.clientWidth;
  } else {
    galleryTrack.scrollLeft -= scrollAmount;
  }
});

fetch("destinations.json")
  .then((res) => res.json())
  .then((destinations) => {
    const cards = document.getElementById("cards");
    destinations.forEach((place) => {
      cards.innerHTML += `
        <article class="card">
          <h3>${place.name}</h3>
          <p>${place.description}</p>
        </article>
      `;
    });
  });

const apiKey = "api-key-here";
const lat = 41.694;
const lon = 44.834;

fetch(
  `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`,
)
  .then((res) => {
    console.log("HTTP status:", res.status);
    return res.json();
  })
  .then((data) => {
    console.log("API response:", data);

    if (data.cod && data.cod !== 200) {
      document.getElementById("weatherInfo").innerText =
        `Weather data not available (${data.message})`;
      return;
    }

    document.getElementById("weatherInfo").innerText =
      `Temperature: ${data.main.temp.toFixed(1)}°C, ${data.weather[0].description}`;
  })
  .catch((err) => {
    document.getElementById("weatherInfo").innerText =
      "Weather data not available (fetch error)";
    console.error(err);
  });

const form = document.getElementById("form");
const error = document.getElementById("error");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

  if (!name || !email || !password) {
    error.textContent = "All fields are required";
    return;
  }

  if (!emailRegex.test(email)) {
    error.textContent = "Invalid email format";
    return;
  }

  if (!passRegex.test(password)) {
    error.textContent = "Password must contain number & uppercase letter";
    return;
  }

  error.style.color = "green";
  error.textContent = "Form submitted successfully!";
});

document.getElementById("togglePassword").addEventListener("click", () => {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
});
