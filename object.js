//object -> tipe data yang bisa menyimpan banyak data dalam pasangan key dan value

//pembuatan object student
// const student = {
//   name: "Adam Smith",
//   studentId: 12345,
//   gpa: 3.5,
//   isActive: true,
// };

//akses property
// console.log(student.name);

//menambah property
// student.email = "adamsmith@mail.com";

//mengubah property
// student.gpa = 3.8;

//menghapus property
// delete student.isActive;

//CRUD
// CREATE
// READ
// UPDATE
// DELETE

// function -> bungkusan baris-baris program yang memiliki suatu tujuan
// ketika butuh baris program yg ada di dalam function, kita tidak usah menulis ulang, tinggal panggil saja functionnya

// const student = {
//   name: "Adam Smith",
//   gpa: 3.5,
//   printStudent: function () {
//     console.log("Student Name: " + student.name);
//     console.log("Student GPA: " + student.gpa);
//   },
// };

// student.printStudent();

// keyword this
// const student123 = {
//   name: "Adam Smith",
//   gpa: 3.5,
//   printStudent: function () {
//     console.log("Student Name: " + this.name);
//     console.log("Student GPA: " + this.gpa);
//   },
// };

// student123.printStudent();

//object student yg bisa memanipulasi datanya sendiri
const student = {
  name: "Adam Smith",
  gpa: 3.5,
  courses: [],

  addCourse: function (courseName) {
    this.courses.push(courseName);
    console.log(`Course ${courseName} added for ${this.name} `);
    console.log("Course", courseName, "added for", this.name);
  },
};

console.log(student);
student.addCourse("Math");
console.log(student);
