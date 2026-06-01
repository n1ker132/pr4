//1
function ucFirst(str) {
    if (!str) return str;

    return str[0].toUpperCase() + str.slice(1);
}

console.log(ucFirst("василь")); // Василь

//2
function checkSpam(str) {
    let lowerStr = str.toLowerCase();

    return lowerStr.includes("росі") || lowerStr.includes("xxxx");
}

console.log(checkSpam("поїхати до росії")); // true
console.log(checkSpam("free xxxxx")); // true
console.log(checkSpam("innocent rabbit")); // false

//3
function truncate(str, maxlength) {
    if (str.length > maxlength) {
        return str.slice(0, maxlength - 3) + "...";
    }

    return str;
}

console.log(truncate("Що я хотів би розповісти на цю тему:", 20));
console.log(truncate("Всім привіт!", 20));

//4
function strikeStr(str) {
    let words = str.split(" ");

    if (words.length > 3) {
        return words.join("\n");
    }

    return str;
}

console.log(strikeStr("Що я хотів би розповісти на цю тему:"));
console.log(strikeStr("Всім привіт!"));