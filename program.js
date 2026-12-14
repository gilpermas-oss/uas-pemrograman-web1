// RUANG PELATIHAN
// Identitas: Agil Mirajul Aulia | NIM: 241091700654 | Absen: 2
// Data peserta disimpan pada localStorage agar tetap tersedia di peramban yang sama.

let peserta = JSON.parse(localStorage.getItem("dataPesertaRuangPelatihan")) || [];

const daftarPelatihan = document.getElementById("daftarPelatihan");
const isiPeserta = document.getElementById("isiPeserta");
const statusPelatihan = document.getElementById("statusPelatihan");

// Mengambil data dari berkas JSON menggunakan AJAX jQuery.
function muatPelatihan() {
  $.ajax({
    url: "data/pelatihan.json",
    method: "GET",
    dataType: "json",
    success: function(data) {
      // .text() digunakan untuk memperbarui pesan status.
      $("#statusPelatihan").text("Data pelatihan berhasil dimuat.");

      // .empty() membersihkan daftar sebelum data baru ditampilkan.
      $("#daftarPelatihan").empty();

      // Perulangan menampilkan seluruh program dari JSON.
      for (let i = 0; i < data.length; i++) {
        const item = data[i];

        // .append() menambahkan kartu ke dalam daftar secara dinamis.
        $("#daftarPelatihan").append(`
          <article class="kartu">
            <img class="foto-pelatihan" src="${item.gambar}" alt="Ilustrasi ${item.nama}">
            <div class="ikon-kartu">${item.ikon}</div>
            <h3>${item.nama}</h3>
            <p>${item.deskripsi}</p>
            <div class="detail-kartu">◷ ${item.jadwal}<br>⌖ ${item.tempat}</div>
            <p class="harga">${item.biaya}</p>
            <button class="tombol utama pilih-pelatihan" data-nama="${item.nama}">Pilih Pelatihan</button>
          </article>
        `);
      }

      // Efek jQuery: kartu muncul perlahan setelah data berhasil dimuat.
      $(".kartu").hide().fadeIn(450);
    },
    error: function() {
      // .html() menampilkan pesan jika AJAX gagal.
      $("#daftarPelatihan").html(
        '<p class="status">Data pelatihan gagal dimuat. Jalankan website melalui Live Server.</p>'
      );
      $("#statusPelatihan").text("Terjadi kesalahan saat memuat data.");
    }
  });
}

// Menampilkan data peserta pada tabel.
function tampilkanPeserta() {
  $("#isiPeserta").empty();

  if (peserta.length === 0) {
    $("#isiPeserta").html(
      '<tr><td colspan="5">Belum ada peserta yang mendaftar.</td></tr>'
    );
    return;
  }

  peserta.forEach(function(orang, indeks) {
    // Membuat baris tabel dengan DOM.
    const baris = document.createElement("tr");
    baris.innerHTML = `
      <td>${orang.nama}</td>
      <td>${orang.email}</td>
      <td>${orang.telepon}</td>
      <td>${orang.pilihan}</td>
      <td><button class="hapus" data-indeks="${indeks}">Hapus</button></td>
    `;

    // .append() menambahkan baris peserta ke tabel.
    $("#isiPeserta").append(baris);
  });

  localStorage.setItem("dataPesertaRuangPelatihan", JSON.stringify(peserta));
}

// Validasi formulir menggunakan event submit JavaScript.
document.getElementById("formPendaftaran").addEventListener("submit", function(event) {
  event.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const telepon = document.getElementById("telepon").value.trim();
  const pilihan = document.getElementById("pilihan").value;
  const catatan = document.getElementById("catatan").value.trim();

  // Memakai .text() untuk menampilkan pesan validasi.
  const pesan = $("#pesanForm");

  if (!nama || !email || !telepon || !pilihan) {
    pesan.text("Mohon lengkapi semua kolom wajib.");
    pesan.attr("class", "pesan penuh gagal");
    return;
  }

  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!polaEmail.test(email)) {
    pesan.text("Format alamat email belum benar.");
    pesan.attr("class", "pesan penuh gagal");
    return;
  }

  const polaTelepon = /^[0-9]{10,15}$/;
  if (!polaTelepon.test(telepon)) {
    pesan.text("Nomor telepon harus terdiri dari 10 sampai 15 angka.");
    pesan.attr("class", "pesan penuh gagal");
    return;
  }

  peserta.push({ nama, email, telepon, pilihan, catatan });
  localStorage.setItem("dataPesertaRuangPelatihan", JSON.stringify(peserta));
  tampilkanPeserta();

  // .val() digunakan untuk mengosongkan nilai pilihan setelah pendaftaran.
  $("#formPendaftaran")[0].reset();
  $("#pilihan").val("");
  pesan.text("Pendaftaran berhasil! Data peserta sudah ditambahkan.");
  pesan.attr("class", "pesan penuh berhasil");

  // Efek jQuery: pesan keberhasilan ditampilkan dengan slideDown().
  pesan.hide().slideDown(300);
});

// Event .on() dipakai untuk tombol pilihan yang dibuat secara dinamis.
$(document).on("click", ".pilih-pelatihan", function() {
  const namaPelatihan = $(this).data("nama");

  // .val() mengisi pilihan pelatihan pada formulir.
  $("#pilihan").val(namaPelatihan);

  // Efek animasi menggulir halaman ke formulir.
  $("html, body").animate({
    scrollTop: $("#pendaftaran").offset().top - 70
  }, 450);
});

// Event .on() untuk menghapus data peserta yang dipilih.
$(document).on("click", ".hapus", function() {
  const indeks = Number($(this).data("indeks"));
  peserta.splice(indeks, 1);
  localStorage.setItem("dataPesertaRuangPelatihan", JSON.stringify(peserta));
  tampilkanPeserta();
});

// Event jQuery kedua: klik judul daftar peserta untuk menyembunyikan/menampilkan tabel.
$("#peserta .judul-bagian h2").on("click", function() {
  $("#peserta .tabel-bungkus").slideToggle(250);
});

// Event jQuery ketiga: mouseenter dan mouseleave pada kartu pelatihan.
$(document).on("mouseenter", ".kartu", function() {
  $(this).css("border-color", "#b8caff");
});
$(document).on("mouseleave", ".kartu", function() {
  $(this).css("border-color", "#e9edf5");
});

// Event JavaScript untuk membuka dan menutup menu pada layar kecil.
document.getElementById("tombolMenu").addEventListener("click", function() {
  document.getElementById("navigasi").classList.toggle("buka");
});

// Event change untuk memberi umpan balik saat pilihan pelatihan berubah.
document.getElementById("pilihan").addEventListener("change", function() {
  if (this.value !== "") {
    $("#pesanForm").text("Pilihan pelatihan: " + this.value);
    $("#pesanForm").attr("class", "pesan penuh");
  }
});

// Memuat data saat halaman pertama kali dibuka.
muatPelatihan();
tampilkanPeserta();
