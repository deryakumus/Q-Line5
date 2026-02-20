const drinkType = document.getElementById("drinkType");
const drinkCount = document.getElementById("drinkCount");
const dessertType = document.getElementById("dessertType");
const dessertCount = document.getElementById("dessertCount");
const tableType = document.getElementById("tableType");
const workshopType = document.getElementById("workshopType");
const workshopCount = document.getElementById("workshopCount");
const btnHesapla = document.getElementById("btnHesapla");
const resultArea = document.getElementById("resultArea");

function toplamHesapla() {

  const icecekFiyat = Number(drinkType.value);
  const icecekAdet = Number(drinkCount.value);
  const tatliFiyat = Number(dessertType.value);
  const tatliAdet = Number(dessertCount.value);
  const masaFiyat = Number(tableType.value);
  const workshopFiyat = Number(workshopType.value);
  const workshopKatilimci = Number(workshopCount.value);

 if (icecekFiyat > 0 && icecekAdet <= 0) {
    alert("İçecek seçildi.Adet giriniz.");
    return;
  }

  if (icecekFiyat === 0 && icecekAdet > 0) {
    alert("İçecek seçmeden adet girdiniz.");
    return;
  }
   if (tatliFiyat > 0 && tatliAdet <= 0) {
    alert("Tatlı seçildi.Adet giriniz.");
    return;
  }

  if (tatliFiyat === 0 && tatliAdet > 0) {
    alert("Tatlı seçmeden adet girdiniz.");
    return;
  }

  if (workshopFiyat > 0 && workshopKatilimci <= 0) {
    alert("Workshop seçildi. Katılımcı sayısı giriniz.");
    return;
  }

  if (workshopFiyat === 0 && workshopKatilimci > 0) {
    alert("Workshop seçmeden katılımcı girdiniz.");
    return;
  }

  const icecekToplam = icecekFiyat * icecekAdet;
  const tatliToplam = tatliFiyat * tatliAdet;
  const workshopToplam = workshopFiyat * workshopKatilimci;

  const genelToplam = icecekToplam + tatliToplam + masaFiyat + workshopToplam;

  resultArea.textContent = `Toplam Tutar: ${genelToplam.toLocaleString()} TL`;
  resultArea.classList.add("active");

setTimeout(() => {
  resultArea.classList.remove("active");
}, 400);

}
if (btnHesapla && resultArea) {
  btnHesapla.addEventListener("click", toplamHesapla);
}

const toggle = document.getElementById("darkModeToggle");

window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    document.documentElement.classList.add("dark");
    toggle.checked = true;
  }
});

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
  document.documentElement.classList.toggle("dark");

  if (toggle.checked) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});

