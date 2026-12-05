// JavaScript Object vs Python dict — iterating over keys, values & entries

export default {
  js: [
    {
      id: 'for-entries',
      name: 'for...of Object.entries()',
      syntax:
        'for (const [key, value] of Object.entries(obj)) {\n  ...\n}',
      summary:
        'The cleanest, most Pythonic way to loop over an object\'s own enumerable [key, value] pairs in modern JavaScript. Because it uses a real for...of statement, break, continue, return, and await all work inside the body.',
      returns:
        'Nothing (it is a loop statement). Object.entries(obj) builds a snapshot array first, and the loop itself does NOT mutate obj unless your loop body modifies it.',
      tip: 'for (const [k, v] of Object.entries(obj)) ≈ Python for k, v in d.items().',
      equivalent: { lang: 'python', id: 'for-items', label: 'for k, v in d.items()' },
      args: [
        {
          name: '[key, value]',
          type: 'destructuring pattern',
          optional: false,
          desc: 'Unpacks each [key, value] two-item array yielded by Object.entries(obj). key is always a string; value can be further destructured if nested.',
          examples: [
            {
              code: "const prices = { apple: 2, banana: 1 };\nfor (const [k, v] of Object.entries(prices)) {\n  console.log(`${k}: $${v}`);\n}",
              output: 'apple: $2\nbanana: $1',
            },
            {
              code: "const users = { u1: { role: 'admin' }, u2: { role: 'guest' } };\nfor (const [id, { role }] of Object.entries(users)) {\n  console.log(id, role);\n}",
              output: 'u1 admin\nu2 guest',
              note: 'Nested destructuring right in the loop header',
            },
            {
              code: "const scores = { a: 10, b: 95, c: 40 };\nlet winner = null;\nfor (const [k, v] of Object.entries(scores)) {\n  if (v >= 90) { winner = k; break; }\n}\nwinner",
              output: "'b'",
              note: 'break exits early (unlike .forEach())',
            },
          ],
        },
        {
          name: 'obj',
          type: 'object',
          optional: false,
          desc: 'Target object passed to Object.entries(obj). Only own, enumerable, string-keyed properties are included (inherited properties and Symbol keys are skipped). Passing null or undefined throws a TypeError.',
          examples: [
            {
              code: 'const sym = Symbol("id");\nconst obj = { [sym]: 99, visible: 1 };\nconst seen = [];\nfor (const [k, v] of Object.entries(obj)) seen.push([k, v]);\nseen',
              output: "[['visible', 1]]",
              note: 'Symbol keys are ignored by Object.entries()',
            },
            {
              code: 'const seen = [];\nfor (const [k, v] of Object.entries({})) seen.push(k);\nseen',
              output: '[]',
              note: 'Empty object simply executes 0 iterations',
            },
            {
              code: 'Object.entries(null)',
              output: 'TypeError: Cannot convert undefined or null to object',
              note: 'Guard nullable inputs with Object.entries(obj ?? {})',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe in-place deletion while looping (snapshot array)',
          code: 'const stock = { pen: 5, book: 0, tape: 0, clip: 12 };\nfor (const [item, qty] of Object.entries(stock)) {\n  if (qty === 0) delete stock[item];\n}\nstock',
          output: '{ pen: 5, clip: 12 }',
        },
        {
          title: 'Plain objects are NOT directly iterable with for...of',
          code: 'for (const x of { a: 1 }) console.log(x);',
          output: 'TypeError: {(intermediate value)} is not iterable',
        },
      ],
      gotchas: [
        'Writing for (const [k, v] of obj) directly throws TypeError: obj is not iterable — plain JS objects do NOT implement Symbol.iterator (unlike Python dicts). Wrap with Object.entries(obj).',
        'Object.entries(obj) allocates an intermediate array of pairs upfront (O(n) memory), unlike Python\'s lazy d.items() view.',
        'Non-negative integer-like keys ("0", "1", "2") are always visited first in ascending numeric order, before other string keys.',
      ],
    },
    {
      id: 'for-keys',
      name: 'for...of Object.keys()',
      syntax:
        'for (const key of Object.keys(obj)) {\n  ...\n}',
      summary:
        'Loops over an object\'s own enumerable string keys using a modern for...of loop. Prefer this over classic for...in whenever you do not want inherited prototype keys sneaking into your loop.',
      returns:
        'Nothing (loop statement). Object.keys(obj) allocates a new array of key strings and does NOT mutate obj.',
      tip: 'for (const k of Object.keys(obj)) ≈ Python for k in d (in Python, looping over d directly yields keys; in JS you must call Object.keys(obj)).',
      equivalent: { lang: 'python', id: 'for-keys', label: 'for k in d' },
      args: [
        {
          name: 'key',
          type: 'string',
          optional: false,
          desc: 'Variable receiving each own enumerable property name. Always a string, even if the object was created with numeric keys like { 1: "a" }.',
          examples: [
            {
              code: 'const nums = { 1: "one", 2: "two" };\nconst types = [];\nfor (const k of Object.keys(nums)) types.push([k, typeof k]);\ntypes',
              output: "[['1', 'string'], ['2', 'string']]",
              note: 'Keys are always strings',
            },
            {
              code: 'const cfg = { host: "localhost", port: 8080 };\nfor (const k of Object.keys(cfg)) {\n  if (k === "port") continue;\n  console.log(k);\n}',
              output: 'host',
              note: 'Supports continue and break',
            },
          ],
        },
        {
          name: 'obj',
          type: 'object',
          optional: false,
          desc: 'Object whose own enumerable string keys are collected. Prototype properties are automatically excluded; null or undefined throws TypeError.',
          examples: [
            {
              code: 'const proto = { inherited: true };\nconst child = Object.create(proto);\nchild.own = 42;\nconst out = [];\nfor (const k of Object.keys(child)) out.push(k);\nout',
              output: "['own']",
              note: 'Inherited prototype keys are safely ignored',
            },
            {
              code: 'Object.keys("hi")',
              output: "['0', '1']",
              note: 'Strings coerce to character-index keys in ES6+',
            },
            {
              code: 'Object.keys(undefined)',
              output: 'TypeError: Cannot convert undefined or null to object',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Update every property in place by key',
          code: 'const totals = { food: 20, tax: 5 };\nfor (const k of Object.keys(totals)) {\n  totals[k] *= 2;\n}\ntotals',
          output: '{ food: 40, tax: 10 }',
        },
      ],
      gotchas: [
        'All keys come back as strings ("0", "1", ...), so k + 1 concatenates ("01") unless you convert with Number(k).',
        'Non-enumerable properties (created via Object.defineProperty with enumerable: false) and Symbol keys are skipped.',
      ],
    },
    {
      id: 'for-values',
      name: 'for...of Object.values()',
      syntax:
        'for (const value of Object.values(obj)) {\n  ...\n}',
      summary:
        'Loops over an object\'s own enumerable property values when you don\'t care about the keys. Supports break, continue, return, and await cleanly.',
      returns:
        'Nothing (loop statement). Object.values(obj) creates a snapshot array of values and does NOT mutate obj.',
      tip: 'for (const v of Object.values(obj)) ≈ Python for v in d.values().',
      equivalent: { lang: 'python', id: 'for-values', label: 'for v in d.values()' },
      args: [
        {
          name: 'value',
          type: 'any',
          optional: false,
          desc: 'Variable receiving each property value in key-enumeration order. Reassigning value inside the loop does NOT mutate the property on obj.',
          examples: [
            {
              code: 'const cart = { book: 15, pen: 3, mug: 12 };\nlet sum = 0;\nfor (const price of Object.values(cart)) sum += price;\nsum',
              output: '30',
            },
            {
              code: 'const data = { a: 1, b: 2 };\nfor (let v of Object.values(data)) v *= 10;\ndata',
              output: '{ a: 1, b: 2 }',
              note: 'Reassigning loop variable v does NOT mutate data',
            },
            {
              code: 'const team = { a: { active: true }, b: { active: false } };\nlet allActive = true;\nfor (const member of Object.values(team)) {\n  if (!member.active) { allActive = false; break; }\n}\nallActive',
              output: 'false',
            },
          ],
        },
        {
          name: 'obj',
          type: 'object',
          optional: false,
          desc: 'Object whose own enumerable string-keyed values are extracted. Throws TypeError on null or undefined.',
          examples: [
            {
              code: 'const order = { 2: "two", 1: "one", b: "bee" };\nconst vals = [];\nfor (const v of Object.values(order)) vals.push(v);\nvals',
              output: "['one', 'two', 'bee']",
              note: 'Values follow JS key order (integer keys 1, 2 first!)',
            },
            {
              code: 'Object.values(null)',
              output: 'TypeError: Cannot convert undefined or null to object',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Nested object values ARE still live object references',
          code: 'const users = { u1: { score: 10 }, u2: { score: 20 } };\nfor (const user of Object.values(users)) {\n  user.score += 5;\n}\nusers',
          output: '{ u1: { score: 15 }, u2: { score: 25 } }',
        },
      ],
      gotchas: [
        'Reassigning a primitive loop variable (v = 99) does nothing to the object, whereas mutating a nested object property (v.score += 5) DOES mutate it in place.',
        'Value visit order follows JS property key order — values under integer-like keys ("0", "1") come before values under regular string keys.',
      ],
    },
    {
      id: 'for-in',
      name: 'for...in',
      syntax:
        'for (const key in obj) {\n  if (Object.hasOwn(obj, key)) {\n    ...\n  }\n}',
      summary:
        'JavaScript\'s oldest object loop: iterates over enumerable string keys on obj AND up its entire prototype chain. Because third-party code or custom prototypes can add enumerable inherited properties, always guard with Object.hasOwn(obj, key) — or prefer Object.keys(obj) instead.',
      returns:
        'Nothing (loop statement). Does NOT allocate an intermediate array and does NOT mutate obj unless your body does.',
      tip: 'for (const k in obj) looks like Python for k in d, but WATCH OUT: JS for...in walks inherited prototype properties too unless guarded with Object.hasOwn(obj, k)!',
      equivalent: { lang: 'python', id: 'for-keys', label: 'for k in d' },
      args: [
        {
          name: 'key',
          type: 'string',
          optional: false,
          desc: 'Receives each enumerable property name (own AND inherited, excluding Symbols). Every key is coerced to a string.',
          examples: [
            {
              code: 'const user = { name: "Ada", age: 36 };\nconst keys = [];\nfor (const k in user) keys.push(k);\nkeys',
              output: "['name', 'age']",
            },
            {
              code: 'const parent = { shared: 1 };\nconst child = Object.create(parent);\nchild.own = 2;\nconst unguarded = [];\nfor (const k in child) unguarded.push(k);\nunguarded',
              output: "['own', 'shared']",
              note: 'TRAP: inherited enumerable key "shared" leaks into the loop!',
            },
            {
              code: 'const parent = { shared: 1 };\nconst child = Object.create(parent);\nchild.own = 2;\nconst guarded = [];\nfor (const k in child) {\n  if (Object.hasOwn(child, k)) guarded.push(k);\n}\nguarded',
              output: "['own']",
              note: 'Object.hasOwn() filters out prototype properties safely',
            },
          ],
        },
        {
          name: 'obj',
          type: 'object | null | undefined',
          optional: false,
          desc: 'Object to inspect. Uniquely, if obj is null or undefined, for...in quietly does 0 iterations instead of throwing a TypeError.',
          examples: [
            {
              code: 'const out = [];\nfor (const k in null) out.push(k);\nfor (const k in undefined) out.push(k);\nout',
              output: '[]',
              note: 'null and undefined are silently skipped (no TypeError)',
            },
            {
              code: 'const arr = ["x", "y"];\narr.extra = "oops";\nconst keys = [];\nfor (const k in arr) keys.push([k, typeof k]);\nkeys',
              output: "[['0', 'string'], ['1', 'string'], ['extra', 'string']]",
              note: 'Never use for...in on arrays: indexes are strings and extra properties show up!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Works safely on Object.create(null) with Object.hasOwn()',
          code: 'const dict = Object.assign(Object.create(null), { a: 1, b: 2 });\nconst pairs = [];\nfor (const k in dict) {\n  if (Object.hasOwn(dict, k)) pairs.push([k, dict[k]]);\n}\npairs',
          output: "[['a', 1], ['b', 2]]",
        },
      ],
      gotchas: [
        'Inherited enumerable properties are visited too! Always filter with Object.hasOwn(obj, k) (ES2022+) — avoid obj.hasOwnProperty(k), which crashes on Object.create(null) or if obj defines a "hasOwnProperty" key.',
        'Keys are ALWAYS strings ("0", "1", ...), even on arrays or numeric-keyed objects.',
        'Confusing JS for...in (keys, including inherited) with JS for...of (iterable values) is a classic bug when switching between Python and JavaScript.',
      ],
    },
    {
      id: 'entries-foreach',
      name: 'Object.entries().forEach()',
      syntax:
        'Object.entries(obj).forEach(([key, value], index, entries) => {\n  ...\n});',
      summary:
        'Runs a callback for each own enumerable [key, value] pair, automatically supplying a 0-based counter index as the second parameter. Handy at the end of method chains, though you cannot exit early with break.',
      returns:
        'Always returns undefined. Does NOT mutate obj unless your callback explicitly modifies it.',
      tip: 'Object.entries(obj).forEach(([k, v], i) => ...) ≈ Python for i, (k, v) in enumerate(d.items()).',
      equivalent: { lang: 'python', id: 'enumerate-items', label: 'enumerate(d.items())' },
      args: [
        {
          name: 'callback([key, value], index, entries)',
          type: 'function',
          optional: false,
          desc: 'Function called once per own enumerable entry. Receives the [key, value] tuple, its 0-based index, and the full entries array.',
          examples: [
            {
              code: 'const medals = { gold: "USA", silver: "JPN", bronze: "GBR" };\nconst lines = [];\nObject.entries(medals).forEach(([metal, team], i) => {\n  lines.push(`#${i + 1} ${metal}: ${team}`);\n});\nlines',
              output: "['#1 gold: USA', '#2 silver: JPN', '#3 bronze: GBR']",
            },
            {
              code: 'const seen = [];\nObject.entries({ a: 1, b: 2, c: 3 }).forEach(([k, v]) => {\n  if (k === "b") return;\n  seen.push(k);\n});\nseen',
              output: "['a', 'c']",
              note: 'return inside .forEach() acts like continue, NOT break!',
            },
            {
              code: 'Object.entries({}).forEach(() => console.log("ran"))',
              output: 'undefined',
              note: 'Callback never runs on an empty object; returns undefined',
            },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          default: 'undefined',
          desc: 'Optional value bound as this inside non-arrow callback functions.',
          examples: [
            {
              code: 'const ctx = { prefix: "item-" };\nconst out = [];\nObject.entries({ a: 1, b: 2 }).forEach(function ([k, v]) {\n  out.push(this.prefix + k + "=" + v);\n}, ctx);\nout',
              output: "['item-a=1', 'item-b=2']",
            },
            {
              code: 'const ctx = { prefix: "item-" };\nconst out = [];\nObject.entries({ a: 1 }).forEach(([k]) => {\n  out.push(this?.prefix + k);\n}, ctx);\nout',
              output: "['undefineda']",
              note: 'Arrow functions ignore thisArg and keep lexical this',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Alternative with break support: Object.entries(obj).entries()',
          code: 'const obj = { a: 10, b: 20, c: 30 };\nconst out = [];\nfor (const [i, [k, v]] of Object.entries(obj).entries()) {\n  if (i === 2) break;\n  out.push(`${i}:${k}=${v}`);\n}\nout',
          output: "['0:a=10', '1:b=20']",
        },
      ],
      gotchas: [
        'You CANNOT use break or continue inside .forEach(), and return only skips the current callback (like continue).',
        'async callbacks inside .forEach() are NOT awaited — all iterations fire concurrently without waiting! Use for (const [k, v] of Object.entries(obj)) with await instead.',
      ],
    },
  ],

  python: [
    {
      id: 'for-keys',
      name: 'for k in d',
      syntax:
        'for key in d:\n    ...\nfor key in d.keys():\n    ...\nfor key in list(d):   # safe copy when adding/deleting keys',
      summary:
        'Iterating directly over a Python dictionary loops over its KEYS in exact insertion order! Unlike JavaScript plain objects (which aren\'t directly iterable), Python dicts are iterable out of the box — writing d.keys() is optional and behaves identically.',
      returns:
        'Nothing (loop statement). Iterates lazily in O(1) extra memory without mutating d.',
      tip: 'for k in d ≈ JS for (const k of Object.keys(obj)) — in Python, plain d already iterates over keys without calling .keys()!',
      equivalent: { lang: 'js', id: 'for-keys', label: 'for (const k of Object.keys(obj))' },
      args: [
        {
          name: 'key',
          type: 'variable',
          optional: false,
          desc: 'Receives each key in insertion order, keeping its real Python type (int, str, tuple, etc. — never coerced to a string!).',
          examples: [
            {
              code: "d = {'a': 1, 'b': 2}\nfor k in d:\n    print(k)",
              output: 'a\nb',
            },
            {
              code: 'd = {2: "two", 1: "one"}\n[(k, type(k).__name__) for k in d]',
              output: "[(2, 'int'), (1, 'int')]",
              note: 'Keys keep their actual type AND exact insertion order',
            },
          ],
        },
        {
          name: 'd / list(d.keys())',
          type: 'dict | list of keys',
          optional: false,
          desc: 'Dictionary (or d.keys() view) to iterate. Adding or deleting keys on d during direct iteration raises RuntimeError — wrap with list(d) or list(d.keys()) first to iterate a snapshot copy!',
          examples: [
            {
              code: "d = {'a': 1, 'b': 0}\nfor k in d:\n    if d[k] == 0:\n        del d[k]",
              output: 'RuntimeError: dictionary changed size during iteration',
              note: 'CRITICAL TRAP: never add or delete keys while iterating d directly!',
            },
            {
              code: "d = {'a': 1, 'b': 0, 'c': 0}\nfor k in list(d.keys()):\n    if d[k] == 0:\n        del d[k]\nd",
              output: "{'a': 1}",
              note: 'FIX: iterate list(d.keys()) or list(d) when deleting keys',
            },
            {
              code: "d = {'a': 1, 'b': 2}\nfor k in d:\n    d[k] *= 10\nd",
              output: "{'a': 10, 'b': 20}",
              note: 'Updating an EXISTING key\'s value does NOT change size and is safe',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Early exit with break and for...else',
          code: "users = {'alice': 'user', 'bob': 'user'}\nfor name in users:\n    if users[name] == 'admin':\n        print('Found admin:', name)\n        break\nelse:\n    print('No admin found')",
          output: 'No admin found',
        },
      ],
      gotchas: [
        'Adding or deleting keys while looping over d, d.keys(), d.values(), or d.items() raises RuntimeError: dictionary changed size during iteration! Loop over list(d.keys()) (or build a filtered dict comprehension) instead.',
        'for k in d yields KEYS, not values and not (key, value) tuples! Writing for k, v in d: unpacks the key itself (e.g. a 2-letter string key "ab" silently unpacks to k="a", v="b" — a sneaky bug!).',
        'Prefer for k in d over for k in d.keys() for simple loops — both are O(1) lazy views, and plain d is more idiomatic Python.',
      ],
    },
    {
      id: 'for-items',
      name: 'for k, v in d.items()',
      syntax:
        'for key, value in d.items():\n    ...',
      summary:
        'The standard, idiomatic Python loop when you need both the key and its value at the same time. d.items() returns a lightweight dynamic view of (key, value) tuples in insertion order without copying the dictionary.',
      returns:
        'Nothing (loop statement). d.items() returns a lazy dict_items view (O(1) memory) and does NOT mutate d.',
      tip: 'for k, v in d.items() ≈ JS for (const [k, v] of Object.entries(obj)), except d.items() is a zero-copy view instead of allocating an array.',
      equivalent: { lang: 'js', id: 'for-entries', label: 'for (const [k, v] of Object.entries(obj))' },
      args: [
        {
          name: 'key, value',
          type: 'unpacking target',
          optional: false,
          desc: 'Unpacks each (key, value) 2-tuple yielded by d.items(). Supports nested tuple unpacking when keys or values are sequences.',
          examples: [
            {
              code: "prices = {'apple': 2, 'banana': 1}\nfor k, v in prices.items():\n    print(f'{k}: ${v}')",
              output: 'apple: $2\nbanana: $1',
            },
            {
              code: "grid = {(0, 1): 'A', (2, 3): 'B'}\nfor (row, col), label in grid.items():\n    print(row, col, label)",
              output: '0 1 A\n2 3 B',
              note: 'Nested unpacking of tuple keys',
            },
            {
              code: "d = {'ab': 10, 'cd': 20}\nfor k, v in d:\n    print(k, v)",
              output: 'a b\nc d',
              note: 'BUG without .items(): unpacks the 2-char string keys instead of key & value!',
            },
          ],
        },
        {
          name: 'd.items()',
          type: 'dict_items view',
          optional: false,
          desc: 'Dynamic view over d\'s (key, value) pairs. Reflects value updates live, but raising or shrinking d\'s key count mid-loop raises RuntimeError.',
          examples: [
            {
              code: 'for k, v in {}.items():\n    print(k, v)',
              output: '',
              note: 'Empty dict executes 0 iterations',
            },
            {
              code: "d = {'x': 1, 'y': 0}\nfor k, v in list(d.items()):\n    if v == 0:\n        del d[k]\nd",
              output: "{'x': 1}",
              note: 'Wrap in list(d.items()) if deleting keys inside the loop',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Find first key matching a value condition',
          code: "scores = {'ann': 72, 'ben': 94, 'cal': 88}\nwinner = next((k for k, v in scores.items() if v >= 90), None)\nwinner",
          output: "'ben'",
        },
      ],
      gotchas: [
        'Forgetting .items() (writing for k, v in d:) either raises ValueError: too many values to unpack / not enough values to unpack, or worse, silently unpacks a 2-element key!',
        'Deleting or inserting keys during for k, v in d.items(): raises RuntimeError: dictionary changed size during iteration — use list(d.items()) or a dict comprehension.',
      ],
    },
    {
      id: 'for-values',
      name: 'for v in d.values()',
      syntax:
        'for value in d.values():\n    ...',
      summary:
        'Loops directly over the dictionary\'s values in insertion order via a lazy dict_values view, without allocating an intermediate list or looking up keys.',
      returns:
        'Nothing (loop statement). d.values() returns a lazy dict_values view (O(1) memory) and does NOT mutate d.',
      tip: 'for v in d.values() ≈ JS for (const v of Object.values(obj)).',
      equivalent: { lang: 'js', id: 'for-values', label: 'for (const v of Object.values(obj))' },
      args: [
        {
          name: 'value',
          type: 'variable',
          optional: false,
          desc: 'Receives each stored value in insertion order. Rebinding value inside the loop does NOT modify the dictionary.',
          examples: [
            {
              code: "cart = {'book': 15, 'pen': 3, 'mug': 12}\ntotal = 0\nfor price in cart.values():\n    total += price\ntotal",
              output: '30',
            },
            {
              code: "d = {'a': 1, 'b': 2}\nfor v in d.values():\n    v *= 10\nd",
              output: "{'a': 1, 'b': 2}",
              note: 'Rebinding v does NOT change d[k]',
            },
            {
              code: "d = {'a': [1], 'b': [2]}\nfor lst in d.values():\n    lst.append(99)\nd",
              output: "{'a': [1, 99], 'b': [2, 99]}",
              note: 'Mutating a mutable value (like a list) DOES affect d in place',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Built-ins consume d.values() directly without a manual loop',
          code: "scores = {'a': 80, 'b': 95, 'c': 70}\n(sum(scores.values()), max(scores.values()))",
          output: '(245, 95)',
        },
      ],
      gotchas: [
        'Unlike d.keys() and d.items(), d.values() is NOT set-like (values can be duplicates or unhashable lists), so value in d.values() is an O(n) linear scan rather than O(1).',
        'Adding or deleting keys on d while iterating d.values() raises RuntimeError: dictionary changed size during iteration.',
      ],
    },
    {
      id: 'enumerate-items',
      name: 'enumerate(d.items())',
      syntax:
        'for i, (key, value) in enumerate(d.items()):\n    ...\nfor i, (key, value) in enumerate(d.items(), start=1):\n    ...',
      summary:
        'Pairs each (key, value) entry with a running integer counter i (starting at 0 by default, or any custom start). Supports break and continue naturally because it is a plain for loop.',
      returns:
        'Nothing (loop statement). enumerate() is a lazy iterator yielding (index, (key, value)) tuples without mutating d.',
      tip: 'for i, (k, v) in enumerate(d.items()) ≈ JS Object.entries(obj).forEach(([k, v], i) => ...), but Python still lets you break/continue!',
      equivalent: { lang: 'js', id: 'entries-foreach', label: 'Object.entries(obj).forEach()' },
      args: [
        {
          name: 'iterable (d.items())',
          type: 'iterable',
          optional: false,
          desc: 'Pass d.items() for (key, value) pairs, or plain d if you only need (i, key). Remember the parentheses around (k, v) when unpacking!',
          examples: [
            {
              code: "medals = {'gold': 'USA', 'silver': 'JPN', 'bronze': 'GBR'}\nfor i, (metal, team) in enumerate(medals.items()):\n    print(f'{i}: {metal}={team}')",
              output: '0: gold=USA\n1: silver=JPN\n2: bronze=GBR',
            },
            {
              code: "d = {'a': 10, 'b': 20}\nfor i, k, v in enumerate(d.items()):\n    print(i, k, v)",
              output: 'ValueError: not enough values to unpack (expected 3, got 2)',
              note: 'TRAP: forgetting parentheses around (k, v) raises ValueError!',
            },
            {
              code: "d = {'x': 10, 'y': 20}\n[(i, k) for i, k in enumerate(d)]",
              output: "[(0, 'x'), (1, 'y')]",
              note: 'enumerate(d) yields (index, key) when values are not needed',
            },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Initial value of the counter (does NOT skip elements — it only offsets the displayed counter number).',
          examples: [
            {
              code: "medals = {'gold': 'USA', 'silver': 'JPN'}\n[f'#{rank} {m}: {t}' for rank, (m, t) in enumerate(medals.items(), start=1)]",
              output: "['#1 gold: USA', '#2 silver: JPN']",
              note: '1-based human numbering with start=1',
            },
            {
              code: "[(i, k) for i, k in enumerate({'a': 1, 'b': 2}, start=10)]",
              output: "[(10, 'a'), (11, 'b')]",
              note: 'start=10 still visits the very first key — it only starts counting at 10',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Stop after the first N entries cleanly',
          code: "big = {'a': 1, 'b': 2, 'c': 3, 'd': 4}\ntop2 = []\nfor i, (k, v) in enumerate(big.items()):\n    if i == 2:\n        break\n    top2.append((k, v))\ntop2",
          output: "[('a', 1), ('b', 2)]",
        },
      ],
      gotchas: [
        'Parentheses around (k, v) are REQUIRED: enumerate(d.items()) yields 2-tuples of (index, (key, value)), so for i, k, v in enumerate(d.items()): fails with ValueError.',
        'start=1 changes the counter label, NOT the starting position — all entries from the first one are still visited.',
      ],
    },
    {
      id: 'reversed-dict',
      name: 'for k in reversed(d)',
      syntax:
        'for key in reversed(d):\n    ...\nfor key, value in reversed(d.items()):\n    ...\nfor value in reversed(d.values()):\n    ...',
      summary:
        'Walks a dictionary\'s keys (or .items() / .values() views) in exact reverse insertion order in O(1) extra memory, without copying or reversing the dictionary in place. Added in Python 3.8.',
      returns:
        'Nothing (loop statement). reversed() returns a lazy reverse iterator and does NOT mutate d.',
      tip: 'reversed(d.items()) ≈ JS Object.entries(obj).toReversed() (or .reverse()), except Python does it lazily in O(1) memory without copying!',
      equivalent: null,
      args: [
        {
          name: 'd / d.items() / d.values()',
          type: 'dict or dict view',
          optional: false,
          desc: 'Dictionary or any of its views (d.keys(), d.items(), d.values()) — all three have supported reversed() since Python 3.8.',
          examples: [
            {
              code: "steps = {'first': 1, 'second': 2, 'third': 3}\n[k for k in reversed(steps)]",
              output: "['third', 'second', 'first']",
            },
            {
              code: "steps = {'first': 1, 'second': 2, 'third': 3}\n[(k, v) for k, v in reversed(steps.items())]",
              output: "[('third', 3), ('second', 2), ('first', 1)]",
              note: 'Reverse (key, value) pairs directly via d.items()',
            },
            {
              code: 'd = {2: "b", 1: "a", 3: "c"}\nlist(reversed(d))',
              output: '[3, 1, 2]',
              note: 'Reverses insertion order (NOT numeric sort order!)',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Peek at the most recently inserted key or (key, value) pair in O(1)',
          code: "cache = {'u1': 10, 'u2': 20, 'u3': 30}\nnewest_key = next(reversed(cache))\nnewest_pair = next(reversed(cache.items()))\n(newest_key, newest_pair)",
          output: "('u3', ('u3', 30))",
        },
        {
          title: 'Build a reversed copy of a dictionary',
          code: "d = {'a': 1, 'b': 2, 'c': 3}\ndict(reversed(d.items()))",
          output: "{'c': 3, 'b': 2, 'a': 1}",
        },
      ],
      gotchas: [
        'reversed(d) reverses INSERTION order — if your dict is unsorted, reversed(d) does NOT sort descending; use sorted(d.items(), reverse=True) for descending key order.',
        'Just like forward iteration, mutating d\'s size while iterating reversed(d) raises RuntimeError: dictionary changed size during iteration.',
        'next(reversed(d)) raises StopIteration on an empty dict — pass a default like next(reversed(d), None) when d might be empty.',
      ],
    },
  ],
};
