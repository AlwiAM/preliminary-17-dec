// defensive programming
// membuat program yang mencegah eror sebelum eror terjadi

// validasi -> memastikan data yg kita proses sesuai yang dibutuhkan

// error handling -> safety net atau pengamanan program, jika ada eror program tidak crash
// throw -> melempar eror
// try -> mengecek bagian yg mungkin ada eror
// catch -> menangkap eror

// function calculateDiscount(price, discountPercent) {
//   //validasi input
//   if (price <= 0) {
//     throw new Error("Price harus lebih dari nol!!");
//   }
//   if (discountPercent < 0 || discountPercent > 100) {
//     throw new Error("Discount harus di rentang 0-100!!");
//   }

//   return price - (price * discountPercent) / 100;
// }

// console.log("Ini awal program");
// try {
//   console.log(calculateDiscount(1000000, 10));
//   console.log(calculateDiscount(1000000, 200));
// } catch (error) {
//   console.log("Error: ", error.message);
// }
// // console.log(calculateDiscount(1000000, 110));
// // console.log("Ini akhir program");

// try {
//   console.log(calculateDiscount(1000000, 50));
// } catch (error) {
//   console.log("Error: ", error.message);
// }

const productInventory = {
  data: [
    { id: 1, name: "Laptop", price: 1000000, stock: 10 },
    { id: 2, name: "Mouse", price: 200000, stock: 100 },
  ],

  addProduct: function (id, name, price, stock) {
    //1. validasi duplikasi ID
    const alreadyExist = this.data.find((item) => item.id === id);

    if (alreadyExist) {
      throw new Error(`Product dengan ID ${id} sudah ada!`);
    }

    //2. validasi input valid
    if (price <= 0) {
      throw new Error("Price harus lebih dari nol");
    }
    if (stock < 0) {
      throw new Error("Stock tidak boleh negatif");
    }

    //3. jika semua valid, tambahkan produk ke data
    // this.data.push({ id: id, name: name, price: price, stock: stock });
    this.data.push({ id, name, price, stock });
    return `Product ${name} sudah berhasil ditambahkan`;
  },
};
try {
  console.log(productInventory.addProduct(3, "Keyboard", -300000, 50));
} catch (error) {
  console.log("Error: ", error.message);
}

