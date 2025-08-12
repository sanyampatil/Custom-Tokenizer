const Tokenizer = require("./tokenizer");
const tokenizer = new Tokenizer();

tokenizer.loadVocab("vocab.json");

let inputText = "Hello tokenizer !";
let ids = tokenizer.encode(inputText);

console.log(`Text: ${inputText}`);
console.log(`Encoded IDs:`, ids);
