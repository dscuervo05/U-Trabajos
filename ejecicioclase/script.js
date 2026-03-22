////Declara una variable número y determina si es positivo, negativo o cero.
function positivo_negativo_cero(){
    let inputA = -99;
    if(inputA>0){
      console.log("positivo")
    }
    else if(inputA<0){
      console.log("negativo")
    }
    else if(inputA==0){
      console.log("es cero")
    }else{
      console.log("Valor no valido")
  }
}
  //Declara una variable edad y determina si una persona es mayor de edad o menor de edad.
  function edad(){
    let edad = 3
    if(edad >= 18){
      console.log("Es mayor de edad")
    }
    else if(edad<18){
      console.log("menor de edad")
    }
    else{
      console.log("Dato no valido")
    }
  }
  //Declara una variable nota y determina si un estudiante aprueba o reprueba.
  function nota (){
    let nota = 2.9
    if(nota >=3){
      console.log("Aprobo")
    }
    else if(nota<3){
        console.log("reprobo")
    }else{
      console.log("valor no valido")
    }
  }
//Usa un bucle para mostrar en pantalla los números del 1 al 10.
function num1al10() {
  let fila = " "
  for(let i=1;i<=10;i++){
    fila += i + " "
  }
  console.log(fila)
}
//Usa un bucle para mostrar en pantalla los números del 10 al 1.
function num10a1(){
  let fila = " "
  for(let i=10;i>=1;i--){
    fila += i + " "
  }
  console.log(fila)
}
//Usa un bucle para calcular la suma de los primeros 5 números (1 + 2 + 3 + 4 + 5).
function suma5numero() {
  let suma = 0
  for (let i=1;i<=5;i++){
    suma+=i
  }
  console.log("Suma de 1 a 5 es " , suma)
  
}
//Crea la tabla de multiplicar de un número n hasta el 10.
function tablamutipiclar (){
  let n = 9
  for(let i=1;i<=10;i++ ){
    let mutl = n*i
    console.log("tabla" , n ," x ", i ,"=" ,mutl)
  }
}
//Usa bucles anidados para mostrar en pantalla un triángulo de asteriscos como este:
function triángulo_asterisco(){
  for(let i=1;i<10;i++){
    console.log("*".repeat(i))
  }
}
//Declara un número limite y usa un bucle para imprimir todos los números desde 1 hasta ese límite, indicando si cada número es par o impar.
function numerolimite(){
  let n = 5
  for (let i = 1; i <=n; i++) {
    if (i % 2 === 0) {
    console.log(i + " es par");
    } else {
      console.log(i + " es impar");
    }
  }
}
//Declara una variable texto y cuenta cuántas vocales (a, e, i, o, u) contiene.
function vocales (){
  const texto = "Hola mundo".toLowerCase()
  let contador = 0
  for (let i=0;i<texto.length;i++){
    if("aeiou".includes(texto[i])){
      contador++
    }
  }
  console.log("el texto : " ,"'" ,texto, "'" ,"tiene : " , contador ," vocales")
}
//Usa bucles anidados para mostrar todos los números primos entre 1 y 20.
function primo(){ 
for (let num = 2; num <= 20; num++) {
    let esPrimo = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        esPrimo = false;
        break;
      }
    }
    if (esPrimo) {
      console.log(num + " es primo");
    }
  } 
}  
/*Simula un cajero automático:
Declara un saldo inicial.
Declara un valor de retiro.
Verifica si el retiro es posible según el saldo disponible */
function cajero(){
  let saldo = 200000
  let retiro = 1150000
  let saldodisponible = saldo - retiro
  let saldorestante = retiro - saldo 
  console.log("Su saldo es de : $",saldo," y el valor a retirar es de: $" ,retiro)
  if(retiro<=saldo){
    saldo -= retiro
    console.log("El retiro fue exitoso")
    console.log("Saldo restante : $",saldodisponible)
  }else{
    console.log("Saldo insuficiente ")
    console.log("Falta : $",saldorestante)
  }
}
positivo_negativo_cero();
edad();
nota();
suma5numero();
num1al10();
num10a1();
tablamutipiclar();
triángulo_asterisco();
numerolimite();
vocales();
primo();
cajero();
