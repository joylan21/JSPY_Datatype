// Array / list — converting to strings, sets, dicts/maps, tuples, JSON & binary
// Shape of every method:
// { id, name, syntax, summary, returns, tip, equivalent: { lang, id, label } | null,
//   args: [{ name, type, optional, default, desc, examples: [{ code, output, note }] }],
//   examples: [{ title, code, output }], gotchas: [] }

export default {
  js: [
    {
      id: 'join',
      name: 'join()',
      syntax: 'arr.join()\narr.join(separator)',
      summary:
        'Glues all elements of an array into a single string, placing separator between adjacent items. Every item is automatically converted to a string.',
      returns: 'A NEW string. Does NOT mutate the original array.',
      tip: "arr.join(', ') ≈ Python ', '.join(lst) — notice JS calls .join on the ARRAY, Python calls it on the SEPARATOR string (and Python refuses non-strings!).",
      equivalent: { lang: 'python', id: 'join', label: 'str.join()' },
      args: [
        {
          name: 'separator',
          type: 'string',
          optional: true,
          default: "','",
          desc: 'String inserted between adjacent elements. Omitted (or undefined) → a comma ",". Empty string "" → concatenates items with nothing in between. Non-strings are converted via String(separator).',
          examples: [
            { code: "['a', 'b', 'c'].join()", output: "'a,b,c'", note: 'Default separator is "," (no spaces)' },
            { code: "['a', 'b', 'c'].join(' - ')", output: "'a - b - c'" },
            { code: "['h', 'i', '!'].join('')", output: "'hi!'", note: 'Empty string glues characters directly' },
            { code: "[1, 2, 3].join(', ')", output: "'1, 2, 3'", note: 'Numbers auto-convert to strings (unlike Python)' },
            { code: "[1, null, undefined, 2].join('-')", output: "'1---2'", note: 'null and undefined become empty strings ""' },
          ],
        },
      ],
      examples: [
        { title: 'Empty & single-item arrays', code: "[].join(', ')\n['only'].join(', ')", output: "''\n'only'" },
        { title: 'Build a URL path or CSV row', code: "const slug = ['blog', 2025, 'arrays'].join('/');\nconst csv = ['Ada', 36, true].join(',');\nconsole.log(slug);\nconsole.log(csv);", output: "'blog/2025/arrays'\n'Ada,36,true'" },
        { title: 'Sparse array holes become empty strings', code: "[1, , 3].join('-')", output: "'1--3'" },
      ],
      gotchas: [
        'null, undefined, and empty slots all turn into "" (empty string), NOT "null" or "undefined": [null, undefined].join(",") → ",".',
        'Plain objects inside the array turn into "[object Object]": [{ a: 1 }].join() → "[object Object]". Use JSON.stringify() instead.',
        'Nested arrays are flattened with commas via their own toString(), ignoring your custom outer separator for inner items: [[1, 2], [3, 4]].join(" | ") → "1,2 | 3,4".',
      ],
    },
    {
      id: 'to-string',
      name: 'toString()',
      syntax: 'arr.toString()',
      summary:
        'Converts an array to a comma-separated string of its elements (no square brackets, no spaces). Internally it simply calls arr.join() with no arguments.',
      returns: 'A NEW string. Does NOT mutate the original array.',
      tip: 'Unlike Python str([1, 2]) → "[1, 2]" (with brackets), JS [1, 2].toString() → "1,2" (NO brackets!). Use JSON.stringify() if you want brackets.',
      equivalent: { lang: 'python', id: 'str-repr', label: 'str() / repr()' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Takes no arguments. Extra arguments are ignored. Equivalent to arr.join(",").',
          examples: [
            { code: '[1, 2, 3].toString()', output: "'1,2,3'", note: 'No brackets and no spaces' },
            { code: "['a', 'b'].toString()", output: "'a,b'", note: 'Inner quotes are gone too' },
            { code: '[1, [2, [3, 4]]].toString()', output: "'1,2,3,4'", note: 'Flattens nested arrays recursively!' },
            { code: '[].toString()', output: "''", note: 'Empty array becomes empty string ""' },
            { code: '[null, undefined, true].toString()', output: "',,true'" },
          ],
        },
      ],
      examples: [
        { title: 'Compare toString() vs JSON.stringify()', code: 'const arr = [1, "two", [3]];\nconsole.log(arr.toString());\nconsole.log(JSON.stringify(arr));', output: "'1,two,3'\n'[1,\"two\",[3]]'" },
      ],
      gotchas: [
        '[1, [2, 3]].toString() and [1, 2, 3].toString() BOTH produce "1,2,3" — nesting structure is completely lost.',
        'Self-referencing (circular) arrays do not crash: const a = []; a.push(a); a.toString() returns "".',
      ],
    },
    {
      id: 'string-cast',
      name: 'String(arr) / `${arr}`',
      syntax: 'String(arr)\n`${arr}`\n\'\' + arr',
      summary:
        'Passing an array to String(), interpolating it inside a template literal `${arr}`, or concatenating with + implicitly calls arr.toString() — producing comma-joined values without brackets.',
      returns: 'A NEW string. Does NOT mutate the original array.',
      tip: 'Huge Python vs JS surprise: Python f"{[1, 2]}" → "[1, 2]", whereas JS `${[1, 2]}` → "1,2"!',
      equivalent: { lang: 'python', id: 'str-repr', label: 'str() / repr()' },
      args: [
        {
          name: 'arr',
          type: 'Array',
          optional: false,
          desc: 'The array being coerced to a string. JavaScript invokes arr.toString() (which calls arr.join(",")).',
          examples: [
            { code: 'String([10, 20, 30])', output: "'10,20,30'" },
            { code: "`Tags: ${['js', 'py']}`", output: "'Tags: js,py'", note: 'Template literal calls .toString()' },
            { code: 'String([])', output: "''", note: 'Empty array coerces to ""' },
            { code: '[1, 2] + [3, 4]', output: "'1,23,4'", note: '+ coerces BOTH arrays to strings and glues them!' },
          ],
        },
      ],
      examples: [
        { title: 'Readable debug log with brackets', code: 'const nums = [1, 2, 3];\nconsole.log(`Got ${nums}`);\nconsole.log(`Got ${JSON.stringify(nums)}`);', output: "'Got 1,2,3'\n'Got [1,2,3]'" },
      ],
      gotchas: [
        '[1, 2] + [3, 4] does NOT concatenate arrays like Python — it converts both to strings ("1,2" + "3,4") and returns "1,23,4"! Use [...a, ...b] or a.concat(b).',
      ],
    },
    {
      id: 'to-locale-string',
      name: 'toLocaleString()',
      syntax: 'arr.toLocaleString()\narr.toLocaleString(locales)\narr.toLocaleString(locales, options)',
      summary:
        'Converts each item using its own .toLocaleString(locales, options) method (great for numbers, currencies, and Dates) and joins the results with a comma.',
      returns: 'A NEW locale-formatted string. Does NOT mutate the original array.',
      tip: 'Python has no built-in list.toLocaleString() — format each item with f-strings, locale, or babel inside ", ".join(...).',
      equivalent: null,
      args: [
        {
          name: 'locales',
          type: 'string | string[]',
          optional: true,
          desc: 'BCP 47 language tag (e.g. "en-US", "de-DE", "ja-JP") or an array of fallback tags. Omitted → runtime default locale. Malformed tags throw RangeError.',
          examples: [
            { code: '[123456.789, 9876.5].toLocaleString("en-US")', output: "'123,456.789,9,876.5'" },
            { code: '[123456.789, 9876.5].toLocaleString("de-DE")', output: "'123.456,789,9.876,5'", note: 'German uses "," for decimals, yet items are still comma-separated!' },
            { code: '[1, null, undefined, 2].toLocaleString("en-US")', output: "'1,,,2'", note: 'null/undefined become ""' },
            { code: '[1000].toLocaleString("invalid_tag")', output: 'RangeError: Incorrect locale information provided' },
          ],
        },
        {
          name: 'options',
          type: 'object (Intl.NumberFormat / Intl.DateTimeFormat options)',
          optional: true,
          desc: 'Formatting options forwarded to each element (e.g. { style: "currency", currency: "USD" } for numbers, or { dateStyle: "short", timeZone: "UTC" } for Dates).',
          examples: [
            {
              code: "[12.5, 99.99].toLocaleString('en-US', { style: 'currency', currency: 'USD' })",
              output: "'$12.50,$99.99'",
            },
            {
              code: "[new Date('2025-01-15T00:00:00Z')].toLocaleString('en-GB', { timeZone: 'UTC', dateStyle: 'short' })",
              output: "'15/01/2025'",
            },
            {
              code: "[0.156, 0.8].toLocaleString('en-US', { style: 'percent', maximumFractionDigits: 1 })",
              output: "'15.6%,80%'",
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Prefer Intl.ListFormat when you want custom/word conjunctions',
          code: "new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(['Ada', 'Grace', 'Linus'])",
          output: "'Ada, Grace, and Linus'",
        },
      ],
      gotchas: [
        'In locales where "," is the decimal mark (like "de-DE" or "fr-FR"), the outer separator can still be ",", making "123.456,789,9.876,5" ambiguous. Map with Intl.NumberFormat and .join(" | ") instead.',
      ],
    },
    {
      id: 'json-stringify',
      name: 'JSON.stringify()',
      syntax: 'JSON.stringify(value)\nJSON.stringify(value, replacer)\nJSON.stringify(value, replacer, space)',
      summary:
        'Serializes an array (including nested arrays and plain objects) into a valid JSON string, keeping square brackets and quoting strings.',
      returns: 'A NEW JSON string (or undefined if the top-level value itself is undefined/function/Symbol). Does NOT mutate the array.',
      tip: 'JSON.stringify(arr) ≈ Python json.dumps(lst). Note JS defaults to compact "[1,2]" while Python defaults to spaced "[1, 2]".',
      equivalent: { lang: 'python', id: 'json-dumps', label: 'json.dumps()' },
      args: [
        {
          name: 'value',
          type: 'any',
          optional: false,
          desc: 'The array to serialize. Inside an array: undefined, functions, and Symbols become null; NaN and Infinity also become null; BigInt and circular references throw TypeError.',
          examples: [
            { code: "JSON.stringify([1, 'two', true, null])", output: '\'[1,"two",true,null]\'' },
            { code: "JSON.stringify([1, undefined, () => {}, Symbol('x')])", output: "'[1,null,null,null]'", note: 'Unsupported array items turn into null' },
            { code: 'JSON.stringify([NaN, Infinity, -Infinity])', output: "'[null,null,null]'", note: 'JSON has no NaN/Infinity' },
            { code: 'JSON.stringify([1n])', output: 'TypeError: Do not know how to serialize a BigInt' },
          ],
        },
        {
          name: 'replacer',
          type: '((key: string, value: any) => any) | (string | number)[] | null',
          optional: true,
          desc: 'Either a transform function called for every key/value pair, an allowlist array of object property names to keep, or null to keep everything when also passing space.',
          examples: [
            {
              code: "JSON.stringify([{ id: 1, secret: 'x' }], ['id'])",
              output: '\'[{"id":1}]\'',
              note: 'Array replacer keeps only listed object keys',
            },
            {
              code: 'JSON.stringify([1, 2, 3], (k, v) => (typeof v === "number" ? v * 10 : v))',
              output: "'[10,20,30]'",
              note: 'Called first with ("", rootArray), then ("0", 1), ("1", 2)...',
            },
            {
              code: 'JSON.stringify([1n, 2n], (_, v) => (typeof v === "bigint" ? v.toString() : v))',
              output: '\'["1","2"]\'',
              note: 'Custom handling for BigInt',
            },
          ],
        },
        {
          name: 'space',
          type: 'number | string',
          optional: true,
          desc: 'Pretty-printing indentation. A number (1–10, clamped at 10) adds that many spaces per level; a string (up to 10 chars, e.g. "\\t") uses that prefix per level.',
          examples: [
            { code: 'JSON.stringify([1, [2, 3]], null, 2)', output: "'[\\n  1,\\n  [\\n    2,\\n    3\\n  ]\\n]'" },
            { code: "JSON.stringify(['a', 'b'], null, '\\t')", output: '\'[\\n\\t"a",\\n\\t"b"\\n]\'' },
          ],
        },
      ],
      examples: [
        { title: 'Save an array to localStorage', code: "const todos = [{ text: 'Learn JS', done: true }];\nconst raw = JSON.stringify(todos);\nconst restored = JSON.parse(raw);\nconsole.log(raw);", output: '\'[{"text":"Learn JS","done":true}]\'' },
      ],
      gotchas: [
        'Set and Map inside an array serialize as "{}"! Convert them first (e.g. [...mySet]).',
        'Date objects inside an array turn into ISO strings ("2025-01-15T00:00:00.000Z") and do NOT automatically parse back into Dates with JSON.parse().',
        'Extra custom properties attached to an array (arr.foo = 1) are ignored by JSON.stringify.',
      ],
    },
    {
      id: 'new-set',
      name: 'new Set()',
      syntax: 'new Set()\nnew Set(iterable)',
      summary:
        'Converts an array into a Set of unique values, preserving first-seen insertion order. Gives O(1) membership lookups with set.has(x).',
      returns: 'A NEW Set instance. Does NOT mutate the original array.',
      tip: 'new Set(arr) ≈ Python set(lst) — PLUS JS Set preserves insertion order and allows objects/arrays as elements (compared by reference)!',
      equivalent: { lang: 'python', id: 'set-fn', label: 'set() / frozenset()' },
      args: [
        {
          name: 'iterable',
          type: 'iterable',
          optional: true,
          desc: 'Array (or any iterable) whose values are added in order. Duplicates are skipped using SameValueZero (so NaN equals NaN, and -0 equals +0).',
          examples: [
            { code: 'new Set([3, 1, 3, 2, 1])', output: 'Set(3) { 3, 1, 2 }', note: 'Deduplicates AND keeps first-seen order' },
            { code: 'new Set([NaN, NaN, -0, +0])', output: 'Set(2) { NaN, 0 }', note: 'NaN deduplicates properly' },
            { code: 'new Set([[1], [1]]).size', output: '2', note: 'Two distinct array references → NOT deduplicated!' },
            { code: 'new Set()', output: 'Set(0) {}' },
          ],
        },
      ],
      examples: [
        { title: 'Deduplicate an array back into an array', code: 'const unique = [...new Set([2, 1, 2, 3, 1])];', output: '[2, 1, 3]' },
        { title: 'Fast O(1) lookup vs O(n) includes()', code: "const blocked = new Set(['spam', 'bot']);\nblocked.has('bot');", output: 'true' },
      ],
      gotchas: [
        'Forgetting "new" throws TypeError: Value of Set([1, 2]) → TypeError: Constructor Set requires "new".',
        'Objects and nested arrays are compared by REFERENCE, not value: new Set([{ a: 1 }, { a: 1 }]).size is 2.',
      ],
    },
    {
      id: 'object-from-entries',
      name: 'Object.fromEntries()',
      syntax: 'Object.fromEntries(entries)',
      summary:
        'Builds a plain JavaScript object from an array (or iterable) of [key, value] pairs. It is the exact inverse of Object.entries(obj).',
      returns: 'A NEW plain Object. Does NOT mutate the original array.',
      tip: 'Object.fromEntries(pairs) ≈ Python dict(pairs) (except JS plain object keys are always strings or Symbols).',
      equivalent: { lang: 'python', id: 'dict-fn', label: 'dict()' },
      args: [
        {
          name: 'entries',
          type: 'iterable of [key, value] pairs',
          optional: false,
          desc: 'An array (or Map) where each element is an object/array with index [0] as key and [1] as value. Non-Symbol keys are coerced to strings; later duplicate keys overwrite earlier ones.',
          examples: [
            { code: "Object.fromEntries([['a', 1], ['b', 2]])", output: '{ a: 1, b: 2 }' },
            { code: "Object.fromEntries([['a', 1], ['a', 99]])", output: '{ a: 99 }', note: 'Last duplicate key wins' },
            { code: 'Object.fromEntries([[1, "one"], [true, "yes"]])', output: "{ '1': 'one', true: 'yes' }", note: 'Keys become strings' },
            { code: "Object.fromEntries([['a', 1, 'ignored']])", output: '{ a: 1 }', note: 'Extra items past index 1 are ignored (Python raises ValueError!)' },
            { code: 'Object.fromEntries([1, 2])', output: 'TypeError: Iterator value 1 is not an entry object' },
          ],
        },
      ],
      examples: [
        {
          title: 'Python dict.fromkeys(arr, val) idiom in JS',
          code: "const keys = ['read', 'write', 'admin'];\nconst perms = Object.fromEntries(keys.map(k => [k, false]));",
          output: '{ read: false, write: false, admin: false }',
        },
        {
          title: 'Filter / transform an object via array methods',
          code: 'const prices = { apple: 2, banana: 1, cherry: 5 };\nconst expensive = Object.fromEntries(\n  Object.entries(prices).filter(([, p]) => p >= 2)\n);',
          output: '{ apple: 2, cherry: 5 }',
        },
      ],
      gotchas: [
        'Non-string/Symbol keys are silently converted to strings: [[10, "a"]] gives key "10", and [[{}, "a"]] gives key "[object Object]". Use new Map(pairs) if you need non-string keys.',
        'Passing ["ab", "cd"] throws TypeError in JS ("ab" is a primitive, not an entry object), whereas Python dict(["ab", "cd"]) returns {"a": "b", "c": "d"}!',
      ],
    },
    {
      id: 'new-map',
      name: 'new Map()',
      syntax: 'new Map()\nnew Map(entries)',
      summary:
        'Converts an array of [key, value] pairs into a Map. Unlike plain objects, Map preserves exact key types (numbers, booleans, objects, functions) and insertion order.',
      returns: 'A NEW Map instance. Does NOT mutate the original array.',
      tip: 'new Map(pairs) is closer to Python dict(pairs) than Object.fromEntries() when keys are numbers, tuples/objects, or user-supplied strings like "__proto__".',
      equivalent: { lang: 'python', id: 'dict-fn', label: 'dict()' },
      args: [
        {
          name: 'entries',
          type: 'iterable of [key, value] pairs',
          optional: true,
          desc: 'Array (or iterable) of [key, value] 2-element objects. Omitted or null/undefined → empty Map. Duplicate keys overwrite the previous value.',
          examples: [
            { code: "new Map([['a', 1], ['b', 2]])", output: "Map(2) { 'a' => 1, 'b' => 2 }" },
            { code: 'new Map([[1, "num"], ["1", "str"]])', output: "Map(2) { 1 => 'num', '1' => 'str' }", note: '1 and "1" stay distinct keys!' },
            { code: 'const k = { id: 1 };\nnew Map([[k, "admin"]]).get(k)', output: "'admin'", note: 'Objects can be keys (by reference)' },
            { code: 'new Map([123])', output: 'TypeError: Iterator value 123 is not an entry object' },
          ],
        },
      ],
      examples: [
        { title: 'Index an array of objects by id', code: "const users = [{ id: 10, name: 'Ada' }, { id: 20, name: 'Alan' }];\nconst byId = new Map(users.map(u => [u.id, u]));\nbyId.get(20);", output: "{ id: 20, name: 'Alan' }" },
      ],
      gotchas: [
        'Read entries with map.get(key), NOT map[key]! Bracket access treats the Map like a plain object and ignores its entries.',
        'JSON.stringify(new Map(...)) returns "{}" — convert with Object.fromEntries(map) or [...map] before serializing.',
      ],
    },
    {
      id: 'typed-array',
      name: 'Uint8Array.from() / TypedArray',
      syntax: 'Uint8Array.from(arr)\nUint8Array.from(arr, mapFn)\nnew Float64Array(arr)',
      summary:
        'Converts a regular JavaScript array of numbers into a fixed-width binary TypedArray (Uint8Array, Int32Array, Float64Array, etc.) for Web APIs, files, crypto, and canvas.',
      returns: 'A NEW TypedArray backed by an ArrayBuffer. Does NOT mutate the original array.',
      tip: 'Uint8Array.from(arr) ≈ Python bytes(lst) / bytearray(lst) — EXCEPT Uint8Array silently wraps out-of-range numbers modulo 256 instead of raising ValueError!',
      equivalent: { lang: 'python', id: 'bytes-fn', label: 'bytes() / bytearray()' },
      args: [
        {
          name: 'arr',
          type: 'iterable | array-like of numbers',
          optional: false,
          desc: 'Source numbers. Uint8Array wraps values mod 256 (256 → 0, -1 → 255); Uint8ClampedArray clamps to 0..255 (300 → 255, -5 → 0); non-numeric values become 0.',
          examples: [
            { code: 'Uint8Array.from([65, 66, 67])', output: 'Uint8Array(3) [ 65, 66, 67 ]' },
            { code: 'Uint8Array.from([256, -1, 300])', output: 'Uint8Array(3) [ 0, 255, 44 ]', note: 'Wraps modulo 256 — no error!' },
            { code: 'Uint8ClampedArray.from([256, -1, 300])', output: 'Uint8ClampedArray(3) [ 255, 0, 255 ]', note: 'Clamps to 0..255' },
            { code: 'new Float64Array([1.5, 2.25])', output: 'Float64Array(2) [ 1.5, 2.25 ]' },
          ],
        },
        {
          name: 'mapFn',
          type: '(element, index) => number',
          optional: true,
          desc: 'Optional transform function on TypedArray.from(arr, mapFn, thisArg) applied before writing each number into the buffer.',
          examples: [
            { code: 'Uint8Array.from([1, 2, 3], x => x * 10)', output: 'Uint8Array(3) [ 10, 20, 30 ]' },
            { code: "Uint8Array.from(['A', 'B'], ch => ch.charCodeAt(0))", output: 'Uint8Array(2) [ 65, 66 ]' },
          ],
        },
      ],
      examples: [
        { title: 'Decode bytes into a UTF-8 string', code: 'const bytes = Uint8Array.from([72, 105, 33]);\nnew TextDecoder().decode(bytes);', output: "'Hi!'" },
      ],
      gotchas: [
        'TypedArrays have a FIXED length: push(), pop(), and splice() do not exist on them.',
        'Array.isArray(new Uint8Array([1, 2])) is false! Use ArrayBuffer.isView(x) to detect TypedArrays.',
      ],
    },
    {
      id: 'object-freeze',
      name: 'Object.freeze()',
      syntax: 'Object.freeze(arr)\nObject.freeze([...arr])',
      summary:
        'Freezes an array so items cannot be pushed, popped, sorted in-place, or reassigned. JavaScript has no built-in tuple type, so Object.freeze([...arr]) is the standard runtime substitute.',
      returns: 'The SAME array passed in, now frozen (MUTATES its extensibility/writability in place — copy with [...arr] first to keep the original mutable!).',
      tip: 'Closest JS substitute for Python tuple(lst) — prevents accidental mutation, though frozen arrays are still compared by reference and cannot be plain object keys.',
      equivalent: { lang: 'python', id: 'tuple-fn', label: 'tuple()' },
      args: [
        {
          name: 'arr',
          type: 'Array',
          optional: false,
          desc: 'The array to freeze (shallowly). Pass [...arr] to create a new frozen copy without freezing the original.',
          examples: [
            { code: 'const tup = Object.freeze([10, 20]);\nObject.isFrozen(tup);', output: 'true' },
            { code: "'use strict';\nconst tup = Object.freeze([1, 2]);\ntup.push(3);", output: 'TypeError: Cannot add property 2, object is not extensible' },
            { code: "'use strict';\nconst tup = Object.freeze([1, 2]);\ntup[0] = 99;", output: "TypeError: Cannot assign to read only property '0' of object '[object Array]'" },
            { code: 'const tup = Object.freeze([[1], [2]]);\ntup[0].push(99);\ntup;', output: '[[1, 99], [2]]', note: 'Shallow! Inner arrays are NOT frozen' },
          ],
        },
      ],
      examples: [
        { title: 'Non-mutating methods still work on frozen arrays', code: 'const tup = Object.freeze([3, 1, 2]);\ntup.toSorted();', output: '[1, 2, 3]' },
      ],
      gotchas: [
        'Object.freeze() freezes IN PLACE and is SHALLOW — nested objects/arrays can still be mutated unless recursively frozen.',
        'In non-strict mode, assigning tup[0] = 99 fails SILENTLY without throwing an error (ES modules and classes are strict by default).',
      ],
    },
  ],

  python: [
    {
      id: 'join',
      name: 'str.join()',
      syntax: 'separator.join(iterable)',
      summary:
        'Concatenates an iterable of strings, inserting separator between adjacent items. Called as a method on the separator string, NOT on the list!',
      returns: 'A NEW str. Does NOT mutate the original list.',
      tip: "', '.join(lst) ≈ JS arr.join(', ') — TWO big differences: separator comes first, and non-string items raise TypeError!",
      equivalent: { lang: 'js', id: 'join', label: 'join()' },
      args: [
        {
          name: 'separator (the str before .join)',
          type: 'str',
          optional: false,
          desc: 'The string placed between each element. Use "" to join characters with nothing between them, or "\\n" to join lines.',
          examples: [
            { code: "', '.join(['a', 'b', 'c'])", output: "'a, b, c'" },
            { code: "''.join(['h', 'i', '!'])", output: "'hi!'" },
            { code: "'\\n'.join(['line 1', 'line 2'])", output: "'line 1\\nline 2'" },
          ],
        },
        {
          name: 'iterable',
          type: 'iterable of str',
          optional: false,
          desc: 'List (or tuple, generator, dict keys…) of STRINGS ONLY. Any non-str item (int, bool, None, nested list) raises TypeError — wrap with map(str, lst) first.',
          examples: [
            { code: "', '.join([1, 2, 3])", output: 'TypeError: sequence item 0: expected str instance, int found', note: 'Must convert numbers to str first!' },
            { code: "', '.join(map(str, [1, 2, 3]))", output: "'1, 2, 3'", note: 'Idiomatic fix for numbers/mixed types' },
            { code: "'-'.join(str(x) for x in [10, None, True])", output: "'10-None-True'", note: 'Generator expression — no extra list created' },
            { code: "', '.join([])", output: "''", note: 'Empty list → empty string' },
          ],
        },
      ],
      examples: [
        { title: 'Fast string building in O(n) time', code: "parts = [f'item-{i}' for i in range(3)]\nresult = ' | '.join(parts)", output: "'item-0 | item-1 | item-2'" },
      ],
      gotchas: [
        'Passing a string instead of a list joins EVERY CHARACTER: ", ".join("abc") → "a, b, c" (not "abc"!).',
        'Passing a dict joins its KEYS: "-".join({"a": 1, "b": 2}) → "a-b".',
      ],
    },
    {
      id: 'str-repr',
      name: 'str() / repr()',
      syntax: 'str(lst)\nrepr(lst)\nf\'{lst}\'',
      summary:
        'Converts a list into its Python literal-style string WITH square brackets and repr() formatting on every item (so inner strings keep their quotes).',
      returns: 'A NEW str. Does NOT mutate the original list.',
      tip: 'str([1, 2]) → "[1, 2]" (with brackets and spaces), whereas JS String([1, 2]) → "1,2" (no brackets, no spaces)!',
      equivalent: { lang: 'js', id: 'to-string', label: 'toString()' },
      args: [
        {
          name: 'lst',
          type: 'list',
          optional: false,
          desc: 'The list to format. For Python lists, str(lst), repr(lst), and f"{lst}" all call list.__repr__ and return the exact same string.',
          examples: [
            { code: 'str([1, 2, 3])', output: "'[1, 2, 3]'" },
            { code: "str(['a', 'b'])", output: "\"['a', 'b']\"", note: 'Inner strings keep their quotes via repr()' },
            { code: 'repr([[1, 2], []])', output: "'[[1, 2], []]'", note: 'Nesting is preserved (unlike JS toString)' },
            { code: 'a = []\na.append(a)\nstr(a)', output: "'[[...]]'", note: 'Self-referencing cycle shown safely as [...]' },
          ],
        },
      ],
      examples: [
        { title: 'str(lst) is NOT valid JSON!', code: "lst = ['a', True, None]\nprint(str(lst))", output: "['a', True, None]  # single quotes + True/None → use json.dumps() for JSON!" },
      ],
      gotchas: [
        'Never send str(lst) to an API expecting JSON — Python uses single quotes (\'a\'), True, False, and None instead of double quotes, true, false, and null. Use json.dumps(lst).',
        'Even if an item defines a custom __str__, str([item]) calls item.__repr__, NOT item.__str__!',
      ],
    },
    {
      id: 'tuple-fn',
      name: 'tuple()',
      syntax: 'tuple()\ntuple(iterable)',
      summary:
        'Converts a list (or any iterable) into an immutable tuple. Tuples use less memory than lists and — when all items are hashable — can be used as dict keys or set elements.',
      returns: 'A NEW tuple (shallow copy of references). Does NOT mutate the original list.',
      tip: 'JS has no native tuple type; Object.freeze([...arr]) stops mutation, but still cannot be used as a value-based Map/Set key like a Python tuple!',
      equivalent: { lang: 'js', id: 'object-freeze', label: 'Object.freeze()' },
      args: [
        {
          name: 'iterable',
          type: 'iterable',
          optional: true,
          desc: 'List (or any iterable) whose items form the tuple. Omitted → empty tuple ().',
          examples: [
            { code: 'tuple([10, 20, 30])', output: '(10, 20, 30)' },
            { code: 'tuple([42])', output: '(42,)', note: '1-element tuples print with a trailing comma' },
            { code: 'tuple()', output: '()' },
            { code: 'grid = {tuple([3, 4]): "treasure"}\ngrid[(3, 4)]', output: "'treasure'", note: 'Tuples of ints are hashable → valid dict keys!' },
          ],
        },
      ],
      examples: [
        { title: 'Convert 2D list of rows to hashable 2D tuple', code: 'rows = [[1, 2], [3, 4]]\nfrozen = tuple(tuple(r) for r in rows)', output: '((1, 2), (3, 4))' },
      ],
      gotchas: [
        'tuple() is shallow: t = tuple([[1], [2]]) cannot be reassigned (t[0] = ... raises TypeError), but t[0].append(9) STILL mutates the inner list — and makes t unhashable!',
      ],
    },
    {
      id: 'set-fn',
      name: 'set() / frozenset()',
      syntax: 'set()\nset(iterable)\nfrozenset(iterable)',
      summary:
        'Converts a list of hashable items into a mutable set (or an immutable, hashable frozenset) of unique values for O(1) membership checks and set algebra (& | - ^).',
      returns: 'A NEW set (or frozenset). Does NOT mutate the original list.',
      tip: 'set(lst) ≈ JS new Set(arr) — EXCEPT Python set does NOT preserve insertion order and raises TypeError on unhashable items like dicts/lists!',
      equivalent: { lang: 'js', id: 'new-set', label: 'new Set()' },
      args: [
        {
          name: 'iterable',
          type: 'iterable of hashable items',
          optional: true,
          desc: 'List of hashable values (int, str, float, bool, None, tuple of hashables…). Mutable items like list/dict/set raise TypeError.',
          examples: [
            { code: 'set([3, 1, 3, 2, 1])', output: '{1, 2, 3}', note: 'Duplicates removed (order NOT guaranteed!)' },
            { code: 'frozenset([1, 2, 2])', output: 'frozenset({1, 2})', note: 'Immutable & hashable — can go inside another set or dict key' },
            { code: 'set()', output: 'set()', note: '{} creates an empty DICT, not an empty set!' },
            { code: 'set([1, True, 1.0])', output: '{1}', note: '1 == True == 1.0 with identical hash → keeps first seen!' },
            { code: 'set([[1, 2], [3, 4]])', output: "TypeError: cannot use 'list' as a set element (unhashable type: 'list')", note: 'Convert inner lists to tuple() first' },
          ],
        },
      ],
      examples: [
        { title: 'Order-preserving deduplication (use dict.fromkeys, NOT set)', code: 'nums = [3, 1, 3, 2, 1]\nlist(dict.fromkeys(nums))', output: '[3, 1, 2]' },
      ],
      gotchas: [
        'list(set(lst)) scrambles element order! Use list(dict.fromkeys(lst)) when you want to remove duplicates AND preserve first-seen order (like JS [...new Set(arr)]).',
        'Because True == 1 and False == 0 in Python, set([True, 1]) is {True} and set([1, True]) is {1}!',
      ],
    },
    {
      id: 'dict-fn',
      name: 'dict()',
      syntax: 'dict()\ndict(iterable_of_pairs)\ndict(iterable_of_pairs, **kwargs)',
      summary:
        'Builds a dictionary from a list (or iterable) of 2-item (key, value) pairs. Preserves insertion order (guaranteed since Python 3.7).',
      returns: 'A NEW dict. Does NOT mutate the original list.',
      tip: 'dict(pairs) ≈ JS Object.fromEntries(pairs) / new Map(pairs). Unlike JS Object.fromEntries, Python checks that each item has EXACTLY length 2!',
      equivalent: { lang: 'js', id: 'object-from-entries', label: 'Object.fromEntries()' },
      args: [
        {
          name: 'iterable_of_pairs',
          type: 'iterable of (hashable_key, value)',
          optional: true,
          desc: 'List of 2-element tuples/lists/strings, or zip(keys, values). Later duplicate keys overwrite earlier ones. Items with len != 2 raise ValueError; unhashable keys raise TypeError.',
          examples: [
            { code: "dict([('a', 1), ('b', 2)])", output: "{'a': 1, 'b': 2}" },
            { code: "dict([['x', 10], ['x', 99]])", output: "{'x': 99}", note: 'Last duplicate key wins' },
            { code: "dict(zip(['id', 'name'], [1, 'Ada']))", output: "{'id': 1, 'name': 'Ada'}", note: 'Pair two parallel lists' },
            { code: "dict(['ab', 'cd'])", output: "{'a': 'b', 'c': 'd'}", note: '2-char strings are 2-item iterables!' },
            { code: "dict([('a', 1, 2)])", output: 'ValueError: dictionary update sequence element #0 has length 3; 2 is required' },
          ],
        },
        {
          name: '**kwargs',
          type: 'keyword arguments',
          optional: true,
          desc: 'Additional string-keyed entries merged after iterable_of_pairs (overwriting matching keys).',
          examples: [
            { code: "dict([('a', 1)], b=2, c=3)", output: "{'a': 1, 'b': 2, 'c': 3}" },
            { code: "dict([('a', 1)], a=99)", output: "{'a': 99}" },
          ],
        },
      ],
      examples: [
        { title: 'Dict comprehension for transforming a list into a dict', code: "words = ['hi', 'hello']\n{w: len(w) for w in words}", output: "{'hi': 2, 'hello': 5}" },
      ],
      gotchas: [
        'Unhashable keys like lists fail: dict([([1, 2], "val")]) → TypeError: unhashable type: "list". Convert key to tuple([1, 2]).',
      ],
    },
    {
      id: 'dict-fromkeys',
      name: 'dict.fromkeys()',
      syntax: 'dict.fromkeys(iterable)\ndict.fromkeys(iterable, value)',
      summary:
        'Creates a new dictionary using elements of a list as keys, all initialized to the same value (None by default). Also the fastest built-in trick to deduplicate a list while keeping order!',
      returns: 'A NEW dict. Does NOT mutate the original list.',
      tip: 'No JS built-in — use Object.fromEntries(arr.map(k => [k, value])) in JS.',
      equivalent: null,
      args: [
        {
          name: 'iterable',
          type: 'iterable of hashable keys',
          optional: false,
          desc: 'List of keys. Duplicate keys are collapsed while keeping the position of their FIRST appearance.',
          examples: [
            { code: "dict.fromkeys(['a', 'b', 'c'])", output: "{'a': None, 'b': None, 'c': None}" },
            { code: 'list(dict.fromkeys([3, 1, 3, 2, 1]))', output: '[3, 1, 2]', note: 'Idiomatic order-preserving deduplication!' },
          ],
        },
        {
          name: 'value',
          type: 'any',
          optional: true,
          default: 'None',
          desc: 'Initial value assigned to every key. ⚠ The exact SAME object reference is assigned to every key — never pass a mutable list/dict here!',
          examples: [
            { code: "dict.fromkeys(['read', 'write'], False)", output: "{'read': False, 'write': False}" },
            { code: "d = dict.fromkeys(['a', 'b'], [])\nd['a'].append(1)\nd", output: "{'a': [1], 'b': [1]}", note: '⚠ Trap: both keys share ONE list!' },
          ],
        },
      ],
      examples: [
        { title: 'Safe independent empty list per key (use dict comprehension)', code: "keys = ['a', 'b']\nd = {k: [] for k in keys}\nd['a'].append(1)\nd", output: "{'a': [1], 'b': []}" },
      ],
      gotchas: [
        'dict.fromkeys(keys, []) shares ONE list across all keys! Always write {k: [] for k in keys} when values are mutable.',
      ],
    },
    {
      id: 'json-dumps',
      name: 'json.dumps()',
      syntax: 'import json\njson.dumps(obj, *, indent=None, separators=None, sort_keys=False, ensure_ascii=True, default=None)',
      summary:
        'Serializes a list (and nested dicts/tuples/primitives) into a JSON-formatted string from the standard library json module.',
      returns: 'A NEW JSON str. Does NOT mutate the original list.',
      tip: 'json.dumps(lst) ≈ JS JSON.stringify(arr). Python adds spaces after "," and ":" by default; pass separators=(",", ":") for compact JS-style output.',
      equivalent: { lang: 'js', id: 'json-stringify', label: 'JSON.stringify()' },
      args: [
        {
          name: 'obj',
          type: 'JSON-serializable object',
          optional: false,
          desc: 'List to serialize. Python True/False/None become true/false/null, and tuples become JSON arrays [...]. Sets, bytes, and custom classes raise TypeError unless default is given.',
          examples: [
            { code: "import json\njson.dumps([1, 'two', True, None])", output: '\'[1, "two", true, null]\'' },
            { code: 'import json\njson.dumps([(1, 2), (3, 4)])', output: "'[[1, 2], [3, 4]]'", note: 'Tuples serialize as JSON arrays' },
            { code: 'import json\njson.dumps([{1, 2}])', output: 'TypeError: Object of type set is not JSON serializable' },
          ],
        },
        {
          name: 'indent',
          type: 'int | str | None',
          optional: true,
          default: 'None',
          desc: 'Keyword-only. Pretty-print indentation per level (e.g. 2 for 2 spaces, "\\t" for tabs, None for single-line, 0 for newlines without spaces).',
          examples: [
            { code: 'import json\njson.dumps([1, [2, 3]], indent=2)', output: "'[\\n  1,\\n  [\\n    2,\\n    3\\n  ]\\n]'" },
            { code: "import json\njson.dumps(['a', 'b'], indent='\\t')", output: '\'[\\n\\t"a",\\n\\t"b"\\n]\'' },
          ],
        },
        {
          name: 'separators',
          type: 'tuple[str, str] | None',
          optional: true,
          default: "(', ', ': ') (or (',', ': ') when indent is set)",
          desc: 'Keyword-only (item_sep, key_sep). Use (",", ":") to strip whitespace for smaller payloads (matching JS JSON.stringify).',
          examples: [
            { code: 'import json\njson.dumps([1, 2, {"a": 3}], separators=(",", ":"))', output: '\'[1,2,{"a":3}]\'' },
            { code: 'import json\njson.dumps([1, 2, {"a": 3}])', output: '\'[1, 2, {"a": 3}]\'', note: 'Default has spaces' },
          ],
        },
        {
          name: 'sort_keys',
          type: 'bool',
          optional: true,
          default: 'False',
          desc: 'Keyword-only. If True, sorts dictionary keys alphabetically in the output (useful for deterministic diffs/hashing).',
          examples: [
            { code: "import json\njson.dumps([{'b': 1, 'a': 2}], sort_keys=True)", output: '\'[{"a": 2, "b": 1}]\'' },
            { code: 'import json\njson.dumps([{2: "b", "a": 1}], sort_keys=True)', output: "TypeError: '<' not supported between instances of 'str' and 'int'", note: 'Mixed int/str dict keys cannot be sorted!' },
          ],
        },
        {
          name: 'ensure_ascii / default',
          type: 'ensure_ascii: bool = True, default: callable | None = None',
          optional: true,
          default: 'ensure_ascii=True, default=None',
          desc: 'ensure_ascii=False outputs real UTF-8 characters instead of \\uXXXX escapes; default=fn converts unsupported objects (e.g. list for sets, str for dates).',
          examples: [
            { code: "import json\njson.dumps(['café'])", output: '\'["caf\\\\u00e9"]\'', note: 'Default escapes non-ASCII!' },
            { code: "import json\njson.dumps(['café'], ensure_ascii=False)", output: '\'["café"]\'' },
            { code: 'import json\njson.dumps([{1, 2}], default=list)', output: "'[[1, 2]]'", note: 'default converts set → list' },
          ],
        },
      ],
      examples: [],
      gotchas: [
        'By default Python json.dumps([float("nan"), float("inf")]) outputs invalid standard JSON "[NaN, Infinity]"! Pass allow_nan=False to raise ValueError on NaN/Infinity.',
        'ensure_ascii=True (the default) escapes emoji and accented letters into \\uXXXX sequences — pass ensure_ascii=False for human-readable UTF-8.',
      ],
    },
    {
      id: 'bytes-fn',
      name: 'bytes() / bytearray()',
      syntax: 'bytes(iterable_of_ints)\nbytearray(iterable_of_ints)',
      summary:
        'Converts a list of byte integers (0..255) into an immutable bytes object or a mutable bytearray.',
      returns: 'A NEW bytes or bytearray object. Does NOT mutate the original list.',
      tip: 'bytes(lst) ≈ JS Uint8Array.from(arr) — EXCEPT Python strictly validates 0 <= n <= 255 and raises ValueError instead of silently wrapping!',
      equivalent: { lang: 'js', id: 'typed-array', label: 'Uint8Array.from()' },
      args: [
        {
          name: 'iterable_of_ints',
          type: 'iterable of int (0 <= x <= 255)',
          optional: false,
          desc: 'List of integers each strictly in range(0, 256). Out-of-range ints raise ValueError; non-ints raise TypeError.',
          examples: [
            { code: 'bytes([65, 66, 67])', output: "b'ABC'" },
            { code: 'bytearray([72, 105, 33])', output: "bytearray(b'Hi!')" },
            { code: 'bytes([256])', output: 'ValueError: bytes must be in range(0, 256)', note: 'Does NOT wrap like JS Uint8Array!' },
            { code: "bytes(['A'])", output: "TypeError: 'str' object cannot be interpreted as an integer" },
          ],
        },
      ],
      examples: [
        { title: 'Convert back to a list of ints', code: "list(b'ABC')", output: '[65, 66, 67]' },
      ],
      gotchas: [
        'bytes(5) (a single int, NOT a list) creates 5 zero bytes b"\\x00\\x00\\x00\\x00\\x00", whereas bytes([5]) creates a 1-byte object b"\\x05"!',
      ],
    },
  ],
};
