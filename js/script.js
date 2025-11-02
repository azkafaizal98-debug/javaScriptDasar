let nama = "azks faizal dwi ramadhan";
var umur = 12;
const tahun = 2007;

console.log(nama);

nama = "maou";

console.log(umur);
console.log(tahun);
// kelakuan let
let namaBelakang = "faizal";
{
let namaBelakang = "maou";
console.log(namaBelakang);
}
console.log(namaBelakang);
// kelakuan var
var namaTengah = "dazai";
{
    var namaTengah = "keren";
    console.log(namaTengah);
};
console.log(namaTengah);

// kasus khusus akan menjadi var
contohBaru = "bakso";
{
    contohBaru = "mie ayam";
}
console.log(contohBaru);

// const

const TTL = `${10} September`;
console.log(TTL);
// sifat nya tidak dapat di rubah 