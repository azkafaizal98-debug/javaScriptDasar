// operator Logika

// and, or, not

let dataBool = true;
console.log(dataBool);

// 1.Not
console.log(!dataBool);
console.log(!!dataBool);
console.log(!1);
console.log(!0);

let keren = true;
let jelek = !keren;

// 2.Or (operasi dua variable bolean)
// A     true ture false false 
// B     true false true flase
// Hasil ture ture true  false


// A     1 1 0 0 
// B     1 0 1 0
// Hasil 1 1 1 0

console.log(`a = 1  OR b = 1  hasil = ${true || true}`);
console.log(`a = 1  OR b = 0  hasil = ${true || false}`);
console.log(`a = 0  OR b = 1  hasil = ${false || true}`);
console.log(`a = 0  OR b = 0  hasil = ${false || false}`);

let makan = true;
let minum = false;

let sudahMakan = makan || minum;
console.log(` sudah makan minum = ${sudahMakan}`);

// 3.And 
// A     true ture  false false 
// B     true false true  flase
// Hasil true false false false

// A     1 1 0 0 
// B     1 0 1 0
// Hasil 1 0 0 0

makan = false;
minum = true

console.log(`a = 1  AND b = 1  hasil = ${true && true}`);
console.log(`a = 1  AND b = 0  hasil = ${true && false}`);
console.log(`a = 0  AND b = 1  hasil = ${false && true}`);
console.log(`a = 0  AND b = 0  hasil = ${false && false}`);

let sudahMakmin = makan && minum;
console.log(` sudah makan minum? = ${sudahMakmin}`);








