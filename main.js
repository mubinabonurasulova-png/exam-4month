// sumTo(n) nomli function yozing. U n sonini qabul qiladi va 1 dan n gacha bo‘lgan sonlar yig‘indisini qaytarsin.

function sumTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}
console.log(sumTo(8));

// isPrime(n) function yozing. U n sonini qabul qiladi va n tub son bo‘lsa true, aks holda false qaytarsin.

function isPrime(son) {
  let tub = true;

  if (son < 0) {
    tub = false;
  } else {
    for (let i = 2; i < Math.sqrt(son); i++) {
      if (son % i == 0) {
        tub = false;
      }
    }
  }

  if (tub) {
    console.log("Tub son");
  } else {
    console.log("Tub son emas");
  }
}

isPrime(9);

// reverseStr(str) function yozing. U str (string) qabul qiladi va stringni teskari qilib qaytarsin.

function reverseStr(str) {
  return str.split("").reverse().join("");
}

console.log(reverseStr("Salom"));

//countVowels(str) function yozing. U str qabul qiladi va string ichidagi unlilar (a, e, i, o, u) sonini qaytarsin.

function countVowels(str) {
  let count = 0;
  const vowels = "aeiou";

  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i].toLowerCase())) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("Saloooom"));

// findMax(arr) function yozing. U arr (sonlardan iborat array) qabul qiladi va eng katta sonni qaytarsin.

function findMax(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

//Sizda students degan array bor. Har bir student quyidagi ko‘rinishda bo‘ladi:

let students = [];

function createStudent(name, age, score) {
  if (!name) return "Invalid name";
  if (age < 5) return "Invalid age";
  if (score < 0 || score > 100) return "Invalid score";

  const id = students.length ? students[students.length - 1].id + 1 : 1;

  const student = { id, name, age, score };
  students.push(student);

  return student;
}

function getStudentById(id) {
  return students.find((s) => s.id === id) || null;
}

function updateStudent(id, data) {
  const student = students.find((s) => s.id === id);
  if (!student) return "Student not found";

  if (data.name !== undefined) {
    if (!data.name) return "Invalid name";
    student.name = data.name;
  }

  if (data.age !== undefined) {
    if (data.age < 5) return "Invalid age";
    student.age = data.age;
  }

  if (data.score !== undefined) {
    if (data.score < 0 || data.score > 100) return "Invalid score";
    student.score = data.score;
  }

  return student;
}

function deleteStudent(id) {
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) return null;

  return students.splice(index, 1)[0];
}
