const friend = "BRUTUS"
const shiftValue = 3;
const alphabet = "abcdefghijklmnopqrstuvwxyz";
const firstLetter = friend[0];
const alphabetIndex = alphabet.indexOf(firstLetter.toLowerCase()); //Q1: The result is 1 instead of 2 because indexes start at 0 instead of 1.
//const encryptedLetter = alphabet[alphabetIndex + 3]; Q2: The modulus operator. The amount past our alphabet string can be treated like a remainder
const alphabetLength = alphabet.length;
const encryptedLetter = alphabet[(alphabetIndex + 3) % alphabetLength];
const encryptedMessage = "EUXWXV";
const teaser = encryptedMessage.slice(0,3);
console.log(teaser);