const $ = id => document.getElementById(id);

function kategori(bmi) {
    if (bmi < 18.5) return { n: "Kurus", c: "var(--c-under)", s: "Berat badan di bawah ideal. Perhatikan asupan gizi dan konsultasikan ke tenaga kesehatan bila perlu." };
    if (bmi < 25) return { n: "Normal", c: "var(--c-normal)", s: "Berat badan ideal. Pertahankan pola makan seimbang dan rutin bergerak." };
    if (bmi < 30) return { n: "Berat berlebih", c: "var(--c-over)", s: "Berat badan di atas ideal. Atur pola makan dan tambah aktivitas fisik." };
    return { n: "Obesitas", c: "var(--c-obese)", s: "Risiko kesehatan meningkat. Sebaiknya konsultasi dengan dokter atau ahli gizi." };
}

function hitung() {
    const kg = parseFloat($("berat").value.replace(",", "."));
    const cm = parseFloat($("tinggi").value.replace(",", "."));
    $("err").textContent = "";

    if (!(kg > 0) || !(cm > 0)) {
        $("result").style.display = "none";
        $("err").textContent = "Isi berat dan tinggi badan dengan angka lebih dari 0.";
        return;
    }
    if (kg > 500 || cm > 300) {
        $("result").style.display = "none";
        $("err").textContent = "Nilai terlalu besar. Periksa kembali berat (kg) dan tinggi (cm).";
        return;
    }

    const m = cm / 100;
    const bmi = kg / (m * m);
    const k = kategori(bmi);

    $("nilai").textContent = bmi.toFixed(1).replace(".", ",");
    $("kategori").textContent = k.n;
    $("kategori").style.color = k.c;
    $("saran").textContent = k.s;

    // posisi penanda pada skala 15 – 40
    const pct = Math.min(Math.max((bmi - 15) / 25, 0), 1) * 100;
    $("pin").style.left = pct + "%";
    $("result").style.display = "block";
}

function reset() {
    $("berat").value = "";
    $("tinggi").value = "";
    $("err").textContent = "";
    $("result").style.display = "none";
    $("berat").focus();
}

$("hitung").addEventListener("click", hitung);
$("reset").addEventListener("click", reset);
[$("berat"), $("tinggi")].forEach(el =>
    el.addEventListener("keydown", e => { if (e.key === "Enter") hitung(); })
);