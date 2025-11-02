let angka1, angka2, hasil;

document.getElementById("btnJumlah").onclick = function(){
    angka1 = document.getElementById("angka1").valueAsNumber;
    console.log(`angka1 = ${angka1} tipe = ${typeof angka1}`);
    angka2 = document.getElementById("angka2").valueAsNumber;
     console.log(`angka1 = ${angka1} tipe = ${typeof angka1}`);

     hasil = parseFloat(angka1) / angka2;

    // switch(operasi){
    //     case'+':
    //     hasil = parseFloat(angka1) + angka2;
    //     break;
    //     case'*':
    //     hasil = parseFloat(angka1) * angka2;
    //     break;
    //     case'-':
    //     hasil = parseFloat(angka1) - angka2;
    //     break;

    // }

     console.log(`hasil = ${hasil} tipe = ${typeof hasil}`);

     document.getElementById("hasil").textContent = hasil;
};