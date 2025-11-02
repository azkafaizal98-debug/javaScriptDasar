let dataString = "data string";
console.log(dataString);

//1. escaping String ( \' \" \\ \n \r \t \b \f)
let data1 = 'saya \tberkata"apa kabar dunia"'; 
console.log(data1);
let data2 = "saya berkata\"tetep asyik\"";
console.log(data2);
let data3 = "saya berjalan jalan di tepi pantai, \nkeren";
console.log(data3);

//2. literal string (template literal string)
let namaDepan = "Azka";
let namaBelakang = "Faizal";
let umur = 10;
let namaLengkap = namaDepan + " " + namaBelakang + " " + umur; // menjadi masalah
console.log(namaLengkap);

//lebih mudah aga r tidak membuat eror
let biodata = `${namaDepan} ${namaBelakang} ${umur}`;
console.log(biodata);