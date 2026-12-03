// первое задание 

// 1.1

const multiplyArrow = (a, b) => a * b;

const isEven = (number) => number % 2 === 0;

console.log("Задание 1.1:");
console.log(multiplyArrow(5, 3));
console.log(isEven(4));
console.log(isEven(7));


// 1.2


function countVowels(str) {
    const vowels = "аеёиоуыэюяaeiou";
    let count = 0;

    for (const char of str.toLowerCase()) {
        if (vowels.includes(char)) {
            count++;
        }
    }

    return count;
}

console.log("\nПодсчёт гласных:");
console.log(countVowels("Привет"));
console.log(countVowels("Hello"));
console.log(countVowels("Программирование"));



function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log("\nПереворот строки:");
console.log(reverseString("hello")); 
console.log(reverseString("JavaScript")); 



function factorial(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}

console.log("\nФакториал:");
console.log(factorial(5)); 
console.log(factorial(4)); 



function sumTo(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    return sum;
}

console.log("\nСумма чисел:");
console.log(sumTo(5)); 
console.log(sumTo(10)); 


function createProduct(name, price) {
    return {
        name: name,
        price: price,
        currency: "сом"
    };
}

console.log("\nСоздание товара:");
console.log(createProduct("Ноутбук", 45000));


// второе задание

// 2.1 :(((((((

const products = [
    { name: "Ноутбук", price: 45000, inStock: true },
    { name: "Мышь", price: 800, inStock: false },
    { name: "Клавиатура", price: 2500, inStock: true },
    { name: "Монитор", price: 15000, inStock: true },
    { name: "Наушники", price: 3200, inStock: false }
];


const productNames = products.map(product => product.name);
console.log("\n1. Названия товаров:", productNames);

const availableProducts = products.filter(product => product.inStock);
console.log("2. Товары в наличии:", availableProducts);

const expensiveProduct = products.find(product => product.price > 10000);
console.log("3. Первый товар дороже 10000:", expensiveProduct);

const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
console.log("4. Общая стоимость:", totalPrice);

const hasCheapProduct = products.some(product => product.price < 1000);
console.log("5. Есть товар дешевле 1000:", hasCheapProduct);

const productInfo = products.map(({ name, price }) => ({ name, price }));
console.log("6. Название и цена:", productInfo);

const allExpensive = products.every(product => product.price > 500);
console.log("7. Все товары дороже 500:", allExpensive);

const monitorIndex = products.findIndex(product => product.name === "Монитор");
console.log("8. Индекс монитора:", monitorIndex);

const sortedProducts = [...products].sort((a, b) => a.price - b.price);
console.log("9. Сортировка по цене:", sortedProducts);

const availableCount = products.filter(product => product.inStock).length;
console.log("10. Количество товаров в наличии:", availableCount);

const productDescriptions = products.map(
    product => `${product.name} — ${product.price} сом`
);
console.log("11. Названия и цены:", productDescriptions);

const mostExpensive = products.reduce((max, product) =>
    product.price > max.price ? product : max
);
console.log("12. Самый дорогой товар:", mostExpensive);

const availableTotal = products
    .filter(product => product.inStock)
    .reduce((sum, product) => sum + product.price, 0);
console.log("13. Стоимость товаров в наличии:", availableTotal);

const discountedProducts = products.map(product => ({
    ...product,
    price: product.price * 0.9
}));
console.log("14. Цены со скидкой 10%:", discountedProducts);

const hasKeyboard = products.some(product => product.name === "Клавиатура");
console.log("15. Есть клавиатура:", hasKeyboard);


// 2.2 

const students = [
    { name: "Айгуль", grade: 85, active: true },
    { name: "Бек", grade: 42, active: false },
    { name: "Дана", grade: 91, active: true },
    { name: "Эрлан", grade: 67, active: true },
    { name: "Мария", grade: 38, active: false }
];

const studentNames = students.map(student => student.name);
console.log("\n1. Имена студентов:", studentNames);

const goodStudents = students.filter(student => student.grade > 60);
console.log("2. Оценка выше 60:", goodStudents);

const lowGradeStudent = students.find(student => student.grade < 50);
console.log("3. Оценка ниже 50:", lowGradeStudent);

const averageGrade = students.reduce(
    (sum, student) => sum + student.grade, 0
) / students.length;
console.log("4. Средняя оценка:", averageGrade);

const hasInactive = students.some(student => !student.active);
console.log("5. Есть неактивные студенты:", hasInactive);

const allAbove30 = students.every(student => student.grade > 30);
console.log("6. Все набрали больше 30:", allAbove30);

const studentDescriptions = students.map(
    student => `${student.name}: ${student.grade} баллов`
);
console.log("7. Имена и оценки:", studentDescriptions);

const activeCount = students.filter(student => student.active).length;
console.log("8. Количество активных:", activeCount);

const topStudent = students.reduce((best, student) =>
    student.grade > best.grade ? student : best
);
console.log("9. Лучшая оценка:", topStudent);

const activeStudentNames = students
    .filter(student => student.active)
    .map(student => student.name);
console.log("10. Имена активных студентов:", activeStudentNames);


// третье задание 

// 3.1 

const user = {
    id: 1,
    username: "coder_01",
    address: {
        city: "Бишкек",
        street: "Чуй 120"
    }
};

const {
    username,
    address: { city }
} = user;

const { country = "Кыргызстан" } = user;

console.log("\nUsername:", username);
console.log("City:", city);
console.log("Country:", country);


// 3.2 

function average(...numbers) {
    if (numbers.length === 0) {
        return 0;
    }

    const sum = numbers.reduce((total, number) => total + number, 0);
    return sum / numbers.length;
}

console.log("\nСреднее:", average(10, 20, 30));
console.log("Среднее:", average(5, 10, 15, 20));

const firstArray = [1, 2, 3];
const secondArray = [4, 5, 6];

const combinedArray = [0, ...firstArray, ...secondArray];

console.log("Объединённый массив:", combinedArray);

const userCopy = {
    ...user,
    username: "new_coder"
};

console.log("Оригинальный объект:", user);
console.log("Копия объекта:", userCopy);


// четвертое задание

// 4.1

const settings = {
    theme: "dark",
    fontSize: 16,
    notifications: true
};

const jsonSettings = JSON.stringify(settings);
console.log("\nJSON-строка:", jsonSettings);

const parsedSettings = JSON.parse(jsonSettings);
console.log("Тема:", parsedSettings.theme);


// 4.2 

localStorage.setItem("settings", JSON.stringify(settings));


const savedSettings = JSON.parse(localStorage.getItem("settings"));

console.log("Размер шрифта:", savedSettings.fontSize);

// 4.3 SessionStorage (дополнительно, вроде надо?)

sessionStorage.setItem("settings", JSON.stringify(settings));

const sessionSettings = JSON.parse(sessionStorage.getItem("settings"));

console.log("Тема из SessionStorage:", sessionSettings.theme);