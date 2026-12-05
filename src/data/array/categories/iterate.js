// Iterating / looping over arrays (JS) and lists (Python)

export default {
  js: [
    {
      id: 'for-classic',
      name: 'for (let i = 0; …)',
      syntax: 'for (let i = 0; i < arr.length; i++) { ... }\nfor (let i = arr.length - 1; i >= 0; i--) { ... }   // backwards\nfor (let i = 0; i < arr.length; i += 2) { ... }     // custom step',
      summary:
        'The classic C-style loop. You manage a counter yourself: start value, condition and step. It gives you full control over the index, direction and step size.',
      returns: 'Nothing (it is a statement). Does not change the array unless your loop body does.',
      tip: 'for (let i = 0; i < arr.length; i++) ≈ Python for i in range(len(lst)).',
      equivalent: { lang: 'python', id: 'range-len', label: 'for i in range(len(lst))' },
      args: [
        {
          name: 'initialization (let i = 0)',
          type: 'statement',
          optional: true,
          desc: 'Runs once before the loop starts. Use let (not var) so each iteration gets its own i — important for closures.',
          examples: [
            { code: "const a = ['x', 'y', 'z'];\nfor (let i = 0; i < a.length; i++) console.log(i, a[i]);", output: '0 x\n1 y\n2 z' },
            { code: 'for (let i = 1; i < 4; i++) console.log(i);', output: '1\n2\n3', note: 'Start anywhere' },
            { code: 'const fns = [];\nfor (var i = 0; i < 3; i++) fns.push(() => i);\nfns.map(f => f());', output: '[3, 3, 3]', note: 'var is shared by all iterations — a classic bug' },
            { code: 'const fns = [];\nfor (let i = 0; i < 3; i++) fns.push(() => i);\nfns.map(f => f());', output: '[0, 1, 2]', note: 'let creates a fresh i per iteration' },
          ],
        },
        {
          name: 'condition (i < arr.length)',
          type: 'expression',
          optional: true,
          desc: 'Checked BEFORE each iteration; the loop stops when it is falsy. If omitted, the loop runs forever (until break).',
          examples: [
            { code: 'const a = [10, 20];\nfor (let i = 0; i < a.length; i++) console.log(a[i]);', output: '10\n20' },
            { code: 'const a = [10, 20];\nfor (let i = 0; i <= a.length; i++) console.log(a[i]);', output: '10\n20\nundefined', note: 'Off-by-one: <= reads past the end (no error!)' },
            { code: 'for (let i = 0; ; i++) { if (i === 2) break; console.log(i); }', output: '0\n1', note: 'No condition → need break' },
          ],
        },
        {
          name: 'update (i++)',
          type: 'expression',
          optional: true,
          desc: 'Runs AFTER each iteration. Change it to go backwards or skip items.',
          examples: [
            { code: "const a = ['a', 'b', 'c'];\nfor (let i = a.length - 1; i >= 0; i--) console.log(a[i]);", output: 'c\nb\na', note: 'Backwards' },
            { code: 'const a = [0, 1, 2, 3, 4, 5];\nfor (let i = 0; i < a.length; i += 2) console.log(a[i]);', output: '0\n2\n4', note: 'Every second item' },
            { code: 'for (let i = 0; i < 3; ) { console.log(i); i++; }', output: '0\n1\n2', note: 'Update can live inside the body' },
          ],
        },
      ],
      examples: [
        {
          title: 'Remove items safely while looping (go backwards)',
          code: 'const a = [1, 2, 2, 3];\nfor (let i = a.length - 1; i >= 0; i--) {\n  if (a[i] === 2) a.splice(i, 1);\n}\nconsole.log(a);',
          output: '[1, 3]',
        },
        {
          title: 'Compare neighbours',
          code: 'const t = [3, 5, 4, 8];\nfor (let i = 1; i < t.length; i++) {\n  console.log(t[i] - t[i - 1]);\n}',
          output: '2\n-1\n4',
        },
      ],
      gotchas: [
        'Off-by-one errors: use i < arr.length, not i <= arr.length.',
        'Removing items while looping forwards skips elements — loop backwards or use filter().',
        'Use let, not var, for the counter.',
      ],
    },
    {
      id: 'for-of',
      name: 'for...of',
      syntax: 'for (const item of arr) { ... }\nfor (let item of arr) { ... }\nfor (const [i, item] of arr.entries()) { ... }',
      summary:
        'Loops over the VALUES of any iterable (arrays, strings, Maps, Sets, generators…). This is the modern, recommended way to loop over an array when you just need each item.',
      returns: 'Nothing (it is a statement).',
      tip: 'for (const x of arr) ≈ Python for x in lst. Remember: "of" for values, NOT "in"!',
      equivalent: { lang: 'python', id: 'for-in', label: 'for x in lst' },
      args: [
        {
          name: 'variable (const item)',
          type: 'declaration or destructuring pattern',
          optional: false,
          desc: 'Receives each value in turn. Use const unless you reassign it inside the loop. Can be a destructuring pattern.',
          examples: [
            { code: "for (const fruit of ['apple', 'kiwi']) console.log(fruit);", output: 'apple\nkiwi' },
            { code: 'for (const [x, y] of [[1, 2], [3, 4]]) console.log(x + y);', output: '3\n7', note: 'Destructure nested arrays' },
            { code: "for (const { name } of [{ name: 'Ann' }, { name: 'Bo' }]) console.log(name);", output: 'Ann\nBo', note: 'Destructure objects' },
            { code: 'const a = [1, 2];\nfor (let x of a) x *= 10;\nconsole.log(a);', output: '[1, 2]', note: 'Reassigning the variable does NOT change the array' },
          ],
        },
        {
          name: 'iterable (arr)',
          type: 'iterable (Array, String, Map, Set, arguments, NodeList, generator…)',
          optional: false,
          desc: 'Anything with a [Symbol.iterator] method. Plain objects are NOT iterable.',
          examples: [
            { code: "for (const ch of 'hi') console.log(ch);", output: 'h\ni', note: 'Strings iterate characters' },
            { code: 'for (const x of new Set([1, 1, 2])) console.log(x);', output: '1\n2' },
            { code: 'for (const x of [1, , 3]) console.log(x);', output: '1\nundefined\n3', note: 'Holes are visited as undefined (forEach skips them)' },
            { code: 'for (const x of { a: 1 }) console.log(x);', output: 'TypeError: {(intermediate value)} is not iterable', note: 'Plain objects are not iterable — use Object.values() / Object.entries()' },
          ],
        },
      ],
      examples: [
        {
          title: 'Stop early with break',
          code: 'for (const n of [3, 8, 12, 5]) {\n  if (n > 10) break;\n  console.log(n);\n}',
          output: '3\n8',
        },
        {
          title: 'Skip with continue',
          code: 'for (const n of [1, 2, 3, 4]) {\n  if (n % 2) continue;\n  console.log(n);\n}',
          output: '2\n4',
        },
        {
          title: 'Works with await',
          code: 'for (const url of urls) {\n  const res = await fetch(url);  // one at a time, in order\n  console.log(res.status);\n}',
          output: '200\n200',
        },
      ],
      gotchas: [
        'for...of gives VALUES, for...in gives KEYS (as strings). Mixing them up is very common.',
        'You do not get the index — use arr.entries() if you need it.',
        'Unlike forEach, for...of supports break, continue, return and await.',
      ],
    },
    {
      id: 'for-each',
      name: 'forEach()',
      syntax: 'arr.forEach(callbackFn)\narr.forEach(callbackFn, thisArg)\n// callbackFn(element, index, array)',
      summary:
        'Calls a function once for every item in the array, in order. Handy for side effects (logging, updating the DOM). It cannot be stopped early.',
      returns: 'undefined — always. It does not build a new array (use map() for that). Does not mutate the array by itself.',
      tip: 'forEach ≈ Python for x in lst (Python has no forEach method — just use a loop).',
      equivalent: { lang: 'python', id: 'for-in', label: 'for x in lst' },
      args: [
        {
          name: 'callbackFn',
          type: 'function (element, index, array) => void',
          optional: false,
          desc: 'Called for each existing element. Receives element, index and the array itself. Its return value is ignored.',
          examples: [
            { code: "['a', 'b'].forEach(x => console.log(x));", output: 'a\nb', note: 'Only element' },
            { code: "['a', 'b'].forEach((x, i) => console.log(i, x));", output: '0 a\n1 b', note: 'element + index' },
            { code: '[1, 2].forEach((x, i, arr) => console.log(arr.length));', output: '2\n2', note: 'Third arg is the whole array' },
            { code: '[1, , 3].forEach(x => console.log(x));', output: '1\n3', note: 'Holes are SKIPPED' },
            { code: '[1, 2].forEach();', output: 'TypeError: undefined is not a function', note: 'Callback is required' },
          ],
        },
        {
          name: 'element',
          type: 'any',
          optional: false,
          desc: 'The current item (1st callback parameter).',
          examples: [
            { code: '[5, 6].forEach(el => console.log(el * 2));', output: '10\n12' },
            { code: 'const a = [1, 2];\na.forEach(el => { el = 0; });\nconsole.log(a);', output: '[1, 2]', note: 'Reassigning el does not change the array' },
            { code: 'const users = [{ n: 1 }];\nusers.forEach(u => { u.n = 99; });\nconsole.log(users);', output: '[{ n: 99 }]', note: 'But mutating an object element does' },
          ],
        },
        {
          name: 'index',
          type: 'number',
          optional: true,
          desc: 'Index of the current item (2nd callback parameter).',
          examples: [
            { code: "['x', 'y'].forEach((_, i) => console.log(i));", output: '0\n1', note: '_ = "I don\'t need this"' },
            { code: 'const a = [1, 2, 3];\na.forEach((x, i) => { a[i] = x * 10; });\nconsole.log(a);', output: '[10, 20, 30]', note: 'Use index to modify in place' },
          ],
        },
        {
          name: 'array',
          type: 'Array',
          optional: true,
          desc: 'The array forEach was called on (3rd callback parameter). Useful in chained calls where you have no variable name.',
          examples: [
            { code: '[1, 2, 3].forEach((x, i, arr) => console.log(x === arr[arr.length - 1]));', output: 'false\nfalse\ntrue', note: 'Is this the last item?' },
            { code: '[1, 2].map(x => x * 2).forEach((x, i, arr) => console.log(arr));', output: '[2, 4]\n[2, 4]' },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          default: 'undefined',
          desc: 'Value used as `this` inside a regular function callback. Ignored by arrow functions (they keep the outer `this`).',
          examples: [
            { code: 'const ctx = { factor: 3 };\n[1, 2].forEach(function (x) { console.log(x * this.factor); }, ctx);', output: '3\n6' },
            { code: 'const ctx = { factor: 3 };\n[1, 2].forEach(x => console.log(x * this.factor), ctx);', output: 'NaN\nNaN', note: 'Arrow function ignores thisArg (this.factor is undefined)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Sum with a side effect',
          code: 'let total = 0;\n[4, 5, 6].forEach(n => { total += n; });\nconsole.log(total);',
          output: '15',
        },
        {
          title: '"continue" = return inside the callback',
          code: '[1, 2, 3].forEach(n => {\n  if (n === 2) return;\n  console.log(n);\n});',
          output: '1\n3',
        },
      ],
      gotchas: [
        'You cannot break out of forEach. `break` inside the callback is a SyntaxError: Illegal break statement. Use for...of, some() or every() instead.',
        'forEach always returns undefined, so const x = arr.forEach(...) is always undefined, and you cannot chain after it.',
        'forEach does NOT wait for async callbacks: arr.forEach(async x => await ...) fires them all at once. Use for...of with await.',
      ],
    },
    {
      id: 'for-in',
      name: 'for...in (avoid for arrays)',
      syntax: 'for (const key in arr) { ... }   // key is a STRING index',
      summary:
        'Loops over the enumerable property KEYS of an object. On arrays it yields the indexes as strings — plus any extra or inherited properties. It is meant for plain objects, not arrays.',
      returns: 'Nothing (it is a statement).',
      tip: 'Python "for x in" ≠ JS "for...in"! JS for...in gives string indexes; use for...of for values.',
      equivalent: { lang: 'python', id: 'range-len', label: 'for i in range(len(lst))' },
      args: [
        {
          name: 'key',
          type: 'string',
          optional: false,
          desc: 'Each enumerable property name. For arrays: "0", "1", "2"… as STRINGS, not numbers.',
          examples: [
            { code: "for (const k in ['a', 'b']) console.log(k, typeof k);", output: '0 string\n1 string' },
            { code: "for (const k in ['a', 'b']) console.log(k + 1);", output: '01\n11', note: 'String concatenation, not addition!' },
            { code: "for (const k in ['a', 'b']) console.log(['a', 'b'][k]);", output: 'a\nb', note: 'Indexing with a string key still works' },
          ],
        },
        {
          name: 'object (arr)',
          type: 'object / Array',
          optional: false,
          desc: 'The object whose keys you visit. Extra properties and inherited enumerable properties are included; holes are skipped.',
          examples: [
            { code: "const a = [1, 2];\na.extra = 'oops';\nfor (const k in a) console.log(k);", output: '0\n1\nextra', note: 'Non-index properties show up' },
            { code: 'Array.prototype.bad = 1;\nfor (const k in [7]) console.log(k);', output: '0\nbad', note: 'Inherited enumerable props show up too' },
            { code: 'for (const k in [1, , 3]) console.log(k);', output: '0\n2', note: 'Holes skipped' },
            { code: "for (const k in { x: 1, y: 2 }) console.log(k);", output: 'x\ny', note: 'This is what for...in is actually for' },
          ],
        },
      ],
      examples: [
        {
          title: 'The common mistake',
          code: "const colors = ['red', 'green'];\nfor (const c in colors) console.log(c);   // expected names…",
          output: '0\n1',
        },
      ],
      gotchas: [
        'Keys are strings: "1" + 1 === "11".',
        'Picks up non-index and inherited enumerable properties.',
        'Use for...of (values), arr.entries() (index + value) or a classic for loop instead.',
      ],
    },
    {
      id: 'entries',
      name: 'entries()',
      syntax: 'arr.entries()\nfor (const [index, value] of arr.entries()) { ... }',
      summary:
        'Returns an iterator of [index, value] pairs. Combined with for...of and destructuring it gives you both the index and the value in a clean loop.',
      returns: 'A NEW Array Iterator of [index, value] pairs. Does not mutate the array.',
      tip: 'for (const [i, x] of arr.entries()) ≈ Python for i, x in enumerate(lst).',
      equivalent: { lang: 'python', id: 'enumerate', label: 'enumerate()' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'entries() takes no arguments. There is no "start" option like Python enumerate — add 1 yourself.',
          examples: [
            { code: "for (const [i, v] of ['a', 'b'].entries()) console.log(i, v);", output: '0 a\n1 b' },
            { code: "[...['a', 'b'].entries()]", output: "[[0, 'a'], [1, 'b']]", note: 'Spread to see all pairs' },
            { code: "['a', 'b'].entries()", output: 'Object [Array Iterator] {}', note: 'It is a lazy iterator, not an array' },
            { code: "for (const [i, v] of ['a', 'b'].entries()) console.log(`${i + 1}. ${v}`);", output: '1. a\n2. b', note: 'Start counting at 1' },
            { code: '[...[1, , 3].entries()]', output: '[[0, 1], [1, undefined], [2, 3]]', note: 'Holes become undefined' },
          ],
        },
      ],
      examples: [
        {
          title: 'Numbered list',
          code: "const tasks = ['wash', 'cook'];\nfor (const [i, t] of tasks.entries()) {\n  console.log(`#${i}: ${t}`);\n}",
          output: '#0: wash\n#1: cook',
        },
        {
          title: 'Iterator is consumed once',
          code: 'const it = [1, 2].entries();\nconsole.log([...it]);\nconsole.log([...it]);',
          output: '[[0, 1], [1, 2]]\n[]',
        },
      ],
      gotchas: [
        'Do not forget the brackets when destructuring: for (const i, v of …) is a SyntaxError; write [i, v].',
        'The iterator can only be used once.',
        'Object.entries(arr) also works but gives STRING indexes: [["0", "a"], …].',
      ],
    },
    {
      id: 'keys',
      name: 'keys()',
      syntax: 'arr.keys()\nfor (const i of arr.keys()) { ... }',
      summary: 'Returns an iterator of the array indexes (as numbers), including indexes of holes.',
      returns: 'A NEW Array Iterator of numbers 0 … length-1. Does not mutate the array.',
      tip: 'arr.keys() ≈ Python range(len(lst)).',
      equivalent: { lang: 'python', id: 'range-len', label: 'range(len(lst))' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Takes no arguments.',
          examples: [
            { code: "[...['a', 'b', 'c'].keys()]", output: '[0, 1, 2]' },
            { code: '[...[1, , 3].keys()]', output: '[0, 1, 2]', note: 'Includes holes (Object.keys would give ["0", "2"])' },
            { code: 'for (const i of [9, 9].keys()) console.log(typeof i);', output: 'number\nnumber', note: 'Numbers, unlike for...in' },
            { code: '[...Array(3).keys()]', output: '[0, 1, 2]', note: 'Popular trick: a quick range(3)' },
          ],
        },
      ],
      examples: [
        { title: 'Make a range', code: 'const range = n => [...Array(n).keys()];\nrange(5);', output: '[0, 1, 2, 3, 4]' },
      ],
      gotchas: ['Object.keys(arr) is different: it returns STRING keys and skips holes.'],
    },
    {
      id: 'values',
      name: 'values()',
      syntax: 'arr.values()\narr[Symbol.iterator]()   // same thing',
      summary: 'Returns an iterator of the values. for...of uses this behind the scenes, so you rarely call it directly — useful when you need to step manually with next().',
      returns: 'A NEW Array Iterator of the values. Does not mutate the array.',
      tip: 'arr.values() + it.next() ≈ Python iter(lst) + next(it).',
      equivalent: { lang: 'python', id: 'iter-next', label: 'iter() / next()' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Takes no arguments. Call .next() on the result to get { value, done } objects.',
          examples: [
            { code: "const it = ['a', 'b'].values();\nconsole.log(it.next());\nconsole.log(it.next());\nconsole.log(it.next());", output: "{ value: 'a', done: false }\n{ value: 'b', done: false }\n{ value: undefined, done: true }", note: 'No error at the end — just done: true' },
            { code: '[...[1, 2].values()]', output: '[1, 2]' },
            { code: 'for (const v of [1, 2].values()) console.log(v);', output: '1\n2', note: 'Same as for (const v of arr)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Take the first item, loop over the rest',
          code: "const it = ['header', 'r1', 'r2'].values();\nconst head = it.next().value;\nfor (const row of it) console.log(head, row);",
          output: 'header r1\nheader r2',
        },
        {
          title: 'Iterator helpers (ES2025, Node 22+)',
          code: '[1, 2, 3, 4].values().filter(x => x % 2 === 0).map(x => x * 10).toArray();',
          output: '[20, 40]',
        },
      ],
      gotchas: ['The iterator is live: if you push to the array before finishing, new items are visited too.'],
    },
    {
      id: 'while',
      name: 'while / do...while',
      syntax: 'while (condition) { ... }\ndo { ... } while (condition);',
      summary:
        'Repeats while a condition is truthy. Use it when you do not know in advance how many iterations you need (e.g. processing a queue). do...while always runs at least once.',
      returns: 'Nothing (it is a statement).',
      tip: 'while ≈ Python while. Python has no do...while (use while True + break).',
      equivalent: { lang: 'python', id: 'while', label: 'while loop' },
      args: [
        {
          name: 'condition',
          type: 'expression',
          optional: false,
          desc: 'Checked before each iteration (while) or after each iteration (do...while). Any truthy/falsy value works.',
          examples: [
            { code: 'const stack = [1, 2, 3];\nwhile (stack.length) console.log(stack.pop());', output: '3\n2\n1', note: '0 length is falsy → stops' },
            { code: 'let i = 0;\nwhile (i < 0) i++;\nconsole.log(i);', output: '0', note: 'Condition false at start → body never runs' },
            { code: 'let i = 0;\ndo { i++; } while (i < 0);\nconsole.log(i);', output: '1', note: 'do...while runs at least once' },
            { code: 'const q = [1, 2];\nlet x;\nwhile ((x = q.shift()) !== undefined) console.log(x);', output: '1\n2', note: 'Assign-and-test pattern' },
          ],
        },
      ],
      examples: [
        {
          title: 'Process a queue (BFS style)',
          code: "const queue = ['a'];\nconst seen = [];\nwhile (queue.length > 0) {\n  const node = queue.shift();\n  seen.push(node);\n  if (node === 'a') queue.push('b', 'c');\n}\nconsole.log(seen);",
          output: "['a', 'b', 'c']",
        },
      ],
      gotchas: [
        'Forgetting to change the condition (e.g. i++) causes an infinite loop that freezes the tab.',
        'while (arr.length) is fine, but while (arr) is ALWAYS true — even [] is truthy in JS!',
      ],
    },
    {
      id: 'break-continue',
      name: 'break / continue / labels',
      syntax: 'break;            // exit the loop\ncontinue;         // skip to next iteration\nouter: for (...) { for (...) { break outer; } }',
      summary:
        'break leaves the nearest loop immediately; continue skips the rest of the current iteration. Labels let you break/continue an OUTER loop. They work in for, for...of, for...in, while — but NOT inside forEach/map callbacks.',
      returns: 'Nothing (control-flow statements).',
      tip: 'Same keywords in Python. Python has no labels, but has for...else.',
      equivalent: { lang: 'python', id: 'break-continue', label: 'break / continue / else' },
      args: [
        {
          name: 'label',
          type: 'identifier',
          optional: true,
          desc: 'Optional name of an enclosing labeled loop. Without it, the innermost loop is affected.',
          examples: [
            { code: 'for (const n of [1, 2, 3, 4]) {\n  if (n === 3) break;\n  console.log(n);\n}', output: '1\n2' },
            { code: 'for (const n of [1, 2, 3, 4]) {\n  if (n === 3) continue;\n  console.log(n);\n}', output: '1\n2\n4' },
            { code: 'outer: for (const r of [[1, 2], [3, 4]]) {\n  for (const x of r) {\n    if (x === 2) break outer;\n    console.log(x);\n  }\n}', output: '1', note: 'Breaks BOTH loops' },
            { code: '[1, 2].forEach(x => { if (x) break; });', output: 'SyntaxError: Illegal break statement', note: 'Not allowed in callbacks' },
          ],
        },
      ],
      examples: [
        {
          title: 'Find-like early exit without find()',
          code: 'let found = null;\nfor (const u of [{ id: 1 }, { id: 2 }]) {\n  if (u.id === 2) { found = u; break; }\n}\nconsole.log(found);',
          output: '{ id: 2 }',
        },
      ],
      gotchas: [
        'In forEach use return to "continue"; to "break", switch to for...of, or use some()/every()/find() which stop early.',
        'JS has no for...else — use a flag variable or find()/some().',
      ],
    },
  ],

  python: [
    {
      id: 'for-in',
      name: 'for x in lst',
      syntax: 'for item in lst:\n    ...\nfor a, b in pairs:   # unpacking\n    ...',
      summary:
        "Python's only kind of for loop: it visits each item of any iterable, in order. There is no counter to manage.",
      returns: 'Nothing (it is a statement). The loop variable still exists after the loop with the last value.',
      tip: 'for x in lst ≈ JS for (const x of arr). Python "in" = JS "of"!',
      equivalent: { lang: 'js', id: 'for-of', label: 'for...of' },
      args: [
        {
          name: 'target (item)',
          type: 'name or unpacking pattern',
          optional: false,
          desc: 'Receives each item. Can unpack tuples/lists: for a, b in ...',
          examples: [
            { code: "for fruit in ['apple', 'kiwi']:\n    print(fruit)", output: 'apple\nkiwi' },
            { code: 'for x, y in [(1, 2), (3, 4)]:\n    print(x + y)', output: '3\n7', note: 'Tuple unpacking' },
            { code: 'for x, y in [(1, 2, 3)]:\n    pass', output: 'ValueError: too many values to unpack (expected 2)' },
            { code: 'a = [1, 2]\nfor x in a:\n    x *= 10\nprint(a)', output: '[1, 2]', note: 'Rebinding x does NOT change the list' },
            { code: 'for x in [1, 2, 3]:\n    pass\nprint(x)', output: '3', note: 'Variable leaks out of the loop' },
          ],
        },
        {
          name: 'iterable (lst)',
          type: 'iterable (list, str, tuple, dict, set, range, file, generator…)',
          optional: false,
          desc: 'Any iterable. A dict yields its keys.',
          examples: [
            { code: "for ch in 'hi':\n    print(ch)", output: 'h\ni' },
            { code: "for k in {'a': 1, 'b': 2}:\n    print(k)", output: 'a\nb', note: 'Dict → keys' },
            { code: "for k, v in {'a': 1}.items():\n    print(k, v)", output: 'a 1' },
            { code: 'for x in 5:\n    pass', output: "TypeError: 'int' object is not iterable", note: 'Use range(5)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Modify items in place → use a comprehension or enumerate',
          code: 'nums = [1, 2, 3]\nnums[:] = [n * 2 for n in nums]\nprint(nums)',
          output: '[2, 4, 6]',
        },
        {
          title: 'Loop over a copy when removing',
          code: 'a = [1, 2, 2, 3]\nfor x in a[:]:\n    if x == 2:\n        a.remove(x)\nprint(a)',
          output: '[1, 3]',
        },
      ],
      gotchas: [
        'Removing items from a list while looping over it skips elements: for x in a: a.remove(x) leaves half the items. Loop over a copy (a[:]) or build a new list.',
        'Python has no forEach method — the for loop IS the idiom.',
      ],
    },
    {
      id: 'enumerate',
      name: 'enumerate()',
      syntax: 'enumerate(iterable)\nenumerate(iterable, start=0)\nfor i, item in enumerate(lst): ...',
      summary: 'Wraps an iterable so each step gives you a (index, item) tuple. The Pythonic way to get the index in a loop.',
      returns: 'A NEW lazy enumerate object (iterator) of (index, item) tuples. Does not change the list.',
      tip: 'for i, x in enumerate(lst) ≈ JS for (const [i, x] of arr.entries()).',
      equivalent: { lang: 'js', id: 'entries', label: 'entries()' },
      args: [
        {
          name: 'iterable',
          type: 'iterable',
          optional: false,
          desc: 'What to number.',
          examples: [
            { code: "for i, v in enumerate(['a', 'b']):\n    print(i, v)", output: '0 a\n1 b' },
            { code: "list(enumerate('hi'))", output: "[(0, 'h'), (1, 'i')]" },
            { code: "enumerate(['a'])", output: '<enumerate object at 0x7f...>', note: 'Lazy — wrap in list() to see it' },
            { code: 'enumerate(5)', output: "TypeError: 'int' object is not iterable" },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Number for the first item. Only changes the counter, NOT which items are visited.',
          examples: [
            { code: "for n, v in enumerate(['a', 'b'], start=1):\n    print(n, v)", output: '1 a\n2 b', note: 'Human-friendly numbering' },
            { code: "list(enumerate(['a', 'b'], 10))", output: "[(10, 'a'), (11, 'b')]", note: 'Can be passed positionally' },
            { code: "list(enumerate(['a', 'b'], -1))", output: "[(-1, 'a'), (0, 'b')]", note: 'Negative is allowed' },
            { code: "list(enumerate(['a'], 1.5))", output: "TypeError: 'float' object cannot be interpreted as an integer" },
          ],
        },
      ],
      examples: [
        {
          title: 'Change items in place by index',
          code: 'nums = [1, 2, 3]\nfor i, n in enumerate(nums):\n    nums[i] = n * 10\nprint(nums)',
          output: '[10, 20, 30]',
        },
        {
          title: 'Find all positions of a value',
          code: "s = ['x', 'y', 'x']\nprint([i for i, v in enumerate(s) if v == 'x'])",
          output: '[0, 2]',
        },
      ],
      gotchas: [
        'start=1 does not skip the first item; to skip use enumerate(lst[1:], start=1).',
        'Forgetting to unpack: for x in enumerate(lst) gives tuples like (0, "a").',
      ],
    },
    {
      id: 'zip',
      name: 'zip()',
      syntax: 'zip(*iterables)\nzip(*iterables, strict=False)\nfor a, b in zip(xs, ys): ...',
      summary:
        'Walks several iterables in parallel, giving a tuple with one item from each. Stops at the SHORTEST one unless strict=True.',
      returns: 'A NEW lazy zip object (iterator) of tuples. Does not change the inputs.',
      tip: 'JS has no built-in zip: use xs.map((x, i) => [x, ys[i]]) or a classic for loop.',
      equivalent: null,
      args: [
        {
          name: '*iterables',
          type: 'zero or more iterables',
          optional: true,
          desc: 'The iterables to combine. Zero → empty; one → 1-tuples.',
          examples: [
            { code: "for name, age in zip(['Ann', 'Bo'], [30, 25]):\n    print(name, age)", output: 'Ann 30\nBo 25' },
            { code: "list(zip([1, 2, 3], 'ab'))", output: "[(1, 'a'), (2, 'b')]", note: 'Shortest wins; 3 is silently dropped' },
            { code: 'list(zip([1, 2], [3, 4], [5, 6]))', output: '[(1, 3, 5), (2, 4, 6)]', note: 'Any number of iterables' },
            { code: 'list(zip())', output: '[]' },
            { code: 'list(zip(*[(1, 3), (2, 4)]))', output: '[(1, 2), (3, 4)]', note: 'Unzip / transpose with *' },
          ],
        },
        {
          name: 'strict',
          type: 'bool (keyword-only)',
          optional: true,
          default: 'False',
          desc: 'If True, raises ValueError when the iterables have different lengths (Python 3.10+).',
          examples: [
            { code: 'list(zip([1, 2], [3, 4], strict=True))', output: '[(1, 3), (2, 4)]' },
            { code: 'list(zip([1, 2, 3], [4, 5], strict=True))', output: 'ValueError: zip() argument 2 is shorter than argument 1' },
            { code: 'list(zip([1], [4, 5], strict=True))', output: 'ValueError: zip() argument 2 is longer than argument 1' },
          ],
        },
      ],
      examples: [
        { title: 'Build a dict from two lists', code: "keys = ['a', 'b']\nvals = [1, 2]\nprint(dict(zip(keys, vals)))", output: "{'a': 1, 'b': 2}" },
        { title: 'Pairwise neighbours', code: 't = [3, 5, 4, 8]\nprint([b - a for a, b in zip(t, t[1:])])', output: '[2, -1, 4]' },
        { title: 'Pad the shorter one', code: "from itertools import zip_longest\nprint(list(zip_longest([1, 2, 3], 'ab', fillvalue='-')))", output: "[(1, 'a'), (2, 'b'), (3, '-')]" },
      ],
      gotchas: [
        'Silent truncation hides bugs — use strict=True when lengths must match.',
        'zip returns a one-shot iterator: after list(z) once, list(z) again is [].',
      ],
    },
    {
      id: 'range-len',
      name: 'for i in range(len(lst))',
      syntax: 'for i in range(len(lst)): ...\nrange(stop)\nrange(start, stop)\nrange(start, stop, step)',
      summary:
        'Loops over index numbers instead of items. range() generates integers lazily; stop is EXCLUDED. Prefer enumerate() when you need both index and item.',
      returns: 'range() returns a NEW lazy, immutable range object. The loop itself returns nothing.',
      tip: 'range(len(lst)) ≈ JS for (let i = 0; i < arr.length; i++).',
      equivalent: { lang: 'js', id: 'for-classic', label: 'for (let i = 0; …)' },
      args: [
        {
          name: 'stop',
          type: 'int',
          optional: false,
          desc: 'End value — NOT included. With one argument, counting starts at 0.',
          examples: [
            { code: "a = ['x', 'y', 'z']\nfor i in range(len(a)):\n    print(i, a[i])", output: '0 x\n1 y\n2 z' },
            { code: 'list(range(0))', output: '[]', note: 'Empty — loop body never runs' },
            { code: 'list(range(-3))', output: '[]', note: 'Negative stop with default step → empty' },
            { code: 'range(2.5)', output: "TypeError: 'float' object cannot be interpreted as an integer" },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'First value (included). Only allowed when stop is given too.',
          examples: [
            { code: 'list(range(1, 4))', output: '[1, 2, 3]' },
            { code: 't = [3, 5, 4]\nfor i in range(1, len(t)):\n    print(t[i] - t[i - 1])', output: '2\n-1', note: 'Start at 1 to compare with previous' },
            { code: 'list(range(5, 2))', output: '[]', note: 'start > stop with positive step → empty' },
          ],
        },
        {
          name: 'step',
          type: 'int (not 0)',
          optional: true,
          default: '1',
          desc: 'Increment between values. Negative counts down.',
          examples: [
            { code: 'list(range(0, 10, 3))', output: '[0, 3, 6, 9]' },
            { code: "a = ['a', 'b', 'c']\nfor i in range(len(a) - 1, -1, -1):\n    print(a[i])", output: 'c\nb\na', note: 'Backwards (stop -1 so index 0 is included)' },
            { code: 'range(0, 5, 0)', output: 'ValueError: range() arg 3 must not be zero' },
          ],
        },
      ],
      examples: [
        {
          title: 'Delete safely by looping backwards',
          code: 'a = [1, 2, 2, 3]\nfor i in range(len(a) - 1, -1, -1):\n    if a[i] == 2:\n        del a[i]\nprint(a)',
          output: '[1, 3]',
        },
      ],
      gotchas: [
        'range(len(lst)) is often considered un-Pythonic — use for x in lst or enumerate(lst) unless you really need only the index.',
        'range(1, 10) stops at 9, not 10.',
      ],
    },
    {
      id: 'while',
      name: 'while loop',
      syntax: 'while condition:\n    ...\nwhile True:   # "do...while" pattern\n    ...\n    if done:\n        break',
      summary: 'Repeats while a condition is truthy. Use it when the number of iterations is not known in advance, like draining a queue.',
      returns: 'Nothing (it is a statement).',
      tip: 'while ≈ JS while. No do...while in Python — use while True + break.',
      equivalent: { lang: 'js', id: 'while', label: 'while / do...while' },
      args: [
        {
          name: 'condition',
          type: 'expression',
          optional: false,
          desc: 'Checked before each iteration. An empty list is falsy, so while lst: loops until it is empty.',
          examples: [
            { code: 'stack = [1, 2, 3]\nwhile stack:\n    print(stack.pop())', output: '3\n2\n1', note: '[] is falsy in Python (unlike JS!)' },
            { code: 'i = 0\nwhile i < 0:\n    i += 1\nprint(i)', output: '0', note: 'Body may never run' },
            { code: 'i = 0\nwhile True:\n    i += 1\n    if i >= 1:\n        break\nprint(i)', output: '1', note: 'Runs at least once (do...while style)' },
            { code: 'q = [1, 2]\nwhile (x := q.pop(0) if q else None) is not None:\n    print(x)', output: '1\n2', note: 'Walrus := assign-and-test' },
          ],
        },
      ],
      examples: [
        {
          title: 'Process a queue efficiently with deque',
          code: "from collections import deque\nqueue = deque(['a'])\nseen = []\nwhile queue:\n    node = queue.popleft()\n    seen.append(node)\n    if node == 'a':\n        queue.extend(['b', 'c'])\nprint(seen)",
          output: "['a', 'b', 'c']",
        },
      ],
      gotchas: [
        'Python has no i++ — write i += 1, or you get an infinite loop / SyntaxError.',
        'lst.pop(0) in a loop is O(n) each time; use collections.deque.popleft() for queues.',
      ],
    },
    {
      id: 'iter-next',
      name: 'iter() / next()',
      syntax: 'iter(iterable)\niter(callable, sentinel)\nnext(iterator)\nnext(iterator, default)',
      summary:
        'iter() gets an iterator from an iterable; next() pulls the next item from it. This is what a for loop does behind the scenes. Useful for skipping a header or reading items one by one.',
      returns: 'iter() → a NEW iterator. next() → the next item (advances the iterator; raises StopIteration at the end unless a default is given).',
      tip: 'iter(lst) + next(it) ≈ JS arr.values() + it.next().value. JS gives { done: true } instead of raising.',
      equivalent: { lang: 'js', id: 'values', label: 'values()' },
      args: [
        {
          name: 'iterable (iter)',
          type: 'iterable',
          optional: false,
          desc: 'Object to get an iterator from.',
          examples: [
            { code: 'it = iter([1, 2])\nprint(next(it), next(it))', output: '1 2' },
            { code: 'iter([1, 2])', output: '<list_iterator object at 0x7f...>' },
            { code: 'iter(5)', output: "TypeError: 'int' object is not iterable" },
          ],
        },
        {
          name: 'callable, sentinel (iter)',
          type: 'function, any',
          optional: true,
          desc: 'Two-argument form: calls callable() repeatedly until it returns sentinel.',
          examples: [
            { code: 'data = [3, 2, 1, 0, 5]\nprint(list(iter(data.pop, 1)))', output: '[5, 0]', note: 'pop() until it returns 1' },
            { code: "with open('f.txt') as f:\n    for block in iter(lambda: f.read(4), ''):\n        print(block)", output: '(file printed 4 chars at a time)', note: 'Read until empty string' },
          ],
        },
        {
          name: 'iterator (next)',
          type: 'iterator',
          optional: false,
          desc: 'Must be an iterator, not just an iterable — a list itself does not work with next().',
          examples: [
            { code: "it = iter(['a'])\nprint(next(it))\nprint(next(it))", output: 'a\nStopIteration' },
            { code: 'next([1, 2])', output: "TypeError: 'list' object is not an iterator", note: 'Call iter() first' },
            { code: 'print(next(x for x in [4, 7, 9] if x > 5))', output: '7', note: 'First match from a generator' },
          ],
        },
        {
          name: 'default (next)',
          type: 'any',
          optional: true,
          desc: 'Returned instead of raising StopIteration when the iterator is exhausted.',
          examples: [
            { code: 'it = iter([])\nprint(next(it, None))', output: 'None' },
            { code: "print(next((x for x in [1, 2] if x > 5), 'none'))", output: 'none', note: 'Safe "find" with a fallback' },
          ],
        },
      ],
      examples: [
        {
          title: 'Skip a header row',
          code: "rows = ['name,age', 'Ann,30', 'Bo,25']\nit = iter(rows)\nheader = next(it)\nfor row in it:\n    print(row)",
          output: 'Ann,30\nBo,25',
        },
      ],
      gotchas: [
        'Iterators are one-shot: once exhausted, they stay empty.',
        'Do not call next() on a list directly — wrap it with iter().',
      ],
    },
    {
      id: 'reversed',
      name: 'reversed() loop',
      syntax: 'reversed(sequence)\nfor x in reversed(lst): ...',
      summary: 'Loops over a sequence from the last item to the first, without copying or changing the list.',
      returns: 'A NEW lazy reverse iterator. Does NOT mutate the list (unlike lst.reverse()).',
      tip: 'for x in reversed(lst) ≈ JS for (let i = arr.length - 1; i >= 0; i--) (or for...of arr.toReversed()).',
      equivalent: { lang: 'js', id: 'for-classic', label: 'for (let i = arr.length - 1; …)' },
      args: [
        {
          name: 'sequence',
          type: 'sequence (list, tuple, str, range, dict…) or object with __reversed__',
          optional: false,
          desc: 'Must support len() and indexing (or define __reversed__). Generators and sets are not allowed.',
          examples: [
            { code: "for x in reversed(['a', 'b', 'c']):\n    print(x)", output: 'c\nb\na' },
            { code: 'reversed([1, 2])', output: '<list_reverseiterator object at 0x7f...>', note: 'Lazy — use list() to see it' },
            { code: "list(reversed('abc'))", output: "['c', 'b', 'a']" },
            { code: 'reversed(x for x in [1, 2])', output: "TypeError: 'generator' object is not reversible" },
            { code: 'reversed({1, 2})', output: "TypeError: 'set' object is not reversible" },
          ],
        },
      ],
      examples: [
        { title: 'Index + reverse', code: "a = ['a', 'b', 'c']\nfor i, x in reversed(list(enumerate(a))):\n    print(i, x)", output: '2 c\n1 b\n0 a' },
        { title: 'Original untouched', code: 'a = [1, 2, 3]\nfor _ in reversed(a):\n    pass\nprint(a)', output: '[1, 2, 3]' },
      ],
      gotchas: [
        'reversed(enumerate(a)) fails (enumerate is not reversible) — wrap with list() first.',
        'lst[::-1] also works but makes a full copy; reversed() is lazy.',
      ],
    },
    {
      id: 'break-continue',
      name: 'break / continue / for-else',
      syntax: 'break      # exit the loop\ncontinue   # skip to next iteration\nfor x in lst:\n    ...\nelse:\n    ...    # runs only if the loop did NOT break',
      summary:
        'break exits the innermost loop; continue jumps to the next iteration. Python also allows an else block on for/while loops, which runs only when the loop finished WITHOUT break — perfect for "search, and handle not found".',
      returns: 'Nothing (control-flow statements).',
      tip: 'Same break/continue as JS. for-else has no JS equivalent (use a flag or some()).',
      equivalent: { lang: 'js', id: 'break-continue', label: 'break / continue / labels' },
      args: [
        {
          name: 'break / continue',
          type: 'statement',
          optional: true,
          desc: 'Affect only the innermost loop. Python has no labels.',
          examples: [
            { code: 'for n in [1, 2, 3, 4]:\n    if n == 3:\n        break\n    print(n)', output: '1\n2' },
            { code: 'for n in [1, 2, 3, 4]:\n    if n == 3:\n        continue\n    print(n)', output: '1\n2\n4' },
            { code: 'for r in [[1, 2], [3, 4]]:\n    for x in r:\n        if x == 2:\n            break\n        print(x)', output: '1\n3', note: 'Only the inner loop breaks' },
            { code: 'break', output: "SyntaxError: 'break' outside loop" },
          ],
        },
        {
          name: 'else block',
          type: 'clause',
          optional: true,
          desc: 'Runs when the loop ends normally (including when the iterable was empty). Skipped if break was hit.',
          examples: [
            { code: "for n in [1, 3, 5]:\n    if n % 2 == 0:\n        print('found', n)\n        break\nelse:\n    print('no even number')", output: 'no even number' },
            { code: "for n in [1, 4, 5]:\n    if n % 2 == 0:\n        print('found', n)\n        break\nelse:\n    print('no even number')", output: 'found 4' },
            { code: "for n in []:\n    pass\nelse:\n    print('ran')", output: 'ran', note: 'Empty loop → else still runs' },
          ],
        },
      ],
      examples: [
        {
          title: 'Break out of nested loops (use a function + return)',
          code: 'def find(grid, target):\n    for r, row in enumerate(grid):\n        for c, v in enumerate(row):\n            if v == target:\n                return (r, c)\n    return None\n\nprint(find([[1, 2], [3, 4]], 3))',
          output: '(1, 0)',
        },
      ],
      gotchas: [
        'Think of loop-else as "no break", not as "if the loop was empty".',
        'No labeled break in Python — wrap nested loops in a function and return.',
      ],
    },
  ],
};
