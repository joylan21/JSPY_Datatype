// JavaScript Array — creation methods
// Shape of every method:
// { id, name, syntax, summary, returns, tip, equivalent: { lang, id, label },
//   args: [{ name, type, optional, default, desc, examples: [{ code, output, note }] }],
//   examples: [{ title, code, output }], gotchas: [] }

export const jsCreating = [
  {
    id: 'literal',
    name: '[ ] literal',
    syntax: 'const arr = [item0, item1, ..., itemN];',
    summary:
      'The simplest and most common way to create an array. Write the values between square brackets, separated by commas.',
    returns: 'A new Array containing the given items.',
    tip: 'Same symbol in both languages: [ ] → JS array === Python list.',
    equivalent: { lang: 'python', id: 'literal', label: '[ ] literal' },
    args: [
      {
        name: 'item0 … itemN',
        type: 'any',
        optional: true,
        desc: 'Any values of any type (numbers, strings, objects, other arrays, functions…). Types can be mixed. Zero items gives an empty array.',
        examples: [
          { code: 'const empty = [];', output: '[]', note: 'No items → empty array' },
          { code: 'const nums = [1, 2, 3];', output: '[1, 2, 3]' },
          { code: "const mixed = [1, 'hi', true, null, { a: 1 }];", output: "[1, 'hi', true, null, { a: 1 }]", note: 'Mixed types are allowed' },
          { code: 'const grid = [[1, 2], [3, 4]];', output: '[[1, 2], [3, 4]]', note: 'Nested arrays (2D)' },
        ],
      },
    ],
    examples: [
      { title: 'Trailing comma is allowed', code: 'const a = [1, 2, 3,];\nconsole.log(a.length);', output: '3' },
      { title: 'Using variables', code: 'const x = 10, y = 20;\nconst pts = [x, y, x + y];', output: '[10, 20, 30]' },
    ],
    gotchas: [
      'Double commas create "holes": [1, , 3] has length 3 and index 1 is empty (not undefined). Avoid it.',
      'const only stops re-assignment. You can still push/modify items of a const array.',
    ],
  },
  {
    id: 'constructor',
    name: 'Array() / new Array()',
    syntax: 'new Array(arrayLength)\nnew Array(element0, element1, ..., elementN)\nArray(...)   // same, "new" is optional',
    summary:
      'The Array constructor. Its behaviour changes depending on the arguments: ONE number → creates an empty array of that length; anything else → creates an array of those elements.',
    returns: 'A new Array.',
    tip: 'Confusing! Prefer [ ] or Array.of(). Use Array(n) only together with .fill() or Array.from().',
    equivalent: { lang: 'python', id: 'list-fn', label: 'list()' },
    args: [
      {
        name: 'arrayLength',
        type: 'number (integer 0 … 2³²-1)',
        optional: true,
        desc: 'If the ONLY argument is a number, it becomes the length. The array has that many empty slots (holes), not undefined values.',
        examples: [
          { code: 'new Array(3)', output: '[ <3 empty items> ]', note: 'length 3, but no real values' },
          { code: 'Array(3).length', output: '3' },
          { code: 'new Array(-1)', output: 'RangeError: Invalid array length', note: 'Negative / decimal numbers throw' },
          { code: 'new Array(2.5)', output: 'RangeError: Invalid array length' },
        ],
      },
      {
        name: 'element0 … elementN',
        type: 'any',
        optional: true,
        desc: 'If there are 2+ arguments, OR a single non-number argument, they become the items of the array.',
        examples: [
          { code: 'new Array(1, 2, 3)', output: '[1, 2, 3]' },
          { code: "new Array('3')", output: "['3']", note: 'A single string is an element, not a length' },
          { code: 'Array(7, 8)', output: '[7, 8]' },
          { code: 'new Array()', output: '[]', note: 'No args → empty array' },
        ],
      },
    ],
    examples: [
      { title: 'The classic trap', code: 'Array(3)     // ?\nArray(3, 4)  // ?', output: '[ <3 empty items> ]\n[3, 4]' },
      { title: 'Pre-sized array then fill', code: 'const zeros = new Array(5).fill(0);', output: '[0, 0, 0, 0, 0]' },
    ],
    gotchas: [
      'map/forEach SKIP empty slots: Array(3).map(() => 1) → [ <3 empty items> ]. Use Array.from({ length: 3 }, () => 1) instead.',
    ],
  },
  {
    id: 'of',
    name: 'Array.of()',
    syntax: 'Array.of(element0, element1, ..., elementN)',
    summary:
      'Creates an array from its arguments — ALWAYS as elements. It fixes the confusing single-number case of Array().',
    returns: 'A new Array containing all arguments.',
    tip: '"Array OF these things" — whatever you pass, you get back inside an array.',
    equivalent: { lang: 'python', id: 'literal', label: '[ ] literal' },
    args: [
      {
        name: 'element0 … elementN',
        type: 'any',
        optional: true,
        desc: 'Values that become the array items, in order.',
        examples: [
          { code: 'Array.of(7)', output: '[7]', note: 'Compare: Array(7) → 7 empty slots' },
          { code: 'Array.of(1, 2, 3)', output: '[1, 2, 3]' },
          { code: "Array.of('a', undefined, null)", output: "['a', undefined, null]" },
          { code: 'Array.of()', output: '[]' },
        ],
      },
    ],
    examples: [
      { title: 'Array() vs Array.of()', code: 'Array(3)     \nArray.of(3)  ', output: '[ <3 empty items> ]\n[3]' },
    ],
    gotchas: [],
  },
  {
    id: 'from',
    name: 'Array.from()',
    syntax: 'Array.from(arrayLike)\nArray.from(arrayLike, mapFn)\nArray.from(arrayLike, mapFn, thisArg)',
    summary:
      'Creates a new array from any iterable (string, Set, Map, NodeList…) or array-like object (anything with a length property). Can transform each item on the way with mapFn.',
    returns: 'A new (shallow-copied) Array.',
    tip: 'Array.from(x) ≈ Python list(x).  Array.from(x, fn) ≈ [fn(v) for v in x].',
    equivalent: { lang: 'python', id: 'list-fn', label: 'list()' },
    args: [
      {
        name: 'arrayLike',
        type: 'iterable | array-like object',
        optional: false,
        desc: 'The source. Iterables: String, Array, Set, Map, arguments, NodeList, generators. Array-like: an object with a length and indexed keys, e.g. { length: 3 }.',
        examples: [
          { code: "Array.from('hey')", output: "['h', 'e', 'y']", note: 'String → characters' },
          { code: 'Array.from(new Set([1, 1, 2]))', output: '[1, 2]', note: 'Set → unique values' },
          { code: "Array.from(new Map([['a', 1], ['b', 2]]))", output: "[['a', 1], ['b', 2]]", note: 'Map → [key, value] pairs' },
          { code: 'Array.from({ length: 3 })', output: '[undefined, undefined, undefined]', note: 'Real undefined values, not holes' },
          { code: "Array.from({ length: 2, 0: 'x', 1: 'y' })", output: "['x', 'y']" },
          { code: "Array.from(document.querySelectorAll('p'))", output: '[<p>, <p>, ...]', note: 'NodeList → real array' },
        ],
      },
      {
        name: 'mapFn',
        type: '(element, index) => any',
        optional: true,
        desc: 'A function called on every element. Its return value goes into the new array instead of the original element. Receives (element, index).',
        examples: [
          { code: 'Array.from([1, 2, 3], x => x * 2)', output: '[2, 4, 6]' },
          { code: 'Array.from({ length: 5 }, (_, i) => i)', output: '[0, 1, 2, 3, 4]', note: 'Like Python list(range(5))' },
          { code: 'Array.from({ length: 3 }, (_, i) => i * i)', output: '[0, 1, 4]' },
          { code: "Array.from('abc', c => c.toUpperCase())", output: "['A', 'B', 'C']" },
        ],
      },
      {
        name: 'thisArg',
        type: 'any',
        optional: true,
        desc: 'Value used as `this` inside mapFn. Only works with normal functions (arrow functions ignore it). Rarely needed.',
        examples: [
          {
            code: 'const obj = { factor: 10 };\nArray.from([1, 2], function (x) { return x * this.factor; }, obj)',
            output: '[10, 20]',
          },
        ],
      },
    ],
    examples: [
      { title: 'Range helper', code: 'const range = (start, stop, step = 1) =>\n  Array.from({ length: Math.ceil((stop - start) / step) }, (_, i) => start + i * step);\nrange(0, 10, 2);', output: '[0, 2, 4, 6, 8]' },
      { title: '2D grid (safe, no shared rows)', code: 'const grid = Array.from({ length: 2 }, () => Array(3).fill(0));', output: '[[0, 0, 0], [0, 0, 0]]' },
    ],
    gotchas: ['Plain objects ({a: 1}) without length are NOT iterable → Array.from({a:1}) gives []. Use Object.entries() instead.'],
  },
  {
    id: 'spread',
    name: '[...spread]',
    syntax: 'const arr = [...iterable];\nconst arr = [...a, ...b, extra];',
    summary:
      'The spread operator (...) unpacks the items of any iterable inside a new array literal. Great for copying, merging and converting.',
    returns: 'A new Array (shallow copy).',
    tip: 'JS uses three dots [...a]; Python uses one star [*a]. Same idea!',
    equivalent: { lang: 'python', id: 'unpack', label: '[*unpacking]' },
    args: [
      {
        name: '...iterable',
        type: 'iterable (Array, String, Set, Map, generator…)',
        optional: false,
        desc: 'Each element of the iterable is inserted in place. You can use several spreads and mix with normal values.',
        examples: [
          { code: 'const copy = [...[1, 2, 3]];', output: '[1, 2, 3]', note: 'Shallow copy' },
          { code: "[...'hi']", output: "['h', 'i']" },
          { code: 'const a = [1, 2], b = [3];\n[...a, ...b]', output: '[1, 2, 3]', note: 'Merge' },
          { code: '[0, ...[1, 2], 99]', output: '[0, 1, 2, 99]', note: 'Mix with normal values' },
          { code: '[...new Set([3, 3, 4])]', output: '[3, 4]', note: 'Remove duplicates' },
        ],
      },
    ],
    examples: [
      { title: 'Copy is shallow', code: 'const a = [{ n: 1 }];\nconst b = [...a];\nb[0].n = 99;\nconsole.log(a[0].n);', output: '99  // inner objects are shared' },
    ],
    gotchas: ['Spreading a non-iterable throws: [...{a: 1}] → TypeError: object is not iterable.'],
  },
  {
    id: 'fill',
    name: 'Array(n).fill()',
    syntax: 'arr.fill(value)\narr.fill(value, start)\narr.fill(value, start, end)',
    summary:
      'fill() overwrites elements with a static value. Combined with Array(n) it is the quickest way to create an array of n identical values.',
    returns: 'The SAME array, modified (it mutates).',
    tip: 'Array(3).fill(0) ≈ Python [0] * 3.',
    equivalent: { lang: 'python', id: 'repeat', label: '[x] * n' },
    args: [
      {
        name: 'value',
        type: 'any',
        optional: false,
        desc: 'Value to put in every position. If it is an object/array, the SAME reference is used everywhere.',
        examples: [
          { code: 'Array(3).fill(0)', output: '[0, 0, 0]' },
          { code: "Array(2).fill('-')", output: "['-', '-']" },
          { code: 'Array(2).fill([])', output: '[[], []]  // ⚠ same inner array twice', note: 'See gotcha' },
        ],
      },
      {
        name: 'start',
        type: 'integer',
        optional: true,
        default: '0',
        desc: 'Index to start filling. Negative counts from the end (-1 = last).',
        examples: [
          { code: '[1, 2, 3, 4].fill(0, 2)', output: '[1, 2, 0, 0]' },
          { code: '[1, 2, 3, 4].fill(0, -1)', output: '[1, 2, 3, 0]' },
        ],
      },
      {
        name: 'end',
        type: 'integer',
        optional: true,
        default: 'arr.length',
        desc: 'Index to stop BEFORE (exclusive). Negative counts from the end.',
        examples: [
          { code: '[1, 2, 3, 4].fill(9, 1, 3)', output: '[1, 9, 9, 4]' },
          { code: '[1, 2, 3, 4].fill(9, 0, -2)', output: '[9, 9, 3, 4]' },
        ],
      },
    ],
    examples: [{ title: 'Board of 5 empty strings', code: "const board = new Array(5).fill('');", output: "['', '', '', '', '']" }],
    gotchas: [
      "Array(2).fill([]) puts the SAME array in both slots: pushing to one changes both. Use Array.from({ length: 2 }, () => []) instead.",
    ],
  },
  {
    id: 'split',
    name: 'String.split()',
    syntax: 'str.split()\nstr.split(separator)\nstr.split(separator, limit)',
    summary: 'Splits a string into an array of substrings using a separator.',
    returns: 'A new Array of strings.',
    tip: "Same name in Python: 'a,b'.split(',') works in both! (but JS split() with no args does NOT split on spaces).",
    equivalent: { lang: 'python', id: 'split', label: 'str.split()' },
    args: [
      {
        name: 'separator',
        type: 'string | RegExp',
        optional: true,
        desc: 'Where to cut. Omitted → array containing the whole string. Empty string "" → each character.',
        examples: [
          { code: "'a,b,c'.split(',')", output: "['a', 'b', 'c']" },
          { code: "'hello'.split('')", output: "['h', 'e', 'l', 'l', 'o']" },
          { code: "'a b'.split()", output: "['a b']", note: 'No separator → whole string (differs from Python!)' },
          { code: "'a1b22c'.split(/\\d+/)", output: "['a', 'b', 'c']", note: 'Regex separator' },
          { code: "'one  two'.split(' ')", output: "['one', '', 'two']", note: 'Double space → empty string' },
        ],
      },
      {
        name: 'limit',
        type: 'integer ≥ 0',
        optional: true,
        desc: 'Maximum number of items in the result. Extra pieces are DROPPED (not joined).',
        examples: [
          { code: "'a,b,c,d'.split(',', 2)", output: "['a', 'b']" },
          { code: "'a,b,c'.split(',', 0)", output: '[]' },
        ],
      },
    ],
    examples: [{ title: 'Words of a sentence', code: "'  the quick fox '.trim().split(/\\s+/)", output: "['the', 'quick', 'fox']" }],
    gotchas: ["For emoji/unicode use [...str] or Array.from(str) — '😀'.split('') breaks the emoji into 2 halves."],
  },
  {
    id: 'concat',
    name: 'concat()',
    syntax: 'arr.concat()\narr.concat(value1, value2, ..., valueN)',
    summary: 'Returns a NEW array made of the original array followed by the given arrays/values. Original is unchanged.',
    returns: 'A new Array.',
    tip: 'a.concat(b) ≈ Python a + b.',
    equivalent: { lang: 'python', id: 'plus', label: 'a + b' },
    args: [
      {
        name: 'value1 … valueN',
        type: 'any (arrays are flattened one level)',
        optional: true,
        desc: 'Arrays are unpacked one level deep; other values are added as-is. No args → shallow copy.',
        examples: [
          { code: '[1, 2].concat([3, 4])', output: '[1, 2, 3, 4]' },
          { code: '[1].concat(2, [3], [[4]])', output: '[1, 2, 3, [4]]', note: 'Only one level unpacked' },
          { code: '[1, 2].concat()', output: '[1, 2]', note: 'Copy' },
        ],
      },
    ],
    examples: [{ title: 'Original stays the same', code: 'const a = [1];\nconst b = a.concat([2]);\nconsole.log(a, b);', output: '[1] [1, 2]' }],
    gotchas: [],
  },
  {
    id: 'slice',
    name: 'slice() copy',
    syntax: 'arr.slice()\narr.slice(start)\narr.slice(start, end)',
    summary: 'Returns a shallow copy of a portion of an array into a NEW array. With no args it copies the whole array.',
    returns: 'A new Array.',
    tip: 'arr.slice(1, 3) ≈ Python lst[1:3]. arr.slice() ≈ lst[:]',
    equivalent: { lang: 'python', id: 'slice', label: 'lst[start:stop:step]' },
    args: [
      {
        name: 'start',
        type: 'integer',
        optional: true,
        default: '0',
        desc: 'Index to start (inclusive). Negative counts from the end.',
        examples: [
          { code: '[10, 20, 30, 40].slice(1)', output: '[20, 30, 40]' },
          { code: '[10, 20, 30, 40].slice(-2)', output: '[30, 40]' },
        ],
      },
      {
        name: 'end',
        type: 'integer',
        optional: true,
        default: 'arr.length',
        desc: 'Index to stop BEFORE (exclusive). Negative counts from the end.',
        examples: [
          { code: '[10, 20, 30, 40].slice(1, 3)', output: '[20, 30]' },
          { code: '[10, 20, 30, 40].slice(0, -1)', output: '[10, 20, 30]' },
        ],
      },
    ],
    examples: [{ title: 'Full copy', code: 'const copy = original.slice();', output: '// new array, same items' }],
    gotchas: ['No step argument like Python. Use filter((_, i) => i % 2 === 0) for every 2nd item.'],
  },
  {
    id: 'structured',
    name: 'structuredClone()',
    syntax: 'structuredClone(value)\nstructuredClone(value, { transfer })',
    summary: 'Creates a DEEP copy of an array (nested arrays/objects are copied too, not shared).',
    returns: 'A new deep-copied Array.',
    tip: 'structuredClone(arr) ≈ Python copy.deepcopy(lst).',
    equivalent: { lang: 'python', id: 'copy', label: 'copy() / deepcopy()' },
    args: [
      {
        name: 'value',
        type: 'any cloneable value',
        optional: false,
        desc: 'The array to clone. Functions and DOM nodes cannot be cloned.',
        examples: [
          { code: 'const a = [[1], [2]];\nconst b = structuredClone(a);\nb[0].push(9);\na', output: '[[1], [2]]', note: 'Original untouched' },
          { code: 'structuredClone([() => 1])', output: 'DataCloneError', note: 'Functions not allowed' },
        ],
      },
      {
        name: 'options.transfer',
        type: 'Array of transferable objects',
        optional: true,
        desc: 'Advanced: ArrayBuffers to move instead of copy. You will almost never need this.',
        examples: [{ code: 'structuredClone(buf, { transfer: [buf] })', output: '// buf is moved' }],
      },
    ],
    examples: [],
    gotchas: [],
  },
  {
    id: 'object-arrays',
    name: 'Object.keys / values / entries',
    syntax: 'Object.keys(obj)\nObject.values(obj)\nObject.entries(obj)',
    summary: 'Create arrays from the properties of an object.',
    returns: 'A new Array (of keys, values, or [key, value] pairs).',
    tip: 'Object.keys(o) ≈ list(d.keys()), Object.entries(o) ≈ list(d.items()).',
    equivalent: { lang: 'python', id: 'dict-lists', label: 'list(d.keys()/values()/items())' },
    args: [
      {
        name: 'obj',
        type: 'object',
        optional: false,
        desc: 'The object whose own enumerable string properties are read.',
        examples: [
          { code: 'Object.keys({ a: 1, b: 2 })', output: "['a', 'b']" },
          { code: 'Object.values({ a: 1, b: 2 })', output: '[1, 2]' },
          { code: 'Object.entries({ a: 1, b: 2 })', output: "[['a', 1], ['b', 2]]" },
          { code: "Object.keys('hi')", output: "['0', '1']", note: 'Strings give indexes' },
        ],
      },
    ],
    examples: [],
    gotchas: [],
  },
];

