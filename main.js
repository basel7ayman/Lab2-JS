function fizzBuzz() {
  for (let i = 1; i <= 100; i++) {
    if (i % 3 == 0 && i % 5 == 0) console.log("fizzbuzz");
    else if (i % 3 == 0) console.log("fizz");
    else if (i % 5 == 0) console.log("buzz");
    else console.log(i);
  }
}
// fizzBuzz();

function calc(x) {
  if (x < 1 || x > 100) console.log("Invalid Input");
  else {
    if (x >= 90) console.log("A");
    else if (x >= 80) console.log("B");
    else if (x >= 70) console.log("C");
    else if (x >= 60) console.log("D");
    else console.log("F");
  }
}
// calc(78);

function getDayName(n) {
  switch (n) {
    case 0:
      console.log("Sunday");
      break;
    case 1:
      console.log("Monday");

      break;
    case 2:
      console.log("Tuesday");
      break;
    case 3:
      console.log("Wednesday");
      break;
    case 4:
      console.log("Thursday");
      break;
    case 5:
      console.log("Friday");
      break;
    case 6:
      console.log("Saturday");
      break;
    default:
      console.log("Invalid day");
      break;
  }
}
// getDayName(0);

function describeUser(name = "anonymous", age = 18, isAdmin = false) {
  console.log(`${name}, ${age} years old, admin: ${isAdmin}`);
}
// describeUser('ahmed' , 19 , true);

function sumRange(from, to) {
  let x = 0;
  if (from > to) {
    console.log(null);
  } else {
    for (from; from <= to; from++) {
      x += from;
    }
    return x;
  }
}
// console.log(sumRange(1, 10));
function avgRange(from, to) {
  return sumRange(from, to) / (to - from + 1);
}
// console.log(avgRange(1, 10));

function multiplicationTable(n){
    for(let i = 1 ; i <= 10 ; i++){
        console.log(`${n} x ${i} = ${(n*i)}`);
    }
}
// multiplicationTable(7);

function isPrime(n){
    if(n<=1) return false;
    if(n == null) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
        return true;
}
// console.log(isPrime());
function primesUpTo(n){
    let x = "";
    for (let i = 2; i <= n; i++) {
        if(isPrime(i) && i ==2){
            x+=i
        }
        else if (isPrime(i)) {
            x += `, ${i}`;
        }
    }
    console.log(`"${x}"`);
}
// primesUpTo(29);


