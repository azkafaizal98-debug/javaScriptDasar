//Number - 64-bit -2^1024 - 2 ^1024

let nilaiInt = 10;//integer
let nilaiFloat = 12.998;//float
let nilaiBigInt = 932239393333202992n;//big integer


// menggunakan data ini gimana?

let angka = 5.678;

let angkaInt = parseInt(angka);
console.log(angkaInt);

let angka2 = 10.98;
let angkaFloat = parseFloat(angka2);
console.log(angkaFloat);


//meruba string
let data = "10.98 apakah iya 10.98" + 12;
console.log(data);
console.log(parseInt(data)+ 10);
console.log(parseFloat(data))

//contoh

let pembelian = "1000";
let pajak = "1.000";
let bayar = parseInt(pembelian) + parseFloat(pajak);
console.log(bayar)