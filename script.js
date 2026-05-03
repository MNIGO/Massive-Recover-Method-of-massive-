// let cars = [" BMX", "Ferrari", "Taycan", "Porche"]
// for (let i = 0; i < cars.length; i++) {
//     console.log(i); // выводит индекс типо id 
//     console.log(cars[i]); //выводит эл массива + индекс 
//     // console.log(cars[i]);
//     console.log(cars); //выводит выесь массив циклом 
// }



// let cars = [" BMX", "Ferrari", "Taycan", "Porche"]
// callbackfn - функция возврата для каждого элемента массива 
// forEach - выполнение функции для каждого элемента 
// cars.forEach((item, i, arr) => {
//  console.log(item);
//  console.log(i);
// //  console.log(arr); - выводит массив для каждого элемента массива;
// });




// let cars = [" BMX", "Ferrari", "Taycan", "Porche"]
// cars.forEach((item, i) => {
//     console.log(`${item} находится в индексе ${i} ячейке массива `);


// });


// alert ("Hola sesei");
// console.log("1 шняга");
// let books - [
//     { id: 1, title: 'JavaScript для начинающих', pages: 300, genre: 'programming', rating: 4.5 },
//     { id: 2, title: 'Властелин колец', pages: 1200, genre: 'fantasy', rating: 4.9 },
//     { id: 3, title: 'CSS Глубокое погружение', pages: 500, genre: 'programming', rating: 4.3 },
//     { id: 4, title: 'Гарри Поттер', pages: 800, genre: 'fantasy', rating: 4.8 },
//     { id: 5, title: 'Алгоритмы на JavaScript', pages: 600, genre: 'programming', rating: 4.7 }
// ];

// let task1Result = books
// .filter(book => book.genre === 'programming')
// .map(book => ({
//     id: `id-${book.id}`,
//     title: book.title,
//     rating: book.rating
// }));

// console.log(task1Result);


alert ("Hola sesei");
console.log("пылесборники:)");
let books = [
    { id: 1, title: 'JavaScript для начинающих', pages: 300, genre: 'programming', rating: 4.5 },
    { id: 2, title: 'Властелин колец', pages: 1200, genre: 'fantasy', rating: 4.9 },
    { id: 3, title: 'CSS Глубокое погружение', pages: 500, genre: 'programming', rating: 4.3 },
    { id: 4, title: 'Гарри Поттер', pages: 800, genre: 'fantasy', rating: 4.8 },
    { id: 5, title: 'Алгоритмы на JavaScript', pages: 600, genre: 'programming', rating: 4.7 }
];

let programmingBooks = [];

for (let i = 0; i < books.length; i++) {
    if (books[i].genre === "programming") {
        programmingBooks.push(books[i]);}
}
console.log("it Книги :");
console.log(programmingBooks);
for (let i = 0; i < programmingBooks.length - 1; i++) {
    for (let j = 0; j < programmingBooks.length - 1 - i; j++) {
        if (programmingBooks[j].pages > programmingBooks[j + 1].pages) {
 let temp = programmingBooks[j];
programmingBooks[j] = programmingBooks[j + 1];
programmingBooks[j + 1] = temp;}}}
console.log("по страницам:");
console.log(programmingBooks);

let newBooksArray = [];

programmingBooks.forEach(function(book) {
let newBook = {
id: "Id - " + book.id,
info: "Книга " + book.title + " имеет " + book.pages + " страниц и рейтинг " + book.rating};
newBooksArray.push(newBook);});

console.log("готовые книги:");

console.log(newBooksArray);




console.log("2 шмотки");

let clothes = [
    { id: 1, name: 'Футболка', price: 20, size: 'M', color: 'white' },
    { id: 2, name: 'Куртка', price: 150, size: 'L', color: 'black' },
    { id: 3, name: 'Штаны', price: 60, size: 'S', color: 'gray' },
    { id: 4, name: 'Кроссовки', price: 120, size: 'M', color: 'white' },
    { id: 5, name: 'Шапка', price: 15, size: 'S', color: 'black' }
];
let whiteClothes = [];

for (let i = 0; i < clothes.length; i++) {
if (clothes[i].color === "white") {
whiteClothes.push(clothes[i]);}}
console.log("Белые товары:");

console.log(whiteClothes);
for (let i = 0; i < clothes.length - 1; i++) {
    for (let j = 0; j < clothes.length - 1 - i; j++) {
        if (clothes[j].price < clothes[j + 1].price) { // < значит дорогие вперёд
let temp = clothes[j];
clothes[j] = clothes[j + 1];
clothes[j + 1] = temp;}}}
console.log("Товары от + к - :");

console.log(clothes);


let newClothesArray = [];

clothes.forEach(function(item) {
    let newItem = {
id: item.id,
description: "Товар: " + item.name + ", Цена: $" + item.price,
short: item.color + "-" + item.size};
newClothesArray.push(newItem);});
console.log("исправленные товары:");

console.log(newClothes);


console.log("3 зад");