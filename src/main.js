let arr = [1, 2, 3, 4]


const sumArr = arr.reduce((acc, cur) => {
    return acc + cur
}, 5)


console.log(sumArr); // = 15