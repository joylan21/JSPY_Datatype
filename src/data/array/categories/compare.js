// Array / list — type checking, reference vs value equality, ordering & emptiness checks
// Shape of every method:
// { id, name, syntax, summary, returns, tip, equivalent: { lang, id, label } | null,
//   args: [{ name, type, optional, default, desc, examples: [{ code, output, note }] }],
//   examples: [{ title, code, output }], gotchas: [] }

export default {
  js: [
    {
      id: 'is-array',
      name: 'Array.isArray()',
      syntax: 'Array.isArray(value)',
      summary:
        'The standard, rock-solid way to check whether a value is a true JavaScript Array. Works reliably even across iframes, Web Workers, and Node VM contexts.',
      returns: 'A NEW boolean (true if value is an Array, false otherwise). Does NOT mutate anything.',
      tip: 'Array.isArray(x) ≈ Python isinstance(x, list). Always prefer this over typeof or instanceof!',
      equivalent: { lang: 'python', id: 'isinstance-list', label: 'isinstance(x, list)' },
      args: [
        {
          name: 'value',
          type: 'any',
          optional: true,
          desc: 'Any JS value to inspect. Returns true only for genuine Array objects (including subclasses of Array). Returns false for TypedArrays, Sets, strings, NodeLists, and array-like objects.',
          examples: [
            { code: 'Array.isArray([1, 2, 3])', output: 'true' },
            { code: "Array.isArray('abc')", output: 'false', note: 'Strings are iterable, NOT arrays' },
            { code: 'Array.isArray({ 0: "a", length: 1 })', output: 'false', note: 'Array-like plain object → false' },
            { code: 'Array.isArray(new Uint8Array([1, 2]))', output: 'false', note: 'TypedArrays are NOT Array instances' },
            { code: 'Array.isArray(null)\nArray.isArray()', output: 'false\nfalse' },
          ],
        },
      ],
      examples: [
        {
          title: 'Normalize single item OR array into an array',
          code: 'const toArray = x => (Array.isArray(x) ? x : [x]);\nconsole.log(toArray("hi"));\nconsole.log(toArray(["hi", "yo"]));',
          output: "['hi']\n['hi', 'yo']",
        },
      ],
      gotchas: [
        'Little-known spec quirk: Array.isArray(Array.prototype) returns true because Array.prototype itself is an exotic Array object!',
        'TypedArrays (Uint8Array, Float64Array) return false — check ArrayBuffer.isView(x) if you also want TypedArrays.',
      ],
    },
    {
      id: 'instanceof-array',
      name: 'instanceof Array',
      syntax: 'value instanceof Array',
      summary:
        'Checks whether Array.prototype appears anywhere in value’s prototype chain. Works inside a single window/realm, but breaks on arrays created in another iframe or VM context.',
      returns: 'A NEW boolean. Does NOT mutate anything.',
      tip: 'Works like Python isinstance(x, list) in one realm, but prefer Array.isArray(x) in JS because each browser iframe has its own separate Array constructor!',
      equivalent: { lang: 'python', id: 'isinstance-list', label: 'isinstance(x, list)' },
      args: [
        {
          name: 'value',
          type: 'any',
          optional: false,
          desc: 'Left-hand value being tested. Primitives (numbers, strings, booleans, null, undefined) safely return false.',
          examples: [
            { code: '[1, 2] instanceof Array', output: 'true' },
            { code: 'class MyList extends Array {}\nnew MyList() instanceof Array', output: 'true', note: 'Subclasses match too' },
            { code: "'hello' instanceof Array", output: 'false' },
          ],
        },
        {
          name: 'Array (right-hand constructor)',
          type: 'Constructor function',
          optional: false,
          desc: 'Must be a callable object with a prototype (or Symbol.hasInstance). Comparing against a different realm’s Array returns false!',
          examples: [
            {
              code: "import vm from 'node:vm';\nconst crossRealm = vm.runInNewContext('[1, 2]');\nconsole.log(crossRealm instanceof Array);\nconsole.log(Array.isArray(crossRealm));",
              output: 'false\ntrue',
              note: 'Cross-realm trap! instanceof fails, Array.isArray succeeds',
            },
            {
              code: '[1, 2] instanceof {}',
              output: "TypeError: Right-hand side of 'instanceof' is not callable",
            },
          ],
        },
      ],
      examples: [],
      gotchas: [
        'Object.setPrototypeOf({}, Array.prototype) fools instanceof Array into returning true even though it is NOT a real array — Array.isArray() still returns false.',
      ],
    },
    {
      id: 'typeof-gotcha',
      name: 'typeof arr (gotcha)',
      syntax: "typeof arr                 // ⚠ always 'object'!\nObject.prototype.toString.call(arr)  // '[object Array]'",
      summary:
        'Classic beginner trap: typeof [] returns "object", NOT "array"! In JavaScript, arrays, plain objects {}, Dates, RegExps, Sets, and even null all have typeof === "object".',
      returns: "A NEW string ('object' for any array). Does NOT mutate anything.",
      tip: 'In Python type([1, 2]) is list (distinct from dict); in JS typeof [1, 2] === typeof { a: 1 } === typeof null === "object"! Use Array.isArray().',
      equivalent: { lang: 'python', id: 'type-is-list', label: 'type(x) is list' },
      args: [
        {
          name: 'arr',
          type: 'any',
          optional: false,
          desc: 'Operand passed to the typeof operator. Because arrays are exotic objects under the hood, typeof always reports "object".',
          examples: [
            { code: 'typeof [1, 2, 3]', output: "'object'", note: 'NOT "array"!' },
            { code: 'typeof [] === typeof {}', output: 'true', note: 'Both are "object"' },
            { code: 'typeof null', output: "'object'", note: 'Famous 1995 JS bug — null is also "object"!' },
            { code: 'Object.prototype.toString.call([1, 2])', output: "'[object Array]'", note: 'Pre-ES5 internal tag check (now superseded by Array.isArray)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Distinguishing plain object vs array vs null',
          code: 'function kindOf(x) {\n  if (x === null) return "null";\n  if (Array.isArray(x)) return "array";\n  return typeof x;\n}\nconsole.log(kindOf([1]), kindOf({}), kindOf(null));',
          output: "'array' 'object' 'null'",
        },
      ],
      gotchas: [
        'Writing if (typeof x === "array") is DEAD CODE — typeof can never return the string "array" in JavaScript (some linters flag this automatically).',
      ],
    },
    {
      id: 'ref-equality',
      name: '=== / == (reference)',
      syntax: 'a === b\na !== b\na == b\nObject.is(a, b)',
      summary:
        '=== and == compare arrays by REFERENCE (whether both variables point to the exact same array in memory), NEVER by element contents! Two separate array literals [1, 2] === [1, 2] are ALWAYS false.',
      returns: 'A NEW boolean. Does NOT mutate either array.',
      tip: 'Biggest difference from Python: JS a === b ≈ Python a is b (identity), NOT Python a == b (contents)!',
      equivalent: { lang: 'python', id: 'is-identity', label: 'is / is not' },
      args: [
        {
          name: 'a, b',
          type: 'any',
          optional: false,
          desc: 'Values to compare. For two arrays, both === and == check identity (same memory reference). Loose == against a primitive converts the array to a primitive first, causing bizarre coercions!',
          examples: [
            { code: '[1, 2] === [1, 2]', output: 'false', note: 'Two distinct arrays in memory → false!' },
            { code: 'const a = [1, 2];\nconst b = a;\na === b;', output: 'true', note: 'Same reference in memory → true' },
            { code: '[] == []', output: 'false', note: 'Even loose == compares two objects by reference!' },
            { code: '[] == false\n[] == 0\n[] == ""', output: 'true\ntrue\ntrue', note: '⚠ Loose == coerces [] → "" → 0!' },
            { code: '[] == ![]', output: 'true', note: 'Infamous JS brain-teaser: ![] is false, and [] == false is true!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Why React / Redux checks prevArr !== nextArr',
          code: 'const prev = [1, 2];\nconst next = [...prev, 3]; // new array reference\nconsole.log(prev !== next);',
          output: 'true',
        },
      ],
      gotchas: [
        'Never use == with arrays: [0] == 0 is true, [1] == true is true, and [] == ![] is true. Always use === (for identity) or .every() (for contents).',
        'arr === [] is ALWAYS false (even when arr IS empty!) because [] creates a brand-new empty array right there. Check arr.length === 0 instead.',
      ],
    },
    {
      id: 'shallow-equal',
      name: 'length + every() (shallow)',
      syntax: 'a.length === b.length && a.every((v, i) => v === b[i])\na.length === b.length && a.every((v, i) => Object.is(v, b[i]))',
      summary:
        'JavaScript has no built-in value-equality operator for arrays. For flat arrays of primitives, check that lengths match AND every element equals the corresponding element at the same index.',
      returns: 'A NEW boolean. Does NOT mutate either array.',
      tip: 'This 1-liner gives you shallow Python-style a == b for flat arrays of numbers, strings, and booleans.',
      equivalent: { lang: 'python', id: 'eq-value', label: '== / !=' },
      args: [
        {
          name: 'a, b',
          type: 'Array',
          optional: false,
          desc: 'Two arrays to compare. Checking a.length === b.length FIRST is mandatory (and gives an instant O(1) short-circuit when lengths differ).',
          examples: [
            {
              code: 'const eq = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);\neq([1, 2, 3], [1, 2, 3]);',
              output: 'true',
            },
            {
              code: '[1, 2].every((v, i) => v === [1, 2, 3][i])',
              output: 'true',
              note: '⚠ Bug when you forget the length check! Always check length first',
            },
          ],
        },
        {
          name: 'element comparator',
          type: '(v, i) => boolean',
          optional: false,
          desc: 'v === b[i] uses strict equality (so NaN !== NaN, and -0 === +0). Use Object.is(v, b[i]) if [NaN] should equal [NaN].',
          examples: [
            { code: '[NaN].every((v, i) => v === [NaN][i])', output: 'false', note: 'NaN === NaN is false' },
            { code: '[NaN].every((v, i) => Object.is(v, [NaN][i]))', output: 'true', note: 'Object.is(NaN, NaN) is true' },
            { code: '[[1]].every((v, i) => v === [[1]][i])', output: 'false', note: 'Shallow only — nested arrays still compare by reference!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Reusable shallowEqualArrays helper',
          code: 'function shallowEqual(a, b) {\n  return Array.isArray(a) && Array.isArray(b) &&\n    a.length === b.length &&\n    a.every((v, i) => Object.is(v, b[i]));\n}\nshallowEqual(["a", "b"], ["a", "b"]);',
          output: 'true',
        },
      ],
      gotchas: [
        'every() SKIPS sparse empty slots: [1, , 3].every((v, i) => v === [1, undefined, 3][i]) returns true! Use a classic for (let i = 0; i < a.length; i++) loop if sparse arrays matter.',
      ],
    },
    {
      id: 'deep-equal',
      name: 'JSON.stringify() / deep equal',
      syntax: "JSON.stringify(a) === JSON.stringify(b)\n// Node.js built-in:\nimport { isDeepStrictEqual } from 'node:util';\nisDeepStrictEqual(a, b)",
      summary:
        'For nested arrays, JSON.stringify(a) === JSON.stringify(b) is a quick shortcut for plain JSON data, while recursive comparison (or Node’s util.isDeepStrictEqual) handles NaN, undefined, Sets, Maps, and key order properly.',
      returns: 'A NEW boolean. Does NOT mutate either array.',
      tip: 'Python a == b does full deep equality out of the box; in JS, pick recursive deepEqual / isDeepStrictEqual for correctness, and JSON.stringify only for clean JSON primitives.',
      equivalent: { lang: 'python', id: 'eq-value', label: '== / !=' },
      args: [
        {
          name: 'a, b (with JSON.stringify)',
          type: 'JSON-safe Array',
          optional: false,
          desc: 'Fast to write for nested arrays of numbers, strings, booleans, and null — but collapses undefined/NaN/Infinity to null and depends on object key insertion order!',
          examples: [
            { code: 'JSON.stringify([[1, 2], [3]]) === JSON.stringify([[1, 2], [3]])', output: 'true' },
            { code: 'JSON.stringify([undefined]) === JSON.stringify([null])', output: 'true', note: '⚠ False positive! Both become "[null]"' },
            { code: 'JSON.stringify([{ a: 1, b: 2 }]) === JSON.stringify([{ b: 2, a: 1 }])', output: 'false', note: '⚠ False negative! Different key order' },
          ],
        },
        {
          name: 'a, b (recursive / isDeepStrictEqual)',
          type: 'any',
          optional: false,
          desc: 'True structural comparison checks Array.isArray, lengths, and recurses on elements without stringifying.',
          examples: [
            {
              code: "import { isDeepStrictEqual } from 'node:util';\nisDeepStrictEqual([[1, { a: 1, b: 2 }]], [[1, { b: 2, a: 1 }]]);",
              output: 'true',
              note: 'Node built-in handles key order, NaN, Set, Map, Date',
            },
            {
              code: 'const deepEq = (a, b) =>\n  Array.isArray(a) && Array.isArray(b)\n    ? a.length === b.length && a.every((v, i) => deepEq(v, b[i]))\n    : Object.is(a, b);\ndeepEq([1, [2, [NaN]]], [1, [2, [NaN]]]);',
              output: 'true',
              note: 'Tiny browser-friendly recursive helper for nested arrays',
            },
          ],
        },
      ],
      examples: [],
      gotchas: [
        'JSON.stringify([NaN]) === JSON.stringify([Infinity]) === JSON.stringify([null]) — all three produce "[null]"!',
        'JSON.stringify throws TypeError on BigInt or circular references.',
      ],
    },
    {
      id: 'lexicographic-compare',
      name: '< / > (coercion trap vs loop)',
      syntax: '// ⚠ Trap — compares arrays as STRINGS:\na < b\n// Proper element-by-element order:\nfunction compareArrays(a, b) { ... }',
      summary:
        'Using <, <=, >, or >= on JS arrays does NOT compare elements numerically like Python — it calls .toString() on both arrays and compares the strings alphabetically! Write a small loop for true lexicographic order.',
      returns: 'A NEW boolean (or negative / 0 / positive number from a comparator function). Does NOT mutate.',
      tip: 'Huge trap for Python devs: in Python [10] < [2] is False (10 > 2), in JS [10] < [2] is TRUE ("10" < "2")!',
      equivalent: { lang: 'python', id: 'lexicographic', label: '<, <=, >, >=' },
      args: [
        {
          name: 'a < b (built-in operator trap)',
          type: 'Array',
          optional: false,
          desc: 'Coerces both arrays with .toString() (e.g. [1, 10] → "1,10") and compares UTF-16 code units character by character.',
          examples: [
            { code: '[10] < [2]', output: 'true', note: '⚠ Coerces to "10" < "2" → "1" comes before "2"!' },
            { code: '[1, 2] < [1, 10]', output: 'false', note: '⚠ Coerces to "1,2" < "1,10" → "2" > "1"!' },
            { code: '[1, 2] <= [1, 2] && [1, 2] >= [1, 2]', output: 'true', note: 'Both <= and >= are true, yet [1, 2] === [1, 2] is false!' },
          ],
        },
        {
          name: 'compareArrays(a, b) (proper loop)',
          type: '(a: Array, b: Array) => number',
          optional: false,
          desc: 'Compares item-by-item up to Math.min(a.length, b.length); returns < 0 if a < b, > 0 if a > b, or a.length - b.length if all shared items match.',
          examples: [
            {
              code: 'function compareArrays(a, b) {\n  const n = Math.min(a.length, b.length);\n  for (let i = 0; i < n; i++) {\n    if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;\n  }\n  return a.length - b.length;\n}\ncompareArrays([1, 2], [1, 10]) < 0;',
              output: 'true',
              note: 'True Python-style lexicographic comparison!',
            },
            {
              code: 'const pairs = [[2, 1], [1, 10], [1, 2]];\npairs.toSorted((a, b) => a[0] - b[0] || a[1] - b[1]);',
              output: '[[1, 2], [1, 10], [2, 1]]',
              note: 'Sort 2D [x, y] pairs like Python sorted(pairs)',
            },
          ],
        },
      ],
      examples: [],
      gotchas: [
        'In JS, a <= b is evaluated as !(b < a) using string coercion — so [1, 2] <= [1, 2] is true even though [1, 2] == [1, 2] is false!',
      ],
    },
    {
      id: 'empty-check',
      name: 'arr.length === 0 (empty check)',
      syntax: 'arr.length === 0    // true when empty\narr.length > 0      // true when non-empty\n!arr?.length        // true when null, undefined, or empty',
      summary:
        'Check whether an array is empty by inspecting its .length property. Unlike Python, an empty array [] in JavaScript is TRUTHY — so if ([]) ALWAYS executes!',
      returns: 'A NEW boolean. Does NOT mutate the array.',
      tip: '#1 bug when switching between Python and JS: Python bool([]) is False, JS Boolean([]) is TRUE! Always check .length in JS.',
      equivalent: { lang: 'python', id: 'empty-check', label: 'if not lst' },
      args: [
        {
          name: 'arr.length',
          type: 'integer ≥ 0',
          optional: false,
          desc: '0 means empty (falsy as a number); > 0 means non-empty (truthy as a number). Combine with optional chaining arr?.length if arr might be null or undefined.',
          examples: [
            { code: '[].length === 0', output: 'true' },
            { code: 'Boolean([])', output: 'true', note: '⚠ Empty array is TRUTHY in JS (all objects are truthy)!' },
            { code: 'const items = [];\nif (items) console.log("runs!");', output: "'runs!'", note: '⚠ Bug if you meant "has items" — check if (items.length > 0)' },
            { code: 'const maybe = null;\n!maybe?.length;', output: 'true', note: 'Safe check for null, undefined, OR empty array' },
          ],
        },
      ],
      examples: [
        {
          title: 'React JSX conditional rendering gotcha',
          code: '// ⚠ If items is [], items.length && <List /> renders the number 0!\nconst items = [];\nconsole.log(items.length && "List");\nconsole.log(items.length > 0 && "List");',
          output: '0\nfalse',
        },
      ],
      gotchas: [
        'In React JSX, write {items.length > 0 && <List />}, NOT {items.length && <List />} — otherwise an empty array renders a literal "0" on screen!',
        'Sparse array gotcha: new Array(3) has .length === 3 even though it contains zero actual elements.',
      ],
    },
  ],

  python: [
    {
      id: 'isinstance-list',
      name: 'isinstance(x, list)',
      syntax: 'isinstance(x, list)\nisinstance(x, (list, tuple))\nisinstance(x, list | tuple)   # Python 3.10+',
      summary:
        'The idiomatic Python way to check whether x is a list (or an instance of a subclass of list). You can also pass a tuple or | union of types to accept both lists and tuples.',
      returns: 'A NEW bool (True or False). Does NOT mutate anything.',
      tip: 'isinstance(x, list) ≈ JS Array.isArray(x). Unlike JS, Python has no cross-iframe problem!',
      equivalent: { lang: 'js', id: 'is-array', label: 'Array.isArray()' },
      args: [
        {
          name: 'x',
          type: 'any',
          optional: false,
          desc: 'The value to check. Returns False for tuples, sets, strings, dicts, generators, and ranges.',
          examples: [
            { code: 'isinstance([1, 2, 3], list)', output: 'True' },
            { code: 'isinstance((1, 2, 3), list)', output: 'False', note: 'Tuple is NOT a list' },
            { code: "isinstance('abc', list)", output: 'False', note: 'str is NOT a list' },
            { code: 'class MyList(list): pass\nisinstance(MyList(), list)', output: 'True', note: 'Subclasses of list return True' },
          ],
        },
        {
          name: 'classinfo',
          type: 'type | tuple[type, ...] | types.UnionType',
          optional: false,
          desc: 'Target class, or multiple classes via (list, tuple) or list | tuple. Passing a non-type raises TypeError.',
          examples: [
            { code: 'isinstance((1, 2), (list, tuple))', output: 'True', note: 'Accept either list or tuple' },
            { code: 'isinstance([1, 2], list | tuple)', output: 'True', note: 'Python 3.10+ union syntax' },
            { code: 'isinstance([1], [list])', output: 'TypeError: isinstance() arg 2 must be a type, a tuple of types, or a union', note: 'Must be a tuple of types, NOT a list of types!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Accept any sequence EXCEPT str/bytes',
          code: "from collections.abc import Sequence\nis_seq = lambda x: isinstance(x, Sequence) and not isinstance(x, (str, bytes))\nprint(is_seq([1, 2]), is_seq((1, 2)), is_seq('hi'))",
          output: 'True True False',
        },
      ],
      gotchas: [
        'collections.abc.Sequence ALSO matches str and bytes ("hi" is a Sequence of 1-char strings!) — always exclude (str, bytes) if you only want list-like containers.',
      ],
    },
    {
      id: 'type-is-list',
      name: 'type(x) is list',
      syntax: 'type(x) is list\ntype(x) is not list',
      summary:
        'Checks that x’s exact runtime class is list — excluding any subclasses of list. Unlike JS typeof [] (which unhelpful returns "object"), Python type([]) returns the actual list class.',
      returns: 'A NEW bool. Does NOT mutate anything.',
      tip: 'Python type([1]) is list works cleanly, whereas JS typeof [1] returns "object"! Still, prefer isinstance(x, list) in Python unless you must reject subclasses.',
      equivalent: { lang: 'js', id: 'typeof-gotcha', label: 'typeof arr' },
      args: [
        {
          name: 'x',
          type: 'any',
          optional: false,
          desc: 'Object whose exact class is inspected with type(x). Returns True ONLY for direct list instances, False for subclasses.',
          examples: [
            { code: 'type([1, 2])', output: "<class 'list'>" },
            { code: 'type([1, 2]) is list', output: 'True' },
            { code: 'class SubList(list): pass\ntype(SubList()) is list', output: 'False', note: 'Differs from isinstance(SubList(), list) → True!' },
            { code: 'type((1, 2)) is list', output: 'False' },
          ],
        },
      ],
      examples: [],
      gotchas: [
        'PEP 8 recommends isinstance(x, list) over type(x) is list so custom list subclasses and duck-typed wrappers keep working.',
      ],
    },
    {
      id: 'eq-value',
      name: '== / != (value equality)',
      syntax: 'a == b\na != b',
      summary:
        'Compares two lists BY VALUE, recursively element-by-element! Returns True when both are lists, have the same length, and every pair of items at index i is equal — including deeply nested lists and dicts.',
      returns: 'A NEW bool. Does NOT mutate either list.',
      tip: 'Python [1, [2, 3]] == [1, [2, 3]] is True out of the box! In JS, === is False (reference check) and requires .every() or a deep-equal helper.',
      equivalent: { lang: 'js', id: 'shallow-equal', label: 'length + every()' },
      args: [
        {
          name: 'a, b',
          type: 'list | any',
          optional: false,
          desc: 'Values to compare. If the other side is NOT a list (e.g. a tuple (1, 2)), == returns False without raising an error. Inside the list, Python checks (x is y or x == y) at each index.',
          examples: [
            { code: '[1, 2, 3] == [1, 2, 3]', output: 'True', note: 'Different list objects, same values → True!' },
            { code: '[[1, 2], {"a": 3}] == [[1, 2], {"a": 3}]', output: 'True', note: 'Deep recursive comparison works automatically' },
            { code: '[1, 2] == [2, 1]', output: 'False', note: 'Order matters in lists (use Counter or set if order does not matter)' },
            { code: '[1, 2] == (1, 2)', output: 'False', note: 'list and tuple are never == even with identical items' },
            { code: '[1, 0] == [True, False]', output: 'True', note: 'Because 1 == True and 0 == False in Python!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Compare ignoring order (multiset comparison)',
          code: 'from collections import Counter\nCounter([1, 2, 2, 3]) == Counter([2, 1, 3, 2])',
          output: 'True',
        },
      ],
      gotchas: [
        'Subtle NaN quirk: Python list equality tests `x is y or x == y` per element! So `nan = float("nan"); [nan] == [nan]` is True (same object), whereas `[float("nan")] == [float("nan")]` is False (two distinct NaN objects)!',
        'Because True == 1 and False == 0 in Python, [1] == [True] evaluates to True!',
      ],
    },
    {
      id: 'is-identity',
      name: 'is / is not (identity)',
      syntax: 'a is b\na is not b\nid(a) == id(b)',
      summary:
        'Checks whether a and b refer to the EXACT SAME list object in memory (identical id()). Two separate list literals [1, 2] is [1, 2] are ALWAYS False.',
      returns: 'A NEW bool. Does NOT mutate either list.',
      tip: 'Python `a is b` === JS `a === b`! Use `is` ONLY when checking object aliasing or `x is None`, never to compare list contents.',
      equivalent: { lang: 'js', id: 'ref-equality', label: '=== / ==' },
      args: [
        {
          name: 'a, b',
          type: 'any',
          optional: false,
          desc: 'Two references tested for memory identity (id(a) == id(b)). Always O(1) and cannot be overloaded by __eq__.',
          examples: [
            { code: '[1, 2] is [1, 2]', output: 'False', note: 'Two separate list objects in memory' },
            { code: '[] is []', output: 'False', note: 'Each [] creates a fresh mutable list' },
            { code: 'a = [1, 2]\nb = a\na is b', output: 'True', note: 'b aliases the exact same list — mutating b mutates a!' },
            { code: 'a = [1, 2]\nb = a.copy()\na == b, a is b', output: '(True, False)', note: 'Equal contents, different objects' },
          ],
        },
      ],
      examples: [
        {
          title: 'Spot shared inner-row bugs with `is`',
          code: 'bad_grid = [[0] * 3] * 2\nprint(bad_grid[0] is bad_grid[1])',
          output: 'True',
        },
      ],
      gotchas: [
        'Never write `if lst is []:` to check for an empty list — that is ALWAYS False! Write `if not lst:` or `if lst == []:`.',
      ],
    },
    {
      id: 'lexicographic',
      name: '<, <=, >, >= (lexicographic)',
      syntax: 'a < b\na <= b\na > b\na >= b',
      summary:
        'Compares two lists element-by-element from index 0 using actual element values (NOT string coercion!). Stops at the first differing index; if all shared items are equal, the shorter list is smaller.',
      returns: 'A NEW bool. Does NOT mutate either list.',
      tip: 'Python [10] < [2] is False (compares 10 vs 2 numerically), whereas JS [10] < [2] is TRUE (coerces to strings "10" < "2")!',
      equivalent: { lang: 'js', id: 'lexicographic-compare', label: '< / > & loop' },
      args: [
        {
          name: 'a, b',
          type: 'list',
          optional: false,
          desc: 'Both sides must be lists (comparing list < tuple raises TypeError). Elements at the first unequal position must support < / > with each other.',
          examples: [
            { code: '[1, 2] < [1, 10]', output: 'True', note: 'Index 0 ties (1 == 1); index 1 decides (2 < 10)' },
            { code: '[10] < [2]', output: 'False', note: 'Numeric comparison: 10 is NOT < 2' },
            { code: '[1, 2] < [1, 2, 0]', output: 'True', note: 'Prefix rule: shorter list is smaller' },
            { code: "[1, 'ignored'] < [2, 999]", output: 'True', note: 'Short-circuits at index 0 before touching index 1!' },
            { code: "[1, 'a'] < [1, 2]", output: "TypeError: '<' not supported between instances of 'str' and 'int'", note: 'Index 0 ties, index 1 compares str vs int → TypeError' },
          ],
        },
      ],
      examples: [
        {
          title: 'Sorting a list of [score, name] rows naturally uses lexicographic order',
          code: "rows = [[10, 'Bob'], [2, 'Zoe'], [10, 'Ada']]\nsorted(rows)",
          output: "[[2, 'Zoe'], [10, 'Ada'], [10, 'Bob']]",
        },
      ],
      gotchas: [
        '[1, 2] < (1, 3) raises TypeError: "<" not supported between instances of "list" and "tuple" — convert both to the same type first.',
      ],
    },
    {
      id: 'empty-check',
      name: 'if not lst (empty check)',
      syntax: 'if not lst:        # empty (PEP 8 idiomatic)\nif lst:            # non-empty\nlen(lst) == 0      # explicit empty check\nbool(lst)',
      summary:
        'In Python, empty containers are FALSY (bool([]) is False) and non-empty containers are TRUTHY (bool([0]) is True). PEP 8 recommends `if not lst:` to test for an empty list.',
      returns: 'A NEW bool (from bool(lst) / not lst / len(lst) == 0). Does NOT mutate the list.',
      tip: 'Exact opposite of JS: Python bool([]) is False (`if not lst:` works!), whereas JS Boolean([]) is True (`if (!arr)` is ALWAYS false!).',
      equivalent: { lang: 'js', id: 'empty-check', label: 'arr.length === 0' },
      args: [
        {
          name: 'lst',
          type: 'list',
          optional: false,
          desc: 'Python calls lst.__len__() to determine truthiness: length 0 → False, length >= 1 → True (even if the items inside are 0, False, None, or []!).',
          examples: [
            { code: 'bool([])', output: 'False' },
            { code: 'not []', output: 'True' },
            { code: 'bool([0])\nbool([False])\nbool([[]])', output: 'True\nTrue\nTrue', note: '1 item inside → non-empty → True!' },
            { code: 'len([]) == 0', output: 'True', note: 'Explicit length check (also O(1))' },
          ],
        },
      ],
      examples: [
        {
          title: 'Distinguishing None vs empty list []',
          code: 'def describe(items=None):\n    if items is None:\n        return "not provided"\n    if not items:\n        return "empty list"\n    return f"{len(items)} items"\n\nprint(describe(), "|", describe([]), "|", describe([1, 2]))',
          output: 'not provided | empty list | 2 items',
        },
      ],
      gotchas: [
        'Both `not None` and `not []` evaluate to True! When an optional parameter can be either `None` or `[]`, check `if lst is None:` BEFORE `if not lst:` (or write `if lst == []:`).',
        'bool([[]]) is True — a list containing an empty list has length 1, so it is NOT empty!',
      ],
    },
  ],
};
