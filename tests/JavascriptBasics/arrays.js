const fruits = ['apple', 'banana', 'orange'];
console.log(fruits[0]);  // Output: 'apple' (indexing starts from 0)
console.log(fruits[1]);  // Output: 'banana'
console.log(fruits[2]);  // Output: 'orange'

console.log(fruits.length);  // Output: 3


//push(): Adds one or more elements to the end of an array and returns the new length of the array.
fruits.push('mango');
console.log(fruits);  // Output: ['apple', 'banana', 'orange', 'mango']

//pop(): Removes the last element from an array and returns that element.
const last = fruits.pop();
console.log(last);   // Output: 'mango'
console.log(fruits); // Output: ['apple', 'banana', 'orange']

//unshift(): Adds one or more elements to the beginning of an array and returns the new length of the array.
fruits.unshift('pineaple');
console.log(fruits); // Output: ['pineaple','apple', 'banana', 'orange']

//shift(): Removes the first element from an array and returns that element.
const first = fruits.shift();
console.log(first);  // Output: 'pineaple'
console.log(fruits);  // Output:['apple', 'banana', 'orange']

//splice(): Changes the content of an array by removing or replacing existing elements and/or adding new elements.
fruits.splice(1, 1, 'kiwi'); // Removes 1 element at index 1 and adds 'kiwi'
console.log(fruits);  // Output: ['apple', 'kiwi', 'orange']

//reverse(): Reverses the order of the elements in an array.
fruits.reverse();
console.log(fruits);  // Output: ['orange', 'kiwi', 'apple']