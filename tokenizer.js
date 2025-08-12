class Tokenizer {
  constructor() {
    this.specialTokens = ["<PAD>", "<UNK>", "<CLS>", "<SEP>", "<MASK>"];
    this.token2id = {};
    this.id2token = {};
    this.vocabSize = 0;
    this.tokenRegex = /\w+|[^\s\w]+/g;
    this.reset();
  }

  reset() {
    this.token2id = {};
    this.id2token = {};
    this.specialTokens.forEach((t, i) => {
      this.token2id[t] = i;
      this.id2token[i] = t;
    });
    this.vocabSize = this.specialTokens.length;
  }

  addToken(token) {
    if (!this.token2id.hasOwnProperty(token)) {
      this.token2id[token] = this.vocabSize;
      this.id2token[this.vocabSize] = token;
      this.vocabSize++;
    }
  }

  train(corpusArray, vocabLimit = 1000) {
    this.reset();
    const freq = new Map();
    corpusArray.forEach(text => {
      const tokens = text.match(this.tokenRegex) || [];
      tokens.forEach(tok => {
        freq.set(tok, (freq.get(tok) || 0) + 1);
      });
    });

    const sortedTokens = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([tok]) => tok)
      .slice(0, vocabLimit - this.specialTokens.length);

    sortedTokens.forEach(t => this.addToken(t));
  }

  encode(text, addSpecial = true) {
    let ids = [];
    if (addSpecial) ids.push(this.token2id["<CLS>"]);
    const tokens = text.match(this.tokenRegex) || [];
    tokens.forEach(tok => {
      ids.push(this.token2id[tok] ?? this.token2id["<UNK>"]);
    });
    if (addSpecial) ids.push(this.token2id["<SEP>"]);
    return ids;
  }

  decode(ids) {
    return ids
      .map(id => this.id2token[id] || "<UNK>")
      .filter(tok => !this.specialTokens.includes(tok))
      .join(" ");
  }

  toJSON() {
    return JSON.stringify({
      token2id: this.token2id,
      id2token: this.id2token,
      specialTokens: this.specialTokens
    }, null, 2);
  }
}

module.exports = Tokenizer;
