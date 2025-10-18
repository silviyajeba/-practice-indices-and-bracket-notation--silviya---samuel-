/*Task 1: Create a multi-dimensional array with nine books and/or movies of your choice. */
let books = [
  ["Book A", "Book B", "Book C"],
  ["Book D", "Book E", "Book F"],
  ["Book G", "Book H", "Book I"]
];

/*Task 2: Access and log all the elements in the array using bracket notation with numbers*/

console.log(books[0][0]); // Book A
console.log(books[0][1]); // Book B
console.log(books[0][2]); // Book C
console.log(books[1][0]); // Book D
console.log(books[1][1]); // Book E
console.log(books[1][2]); // Book F
console.log(books[2][0]); // Book G
console.log(books[2][1]); // Book H
console.log(books[2][2]); // Book I

/*Task 3: Access and log all the elements in the array using bracket notation with 
variables as indices. Use the variables row and item.*/ 

for (let row = 0; row < books.length; row++) {
  for (let item = 0; item < books[row].length; item++) {
    console.log(books[row][item]);
  }
} 

//or without loop

let row=2;
let item=2;
console.log(books[row][item]);


//Task 4: Write a loop that prints all the items on the second shelf.  ["Book G", "Book H", "Book I"]
console.log("second shelf")
for (let row = 2; row < books.length; row++) {
  for (let item = 0; item < books[row].length; item++) {
    console.log(books[row][item]);
  }
} 