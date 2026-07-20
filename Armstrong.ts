function isArmstrongs(num: number): boolean {
    const originalNum = num;
    const digits = num.toString().length;
    let sum = 0;

    while (num > 0) {
        const digit = num % 10;
        sum += Math.pow(digit, digits);
        num = Math.floor(num / 10);
    }

    return sum === originalNum;
}

const z: number = 153;

if (isArmstrongs(z)) {
    console.log(`${z} is an Armstrong Number.`);
} else {
    console.log(`${z} is Not an Armstrong Number.`);
}