// 1-masala
let x = 45;
if (x > 0) {
  console.log("x:" + (x + 1));
} else {
  console.log(x);
}

// 2-masala
let b = 12;
if (b > 0) {
  console.log("b:" + (b + 1));
} else {
  console.log("b:" + (b - 2));
}

// 3-masala
let son = 25;
if (son > 0) {
  console.log(son++);
} else if (son < 0) {
  console.log(son - 2);
} else {
  console.log((son = 10));
}

// 4-5-masala
let c = 19;
let n = -12;
let m = -78;

let musbat = 0;
let manfiy = 0;

if (c > 0) {
  musbat++;
} else {
  manfiy++;
}

if (n > 0) {
  musbat++;
} else {
  manfiy++;
}

if (m > 0) {
  musbat++;
} else {
  manfiy++;
}
console.log("Musbat sonlar: " + musbat);
console.log("Manfiy sonlar: " + manfiy);

// 6-masala
let v = 25;
let g = 12;
if (v > g) {
  console.log(v);
} else {
  console.log(g);
}

// 7-masala
let j = 22;
let k = 22;

if (j < k) {
  console.log("Kichik son 1-son: " + j);
} else if (k < j) {
  console.log("Kichik son 2-son: " + k);
} else if (j === k) {
  console.log("Ikkalasi ham teng");
}

// 8-masala
let s = 28;
let o = 56;
if (s > o) {
  console.log("Eng katta son: " + s);
  console.log("Eng kichik son: " + o);
} else if (s < o) {
  console.log("Eng katta son: " + o);
  console.log("Eng kichik son: " + s);
}

// 9-masala
let A = 58;
let B = 52;

if (A > B) {
  let temp = A;
  A = B;
  B = temp;
}

console.log("A:", A);
console.log("B:", B);

// 10-masala
let A1 = 72;
let B1 = 70;

if (A1 === B1) {
  A1 = 0;
  B1 = 0;
} else {
  let yigindi = A1 + B1;
  A1 = yigindi;
  B1 = yigindi;
}
console.log("A:", A1);
console.log("B:", B1);

// 11-masala
let A2 = 20;
let B2 = 25;

if (A2 === B2) {
  A2 = 0;
  B2 = 0;
} else if (A2 > B2) {
  B2 = A2;
} else if (A2 < B2) {
  A2 = B2;
}
console.log("A:", A2);
console.log("B:", B2);

// 12-masala
let x1 = 5;
let x2 = 1;
let x3 = 3;

if (x1 > x2) {
  console.log("Eng kichik son:", x2);
} else if (x2 > x3) {
  console.log("Eng kichik son:", x3);
} else if (x3 > x1) {
  console.log("Eng kichik son:", x1);
}

// 13-masala
// let x4 = 35;
// let x5 = 26;
// let x6 = 17;

// if (x4 > x5 && x4 < x6) {
//   console.log("O'rtancha son:", x4);
// } else if (x5 > x4 && x5 < x6) {
//   console.log("O'rtancha son:", x5);
// } else {
//   console.log("O'rtancha son:", x6);
// }

// 13-masala
let x4 = 5;
let x5 = 25;
let x6 = 8;

let min = Math.min(x4, x5, x6);
let max = Math.max(x4, x5, x6);

if (x4 !== min && x4 !== max) {
  console.log("O'rtancha son:", x4);
} else if (x5 !== min && x5 !== max) {
  console.log("O'rtancha son:", x5);
} else {
  console.log("O'rtancha son:", x6);
}

// 14-masala
let x7 = 5;
let x8 = 25;
let x9 = 8;
let kichik = Math.min(x7, x8, x9);
let katta = Math.max(x7, x8, x9);
console.log("Eng kichik son:", kichik, "Eng katta son:", katta);


// 15-masala
let z1 = 10;
let z2 = 15;
let z3 = 35;
let minn;
if (z1 <= z2 && z1 <= z3) {
  minn = z1;
} else if (z2 <= z1 && z2 <= z3) {
  minn = z2;
} else {
  minn = z3;
}
let sum = z1 + z2 + z3 - minn;
console.log("2 ta eng katta son yig'indisi:", sum);

// 16-masala
