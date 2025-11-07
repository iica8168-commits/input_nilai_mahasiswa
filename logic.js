import { db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  getDocs,
  orderBy,
  query
} from "https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js";

/**
 * Validasi input form sebelum simpan
 */
function validasiInput() {
  const nim = document.getElementById("nim")?.value.trim();
  const nama = document.getElementById("nama")?.value.trim();
  const matkul = document.getElementById("matkul")?.value.trim();
  const nilai = document.getElementById("nilai")?.value.trim();

  if (!nim || !nama || !matkul || !nilai) {
    alert("Semua field harus diisi!");
    return false;
  }
  if (Number.isNaN(Number(nilai)) || nilai < 0 || nilai > 100) {
    alert("Nilai harus angka 0–100!");
    return false;
  }
  return true;
}

/**
 * Simpan data ke Firestore
 * NOTE: pastikan nama koleksi sesuai dengan yang terlihat di Firebase Console
 * (pada screenshot kamu terlihat koleksi bernama "input_nilai_mahasiswa")
 */
async function simpanData(event) {
  event.preventDefault();
  if (!validasiInput()) return;

  const data = {
    nim: document.getElementById("nim").value.trim(),
    nama: document.getElementById("nama").value.trim(),
    matkul: document.getElementById("matkul").value.trim(),
    nilai: Number(document.getElementById("nilai").value),
    waktu: new Date().toISOString()
  };

  try {
    // GANTI nama koleksi di sini sesuai yang ada di Firebase console kamu
    await addDoc(collection(db, "input_nilai_mahasiswa"), data);
    console.log("Data tersimpan:", data);
    alert("Data berhasil disimpan!");
    document.getElementById("formNilai").reset();
    loadData(); // langsung refresh tabel
  } catch (error) {
    console.error("Gagal menyimpan data:", error);
    alert("Terjadi kesalahan saat menyimpan data! Cek console untuk detail.");
  }
}

/**
 * Ambil & tampilkan data dari Firestore
 */
async function loadData() {
  const tabel = document.getElementById("tabelData");
  if (!tabel) {
    console.warn("Elemen tabel dengan id 'tabelData' tidak ditemukan di DOM.");
    return;
  }
  tabel.innerHTML = "";

  try {
    // gunakan nama koleksi yang sama: "input_nilai_mahasiswa"
    const q = query(collection(db, "input_nilai_mahasiswa"), orderBy("waktu", "asc"));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      tabel.innerHTML = `<tr><td colspan="5" class="text-center">Belum ada data.</td></tr>`;
      console.log("Snapshot kosong — tidak ada dokumen di koleksi input_nilai_mahasiswa");
      return;
    }

    let no = 1;
    snapshot.forEach((doc) => {
      const d = doc.data();
      tabel.innerHTML += `
        <tr>
          <td>${no++}</td>
          <td>${d.nim ?? "-"}</td>
          <td>${d.nama ?? "-"}</td>
          <td>${d.matkul ?? "-"}</td>
          <td>${d.nilai ?? "-"}</td>
        </tr>
      `;
    });

    console.log("Data berhasil dimuat, jumlah dokumen:", snapshot.size);
  } catch (error) {
    console.error("Gagal memuat data:", error);
    alert("Tidak bisa memuat data dari database. Cek koneksi dan konfigurasi database (lihat console).");
  }
}

/**
 * Listener & inisialisasi
 */
document.getElementById("formNilai")?.addEventListener("submit", simpanData);
globalThis.addEventListener("DOMContentLoaded", loadData);