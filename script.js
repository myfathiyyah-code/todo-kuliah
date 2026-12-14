
let tugas = JSON.parse(localStorage.getItem("tugas")) || [];

function simpanTugas() {
    localStorage.setItem("tugas", JSON.stringify(tugas));
}

function tampilkanTugas() {
    const daftar = document.getElementById("daftarTugas");
    daftar.innerHTML = "";

    tugas.forEach((item, index) => {
        const li = document.createElement("li");

        const judul = document.createElement("strong");
        judul.textContent = item.nama;
        judul.style.textDecoration = item.selesai ? "line-through" : "none";

        const info = document.createElement("div");
        info.appendChild(judul);
        info.appendChild(document.createElement("br"));
        info.append("Mata Kuliah: " + item.matkul);
        info.appendChild(document.createElement("br"));
        info.append("Prioritas: " + item.prioritas);
        info.appendChild(document.createElement("br"));
        info.append("Deadline: " + item.deadline);

        const selesai = document.createElement("button");
        selesai.textContent = item.selesai ? "Batal Selesai" : "Selesai";
        selesai.onclick = () => {
            tugas[index].selesai = !tugas[index].selesai;
            simpanTugas();
            tampilkanTugas();
        };

        const hapus = document.createElement("button");
        hapus.textContent = "Hapus";
        hapus.onclick = () => {
            tugas.splice(index, 1);
            simpanTugas();
            tampilkanTugas();
        };

        li.appendChild(info);
        li.appendChild(selesai);
        li.appendChild(hapus);
        daftar.appendChild(li);
    });
}

function tambahTugas() {
    const nama = document.getElementById("namaTugas").value.trim();
    const matkul = document.getElementById("mataKuliah").value.trim();
    const prioritas = document.getElementById("prioritas").value;
    const deadline = document.getElementById("deadline").value;

    if (!nama || !matkul || !deadline) {
        alert("Lengkapi semua data tugas!");
        return;
    }

    tugas.push({
        nama: nama,
        matkul: matkul,
        prioritas: prioritas,
        deadline: deadline,
        selesai: false
    });

    simpanTugas();
    tampilkanTugas();

    document.getElementById("namaTugas").value = "";
    document.getElementById("mataKuliah").value = "";
    document.getElementById("deadline").value = "";
}

tampilkanTugas();
