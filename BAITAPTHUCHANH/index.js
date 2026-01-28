let bookName = prompt("mời nhập tên sách").trim().toUpperCase();
let bookAuthor = prompt("mời nhập tên tác giả");
let year = +prompt("nhập năm xuất bản");
let bookId = bookAuthor.toUpperCase().slice(0,3) + year + (Math.floor(Math.random()*1000)+1);

let price = parseFloat(prompt("nhập giá sách"));
let quantity = +prompt("nhập số lượng sách");
let bookAge = 2026 - year;
let total = price*quantity;

console.log("--- PHIẾU NHẬP KHO ---");
console.log("Mã sách: " + bookId);
console.log("Tên sách: " + bookName);
console.log("Tác giả: " + bookAuthor);
console.log("Năm xuất bản: " + year);
console.log("Tuổi sách: " + bookAge);
console.log("Tổng giá trị: " + total);
console.log("Ngăn kệ gợi ý: Kệ số " + (Math.floor(Math.random()*10)+1));



