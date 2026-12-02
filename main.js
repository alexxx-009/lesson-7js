const student = {name: "Ivan", age: 21, skills:["js", "css"]};

const {name, age} = student;

const [firstSkill, secondSkill] = student.skills;
function printStudent({name, age}) {
    console.log(`Student ${name}, age ${age}`);
}

printStudent(student);

function sumAndMultiply(first, ...rest) {
    return rest.reduce((sum, number) => sum + number, 0) * first;
}

console.log(sumAndMultiply(5, 2, 3, 4));

const arrayFirst = [4, 5, 6];
const arrafSecond = [1, 2];
const arrayThird = [9, 10];
const arrayFourth = [3];
const arrayFiveth = [7, 8];

const result = [
    ...arrafSecond,
    ...arrayFourth,
    ...arrayFirst,
    ...arrayFiveth,
    ...arrayThird,
];

console.log(result);
