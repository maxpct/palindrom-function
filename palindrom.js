function isPalindrome(text) {
    text = text.toLowerCase().replace(/\s/g, "");
    return text === text.split("").reverse().join("");
}

console.log(isPalindrome("anita lava la tina"));