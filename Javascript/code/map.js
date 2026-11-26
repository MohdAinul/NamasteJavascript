const arr = [10, 20, 30, 40, 50];
const double = arr.map(num => num * 2);
console.log(double);

const fil = arr.filter(num => num > 20);
console.log(fil)

const total = arr.reduce((acc, curr) => {
    return acc + curr;
    
}, 0)
console.log(total)