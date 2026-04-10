// Basic CLI Calculator — REQ-001
// Run: node demos/calculator.js

const readline = require('readline');

// ---------------------------------------------------------------------------
// TASK-001: Tokenizer + Recursive Descent Parser
// ---------------------------------------------------------------------------

function tokenize(input) {
  const tokens = [];
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if (' \t'.includes(ch)) { i++; continue; }
    if (ch === '(') { tokens.push({ type: 'LPAREN' }); i++; continue; }
    if (ch === ')') { tokens.push({ type: 'RPAREN' }); i++; continue; }
    if ('+-*/'.includes(ch)) { tokens.push({ type: 'OP', value: ch }); i++; continue; }
    if (ch >= '0' && ch <= '9' || ch === '.') {
      let num = '';
      while (i < input.length && (input[i] >= '0' && input[i] <= '9' || input[i] === '.')) {
        num += input[i++];
      }
      tokens.push({ type: 'NUMBER', value: parseFloat(num) });
      continue;
    }
    throw new Error(`Unexpected character: "${ch}"`);
  }
  return tokens;
}

function evaluate(input) {
  const tokens = tokenize(input);
  let pos = 0;

  function peek() { return tokens[pos]; }
  function consume() { return tokens[pos++]; }

  function parseExpression() {
    let left = parseTerm();
    while (peek() && peek().type === 'OP' && '+-'.includes(peek().value)) {
      const op = consume().value;
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm() {
    let left = parseFactor();
    while (peek() && peek().type === 'OP' && '*/'.includes(peek().value)) {
      const op = consume().value;
      const right = parseFactor();
      if (op === '/' && right === 0) throw new Error('Division by zero');
      left = op === '*' ? left * right : left / right;
    }
    return left;
  }

  function parseFactor() {
    const token = peek();
    if (!token) throw new Error('Unexpected end of expression');

    // Unary minus
    if (token.type === 'OP' && token.value === '-') {
      consume();
      return -parseFactor();
    }

    // Parenthesised expression
    if (token.type === 'LPAREN') {
      consume();
      const val = parseExpression();
      if (!peek() || peek().type !== 'RPAREN') throw new Error('Missing closing parenthesis');
      consume();
      return val;
    }

    // Number
    if (token.type === 'NUMBER') {
      consume();
      return token.value;
    }

    throw new Error(`Unexpected token: "${token.value ?? token.type}"`);
  }

  const result = parseExpression();
  if (pos < tokens.length) throw new Error(`Unexpected token: "${tokens[pos].value ?? tokens[pos].type}"`);
  return result;
}

// ---------------------------------------------------------------------------
// TASK-002: REPL loop
// ---------------------------------------------------------------------------

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

console.log('Basic Calculator (q to quit)');

function prompt() { rl.question('> ', handleLine); }

function handleLine(line) {
  const input = line.trim();
  if (input === '') { prompt(); return; }
  if (input.toLowerCase() === 'q' || input.toLowerCase() === 'quit') {
    console.log('Bye!');
    rl.close();
    return;
  }
  try {
    const result = evaluate(input);
    console.log(result);
  } catch (err) {
    console.log(`Error: ${err.message}`);
  }
  prompt();
}

rl.on('close', () => process.exit(0));
prompt();
