const Tokenizer = require("./tokenizer");
const fs = require("fs");

const tokenizer = new Tokenizer();

const corpus = [
  "Hello world! This is a demo corpus.",

  "Hello again: tokenizer demo."
];

tokenizer.train(corpus, 2000);
console.log(`Trained. Vocab size: ${tokenizer.vocabSize}`);

const ids = tokenizer.encode("Hello tokenizer!");
console.log("IDs:", ids);
console.log("Decoded:", tokenizer.decode(ids));

fs.writeFileSync("vocab.json", tokenizer.toJSON());
console.log("Saved vocab.json");
