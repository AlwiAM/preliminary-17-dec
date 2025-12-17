//array / larik -> tipe data kompleks yang bisa menyimpan banyak data dalam urutan yg disebut index. index dimulai dari nol

// //membuat array baru
// const productNames = ["Laptop", "Mouse", "Keyboard", "Monitor"];

// //mengakses produk pertama
// console.log(productNames[0]);

// //mengetahui berapa banyak produk/ panjang array
// console.log(productNames.length);

// //menambahkan produk baru / menambah data baru di array
// productNames.push("Headset");
// console.log(productNames);

// //menghapus produk terakhir
// productNames.pop();

// console.log(productNames);

//array of objects
// array yang di dalamnya berisikan objek-objek
// const products = [
//   { id: 1, name: "Laptop", price: 5000000, stock: 10 },
//   { id: 2, name: "Mouse", price: 50000, stock: 100 },
//   { id: 3, name: "Keyboard", price: 100000, stock: 20 },
//   { id: 4, name: "Monitor", price: 1000000, stock: 50 },
// ];

// //cara akses produk pertama
// console.log(products[0]);

// //mengakses nama dari produk pertama
// console.log(products[0].name);

//create
// const products = [
//   { id: 1, name: "Laptop", price: 5000000, stock: 10 },
//   { id: 2, name: "Mouse", price: 50000, stock: 100 },
//   { id: 3, name: "Keyboard", price: 100000, stock: 20 },
//   { id: 4, name: "Monitor", price: 1000000, stock: 50 },
// ];

//read
// //cara akses produk pertama
// console.log(products[0]);

// //mengakses nama dari produk pertama
// console.log(products[0].name);

//update atau delete
// cari property yg mau diupdate atau didelete apakah ada atau tidak
// jika tidak ada property yg dicari tampilkan data tidak ditemukan
// jika data ditemukan lakukan update atau delete

const products = [
  { id: 1, name: "Laptop", price: 5000000, stock: 10 },
  { id: 2, name: "Mouse", price: 50000, stock: 100 },
  { id: 3, name: "Keyboard", price: 100000, stock: 20 },
  { id: 4, name: "Monitor", price: 1000000, stock: 50 },
];

//melakukan pencarian satu nilai yang sesuai kriteria
// mencari produk yg idnya 2

// cara 1: for loop
// for loop -> mengulang kode program sampai kondisi tertentu
// nilai awal
// kondisi perulangan
// iterasi

//logika
//1. baca semua data dengan for loop
//2. cari id yang sesuai kriteria(id=2)
//3. kalau ketemu return nilai

// function findProducts(id) {
//   for (let i = 0; i < products.length; i++) {
//     if (products[i].id === id) {
//       return products[i]; //kalau datanya ketemu
//     }
//   }
//   return undefined; //kalau data tidak ketemu
// }

// const result = findProducts(2);
// console.log(result);

// // cara 2: method find()
// const result1 = products.find((product) => product.id === 2);
// console.log(result1);

//validasi -> memastikan data yg ada benar-benar sesuai yg dibutuhkan
//digunakan saat melaukan validasi duplikat

//melakukan pencarian semua item yang sesuai kriteria
// menampilkan produk yang harganya murah atau dibawah sajuta

// cara 1: menggunakan for loop
// logika
//1. siapkan penampung hasil pencarian berupa array
//2. baca semua data dengan for loop
//3. cari data yang sesuai kriteria kita
//4. kalau sesuai kriteria masukkan ke dalam array penampung hasil
//5. return array hasil

function findProductUnderAMillion() {
  const result = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].price < 1000000) {
      result.push(products[i]); //masukkan ke result
    }
  }
  return result;
}

const result2 = findProductUnderAMillion();
console.log(result2);

// cara 2: method filter
const result3 = products.filter((product) => product.price < 1000000);
console.log(result3);



//soal A
const student = [
  { studentId: "001", name: "Anton", score: 85 },
  { studentId: "002", name: "Broto", score: 70 },
  { studentId: "003", name: "Yanto", score: 90 },
  { studentId: "004", name: "Dedi", score: 85 },
];

//task
//1. mencari student yang student idnya 003
//2. tampilkan semua student yang nilainya >=75
//3. hitung total nilai semua student


//soal B
//buat function calculateDiscount(price, discountPercent)
//validasi price harus positif
//validasi discount harus direntang 0-100
//kalau gagal, berikan pesan yang jelas atau throw eror
//jika semua data valid tampikan price setelah diskon

