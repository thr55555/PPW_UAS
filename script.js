const cari = document.getElementById("cari");
const tombol = document.querySelectorAll(".filter button");
const kartu = document.querySelectorAll(".kartu");
const kosong = document.getElementById("kosong");

let kategoriDipilih = "Semua";

// menampilkan kartu yang cocok dengan kategori DAN kata pencarian
function tampilkanKartu() {
  const kata = cari.value.toLowerCase();
  let jumlah = 0;

  kartu.forEach(function (k) {
    const cocokKategori = kategoriDipilih === "Semua" || k.dataset.kategori === kategoriDipilih;
    const cocokKata = k.textContent.toLowerCase().includes(kata);

    k.hidden = !(cocokKategori && cocokKata);
    if (!k.hidden) jumlah++;
  });

  kosong.hidden = jumlah > 0;
}

// pencarian: jalan setiap kali mengetik
cari.addEventListener("input", tampilkanKartu);

// filter: jalan saat tombol kategori diklik
tombol.forEach(function (t) {
  t.addEventListener("click", function () {
    tombol.forEach(function (lain) {
      lain.classList.remove("aktif");
    });
    t.classList.add("aktif");
    kategoriDipilih = t.dataset.kategori;
    tampilkanKartu();
  });
});

//formulir: browser sudah mengecek kolom wajib dan format email
const form = document.getElementById("form");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // supaya halaman tidak reload
  const nama = document.getElementById("nama").value;
  document.getElementById("hasil").textContent =
    "Terima kasih, " + nama + ". Pertanyaanmu sudah dicatat (simulasi).";
  form.reset();
});