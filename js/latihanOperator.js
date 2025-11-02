let angka1,operatorAritmatika,angka2,hasil;
// Input
document.getElementById("buttonAritmatika").onclick = function(){
   angka1 = document.getElementById("artiMatikaAngka1").value;
   angka2 = document.getElementById("artiMatikaAngka2").value;
   operatorAritmatika = document.getElementById("operatorAntarmatika").value;

// Operasi 
   hasil = eval(angka1 + operatorAritmatika + angka2);
   console.log(eval(hasil));  

//Output       
   document.getElementById("hasilOperator").textContent = hasil;
};

let logika1, logika2, operatorLogika, hasilLogika
document.getElementById("buttonLogika").onclick = function(){
   logika1 = document.getElementById("logika1").value;
   logika2 = document.getElementById("logika2").value;
   operatorAritmatika = document.getElementById("operatorLogika").value;

// Operasi 
   hasilLogika = eval(logika1 + operatorAritmatika + logika2);  

//Output       
   document.getElementById("hasilLogika").textContent = hasilLogika;
};