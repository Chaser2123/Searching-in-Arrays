const myArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function linearSearch(arr, target) {
    for (const i in arr) {
        if (arr[i] === target) {
            return Number(i);
        }
    }
    return -1
};