// const nama = "catur"
// let umur = 20
// const pekerjaan = "freelancer"

// console.log(nama);
// console.log(umur);
// console.log(pekerjaan);

// const skills = ["html", "css", "javascript"]

// const profile = {
//     nama: "catur",
//     umur: 20,
//     pekerjaan: "freelancer"
// }

// console.log(profile.nama);
// console.log(profile.umur);
// console.log(profile.pekerjaan);

// ========= FUNCTION ============



// function ubahTeks() {
//     const elemen = document.getElementById("teks");
//    elemen.innerHTML = "teks sudah diklik dan berubah";
//    elemen.style.backgroundColor = "salmon"
// }

// function reset() {
//     const elemen = document.getElementById("teks");
//     elemen.innerHTML = "saya belum di klik ya";
//     elemen.style.backgroundColor = ""
// }


// function cekUmur(umur) {
//     if (umur >= 20) {
//         console.log("boleh bikin SIM A,B,C");
//     }else if (umur >= 18) {
//         console.log("boleh bikin sim c saja");
//     } else {
//         console.log("belum boleh bikin SIM");
//     }
// }
// cekUmur(21)
// cekUmur(18)
// cekUmur(15)

// for (let i = 1; i <= 10; i++) {
//     if (i % 2 === 0)
//     console.log(i);
// }

const skills = ["html", "css", "javascript"]
// for (let s = 0; s < skills.length; s++) {
//     console.log(skills[s]);
// }


skills.forEach(function(skill) {
    console.log(skill)
})