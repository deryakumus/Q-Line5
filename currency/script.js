// ===== DÖVİZ ÇEVİRİCİ =====
const btn = document.getElementById("convertBtn");

btn.addEventListener("click", () => {
  const amount = document.getElementById("amount").value;
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
    .then(res => res.json())
    .then(data => {
      const rate = data.rates[to];
      const result = (amount * rate).toFixed(2);
      document.getElementById("result").innerText =
        `${amount} ${from} = ${result} ${to}`;
    })
    .catch(() => {
      document.getElementById("result").innerText =
        "Bir hata oluştu.";
    });
});

// ===== DARK / LIGHT MODE =====
const toggle = document.getElementById("darkModeToggle");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    document.documentElement.classList.add("dark");
    toggle.checked = true;
  } else {
    document.body.classList.remove("dark");
    document.documentElement.classList.remove("dark");
    toggle.checked = false;
  }
}

// Sayfa yüklendiğinde tema uygula
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme") || "light";
  applyTheme(savedTheme);
});

// Toggle değiştiğinde temayı uygula ve kaydet
toggle.addEventListener("change", () => {
  const newTheme = toggle.checked ? "dark" : "light";
  applyTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});
