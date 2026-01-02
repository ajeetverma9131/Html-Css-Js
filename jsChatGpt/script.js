const fruits = ["Apple", "Banana", "Mango"];
console.log(fruits.length);        // 3

fruits.push("Orange");             // add at end
console.log(fruits);               // ["Apple","Banana","Mango","Orange"]

fruits.pop();   
console.log(fruits);               // ["Apple","Banana","Mango","Orange"]
                   // remove last
fruits.unshift("Kiwi"); 
console.log(fruits);            // add at start
fruits.shift(); 
console.log(fruits);                    // remove first

// fruits.splice(1, 1, "Papaya");     // at index 1 remove 1 item and add "Papaya"
// console.log(fruits.slice(0,2));    // returns new array with first 2 items

// // higher-order functions
// const nums = [1,2,3,4,5];
// nums.forEach(n => console.log(n)); // iterate
// const squares = nums.map(n => n*n); // [1,4,9,16,25]
// const evens = nums.filter(n => n%2===0); // [2,4]
// const sum = nums.reduce((acc,c)=>acc+c, 0); // 15
// const firstEven = nums.find(n => n%2===0); // 2
// const anyGT3 = nums.some(n => n>3); // true
// const allPos = nums.every(n => n>0); // true

// // spread & destructuring
// const more = [...nums, 6,7];            // [1,2,3,4,5,6,7]
// const [first, second, ...rest] = nums;  // first=1, second=2, rest=[3,4,5]

// // sort numeric (important!)
// const arr = [10,2,30];
// arr.sort();               // wrong for numbers -> ["10","2","30"]
// arr.sort((a,b)=>a-b);     // correct numeric sort -> [2,10,30]
