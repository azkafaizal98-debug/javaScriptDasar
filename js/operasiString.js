// oeprasi string


// 1. car at
let dataString = "abcde";
let dataKarakter = dataString.charAt(0);
console.log(`character pada index 0 = ${dataKarakter}`);
dataKarakter = dataString.charAt(1);
console.log(`character pada index 1 = ${dataKarakter}`);
dataKarakter = dataString.charAt(2);
console.log(`character pada index 2 = ${dataKarakter}`);
dataKarakter = dataString.charAt(3);
console.log(`character pada index 3 = ${dataKarakter}`);
dataKarakter = dataString.charAt(4);
console.log(`character pada index 4 = ${dataKarakter}`);

// 2. menyambung string 
let namadepan = "azka";
let namabelakang = "faizal";

let namalengkap = namadepan.concat(' ', namabelakang, ' siprogramer');
console.log(namalengkap);

// 3. mengambil index
console.log(namalengkap.indexOf('r'));
console.log(namalengkap.indexOf('r'));

// 4. substring 
let namalengkap0_17 = namalengkap.substring(0,17);
console.log(namalengkap0_17);
console.log(namalengkap.substring(22,17));

// 5. slice
console.log(namalengkap.slice(0,2));
console.log(namalengkap.slice(2,0));

// 6.replace
namalengkap = namalengkap.replace('azka faizal', 'maou sama')
console.log(namalengkap);

// 7. tolower
console.log(namalengkap.toLocaleLowerCase());

// 8. upercase 
console.log(namalengkap.toUpperCase());

// 9. extra data number
let dataString2 = '10';
console.log(typeof dataString2);
let dataInteger = parseInt(dataString2);
console.log(dataInteger);
console.log(typeof dataInteger);


let dataString3 = '10.125';
console.log(typeof dataString3);
let dataFloat = parseFloat(dataString3);
console.log(dataFloat);
console.log(typeof dataFloat);
