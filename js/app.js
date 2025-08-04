// function capitalizeWords(str) {
//     return str
//       .split(" ") 
//       .map(word => word[0].toUpperCase() + word.slice(1).toLowerCase()) 
//       .join(" ");
//   }

//   console.log(capitalizeWords("salom dunyo"))

// 2. Massivdagi har bir ismni katta harfga oвЂtkazing
// function toUpperNames(names) {
//   return names.map(name => name.toUpperCase())

//   }
//   console.log(toUpperNames(["ali", "vali", "hasan"])); // ["ALI", "VALI", "HASAN"]


// 3. Massivda nechta musbat son borligini toping
// function countPositive(numbers) {
//     return numbers.filter(num => num > 0).length;
//   }
//   console.log(countPositive([1, -3, 4, 0,  6])); // 3


// 4. Stringdagi boвЂsh joylarni olib tashlang
// function removeSpaces(str) {
//     return str.trim().replaceAll(" ", "")
//   }
//   console.log(removeSpaces("  salom   dunyo  ")); // "salomdunyo"

// 5. Berilgan sonlar orasidan biror juft son bor-yoвЂqligini tekshiring
// function hasEvenNumber(arr) {
//     return arr.some(arr => arr % 2 ) 
//   }
//   console.log(hasEvenNumber([1, 3, 5, 8])); // true


// 6. Massivdagi 0 qiymatli elementlarni olib tashlang
// function removeZeros(arr) {
//     return arr.filter(arr => arr > 0)
//   }
//   console.log(removeZeros([0, 1, 2, 0, 3])); // [1, 2, 3]    

// 7. Har bir soвЂzni teskari qilib qaytaring
// function reverseWords(str) {

//     return str.split(" ").map(world => world.split("").reverse().join("")).join(" ")

// }
// console.log(reverseWords("salom dunyo")); // "molas oynud"

// 8. Faqat 3 harfli soвЂzlarni qoldiring
// function threeLetterWords(words) {
//     return words.filter(words => words.length === 3)
//   }
//   console.log(threeLetterWords(["sal", "olma", "kor", "bor"])); // ["sal", "kor", "bor"]

// 9. Massivdagi sonlarni 2 ga koвЂpaytiring
// function doubleNumbers(numbers) {
//     return numbers.map(numbers => numbers * 2)
//   }
//   console.log(doubleNumbers([1, 2, 3])); // [2, 4, 6]

// 10. Matndagi har bir harfni alohida massivga oling
// function splitChars(str) {
//     // 1. split('') orqali harflarga boвЂling
//     return str.split("")
//   }
//   console.log(splitChars("hello")); // ['h','e','l','l','o']

// 11. Massivdagi butun sonlarni saqlang
// function onlyIntegers(arr) {
//     // 1. filter() 
//     return arr.filter(num => Number.isInteger(num))
//   }
//   console.log(onlyIntegers([1.5, 2, 3.1, 4])); // [2, 4]

// 12. Massivdagi har bir elementga uning indexini qoвЂshing
// function addIndex(arr) {
//     return arr.map((value, index) => value + index)
//   }
//   console.log(addIndex([10, 20, 30])); // [10, 21, 32]

// 13. Stringda nechta 'a' harfi borligini sanang
// function countA(str) {
//     return str.toLowerCase("").split("").filter(letter => letter === "a")
//   }
//   console.log(countA("Ananas")); // 3


// 14. Har bir soвЂzdan faqat birinchi harfni oling
// function getInitials(str) {

//     return str.split(" ").map(world => world[0]).join("")

//   }
//   console.log(getInitials("Hello World From JS")); // "HWFJ"


  // 15. Ichma-ich massivlarni tekislashtiring
// function flattenArray(arr) {
    // 1. flat() metodidan foydalaning
//     return arr.flat(Infinity)
//   }
//   console.log(flattenArray([1, [2, 3], [4, 5]])); // [1,2,3,4,5]


// 16. Faqat harflardan iborat stringlarni ajrating
// function onlyWords(arr) {
//     return arr.filter(world => /^[a-zA-Z]+$/. test(world))
//   }
//   console.log(onlyWords(["hello", "123", "world!", "JS"])); // ["hello", "JS"]

// 18. Har bir soвЂzni teskari qilib, oxirgi soвЂzni katta harf bilan qaytaring
// function specialReverse(str) {
//   // 1. split() orqali soвЂzlarga boвЂling
//   // 2. map() orqali har birini teskari qiling
//   // 3. oxirgi soвЂzni toUpperCase() qiling
//   return str.split(" ").map(world => world.split("").reverse().join("")).join(" ").toUpperCase()
// }
// console.log(specialReverse("salom dunyo js")); // ['molas', 'oynud', 'SJ']


// // 19. 2-qavatgacha boвЂlgan ichki massivlarni flatten qiling (flatMap bilan)
// function flatMapExample(arr) {
//   // 1. flatMap() yordamida birinchi qatlamni yoying
//   // 2. Ichidagi yana bitta massiv boвЂlsa, uni ham yoying
// }
// console.log(flatMapExample([1, [2, [3, 4]], 5])); // [1,2,[3,4],5]


// 20. Massivda barcha qiymatlar son ekanligini tekshiring
// function allNumbers(arr) {
//   return arr.every(num => num > 0)
// }
// console.log(allNumbers([1, 2, 3])); // true