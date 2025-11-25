// toggle kelas aktiif
const barNav = document.querySelector(".bar-nav");
// ketika daftar menu di klik
document.querySelector("#daftar-menu").onclick = () => {
  barNav.classList.toggle("active");
};

// klik diluar sliidebar untuk mengghiangkan menu
const daftarMenu = document.querySelector("#daftar-menu");

document.addEventListener("click", function (e) {
  if (!daftarMenu.contains(e.target) && !barNav.contains(e.target)) {
    barNav.classList.remove("active");
  }
});
