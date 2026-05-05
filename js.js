
function searchMuseum(event) {
  event.preventDefault();

  let input = document.querySelector(".search").value.toLowerCase().trim();
  let result = document.getElementById("result");

  let egyptian = { name: "Egyptian Museum", id: "egyptian" };
  let grand = { name: "Grand Egyptian Museum", id: "grand" };
  let islamic = { name: "Islamic Museum", id: "islamic" };
  let national = {
    name: "National Museum of Egyptian Civilization",
    id: "national",
  };
  let royal = { name: "Royal Carriages Museum", id: "royal" };
  let luxor = { name: "Luxor Museum", id: "luxor" };
  let nubian = { name: "Nubian Museum", id: "nubian" };
  let portSaid = { name: "Port Said National Museum", id: "portSaid" };
  let mummification = { name: "Mummification Museum", id: "mummification" };
  let coptic = { name: "Coptic Museum", id: "coptic" };

  let output = [];

  // 🔹 Egyptian أو Museum → كل النتائج
  if (input === "egyptian" || input === "museum") {
    output = [
      egyptian,
      grand,
      islamic,
      national,
      royal,
      luxor,
      nubian,
      portSaid,
      mummification,
      coptic,
    ];
  }

  // 🔹 Islamic
  else if (input === "islamic" || input === "islamic museum") {
    output = [islamic];
  }

  // 🔹 Grand Egyptian Museum
  else if (input === "grand" || input === "grand egyptian museum") {
    output = [grand];
  }

  // 🔹 National Museum of Egyptian Civilization
  else if (
    input === "national" ||
    input === "national museum of egyptian civilization"
  ) {
    output = [national];
  }

  // 🔹 Royal Carriages Museum
  else if (input === "royal" || input === "royal carriages museum") {
    output = [royal];
  }

  // 🔹 Luxor Museum
  else if (input === "luxor" || input === "luxor museum") {
    output = [luxor];
  }

  // 🔹 Nubian Museum
  else if (input === "nubian") {
    output = [nubian];
  }

  // 🔹 Port Said National Museum
  else if (input === "port said" || input === "port said national museum") {
    output = [portSaid];
  }

  // 🔹 Mummification Museum
  else if (input === "mummification") {
    output = [mummification];
  }

  // 🔹 Coptic Museum
  else if (input === "coptic") {
    output = [coptic];
  }

  //  لا نتائج
  else {
    result.innerHTML = "<p>No results</p>";
    return;
  }

  //  عرض النتائج
  result.innerHTML = output
    .map(
      (item) =>
        `<a href="details.html#${item.id}" target="_blank">${item.name}</a>`,
    )
    .join("");
}

/*  زر الدارك */
const toggleBtn = document.getElementById("dark-mode");

function updateImages(theme) {
  // بنجيب كل الصور اللي المفروض تتغير
  const allImages = document.querySelectorAll("img[data-dark-src]");

  allImages.forEach((img) => {
    if (!img.getAttribute("data-light-src")) {
      img.setAttribute("data-light-src", img.getAttribute("src"));
    }
    const darkSrc = img.getAttribute("data-dark-src");
    const lightSrc = img.getAttribute("data-light-src");

    img.src = theme === "dark" && darkSrc ? darkSrc : lightSrc;
  });
}

// 1. الدالة اللي بتشغل الثيم وتغير الأتريبيوت
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  updateImages(theme);
}

// 2. أول ما أي صفحة تفتح (Load)
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

// 3. لما ندوس على الزرار
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    let currentTheme = document.documentElement.getAttribute("data-theme");
    let newTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", newTheme); // بنسيف الاختيار
    applyTheme(newTheme); // بنطبق الاختيار فوراً
  });
}


function playOnce() {
  audio.play();
  document.removeEventListener("click", playOnce);
}
document.addEventListener("click", playOnce);


const btn = document.getElementById("toggleView");
const container = document.getElementById("container");

btn.addEventListener("click", function () {
  container.classList.toggle("list");
});
