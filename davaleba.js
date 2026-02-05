function findGreater(m, n) {
    if (m > n) {
        return m;
    } else if (n > m) {
        return n;
    } else {
        return 0;
    }
}
console.log(findGreater(10, 5));
console.log(findGreater(3, 8));
console.log(findGreater(7, 7));