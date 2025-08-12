const Tokenizer = require("./tokenizer");
const fs = require("fs");

const tokenizer = new Tokenizer();

// Example text
let text = "Hello world ! tokenizer demo .";

tokenizer.train(text);
// console.log("tokenizer:",tokenizer)
console.log(`Trained. Vocab size: ${Object.keys(tokenizer.vocab).length}`);
tokenizer.saveVocab("vocab.json");
console.log("Saved vocab.json");
