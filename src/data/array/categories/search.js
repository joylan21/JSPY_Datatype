// Array / list — searching, testing & counting elements

export default {
  js: [
    {
      id: 'includes',
      name: 'includes()',
      syntax: 'arr.includes(searchElement)\narr.includes(searchElement, fromIndex)',
      summary:
        'Checks whether an array contains a value, returning true or false. Uses SameValueZero equality — meaning unlike indexOf(), it CAN find NaN!',
      returns: 'Returns a NEW boolean (true or false). NEVER mutates the array.',
      tip: 'arr.includes(x) ≈ Python `x in lst`. Prefer includes() over indexOf(x) !== -1 for readability AND NaN support.',
      equivalent: { lang: 'python', id: 'in-operator', label: 'x in lst' },
      args: [
        {
          name: 'searchElement',
          type: 'any',
          optional: false,
          desc: 'The value to look for. Primitives are compared by value (SameValueZero: NaN matches NaN, -0 matches +0); objects/arrays are compared by reference.',
          examples: [
            { code: "['apple', 'banana'].includes('banana')", output: 'true' },
            { code: '[1, 2, 3].includes(9)', output: 'false' },
            { code: '[1, NaN, 3].includes(NaN)', output: 'true', note: '✔ Finds NaN! (indexOf(NaN) gives -1)' },
            { code: '[[1, 2]].includes([1, 2])', output: 'false', note: 'Different array reference! (Python [[1, 2]] with `in` gives True)' },
          ],
        },
        {
          name: 'fromIndex',
          type: 'integer',
          optional: true,
          default: '0',
          desc: 'Index at which to start searching forward. Negative values count back from arr.length (if still < 0, the whole array is searched).',
          examples: [
            { code: '[10, 20, 30].includes(10, 1)', output: 'false', note: 'Starts searching at index 1' },
            { code: '[10, 20, 30].includes(30, -1)', output: 'true', note: '-1 starts at the last element' },
            { code: '[10, 20].includes(10, -99)', output: 'true', note: 'Clamped to 0 when start + length < 0' },
            { code: '[10, 20].includes(10, 5)', output: 'false', note: 'fromIndex ≥ length immediately returns false' },
          ],
        },
      ],
      examples: [
        {
          title: 'Clean multi-value check (replaces long || chains)',
          code: "const role = 'editor';\n['admin', 'editor', 'moderator'].includes(role);",
          output: 'true',
        },
        {
          title: 'Sparse arrays: empty holes match undefined',
          code: '[1, , 3].includes(undefined)',
          output: 'true',
        },
      ],
      gotchas: [
        'Objects and nested arrays are checked by REFERENCE, not deep equality: [{ id: 1 }].includes({ id: 1 }) is false. Use some(u => u.id === 1) instead.',
        'String case matters: ["Admin"].includes("admin") is false.',
      ],
    },
    {
      id: 'index-of',
      name: 'indexOf()',
      syntax: 'arr.indexOf(searchElement)\narr.indexOf(searchElement, fromIndex)',
      summary:
        'Searches left-to-right using strict equality (`===`) and returns the FIRST index where `searchElement` is found, or `-1` if it is not present.',
      returns: 'Returns a NEW integer (matching index `0 … length-1`, or `-1` if not found). NEVER mutates the array.',
      tip: 'arr.indexOf(x) ≈ Python lst.index(x) — BIG difference: JS returns -1 when missing, while Python raises ValueError!',
      equivalent: { lang: 'python', id: 'index', label: 'index()' },
      args: [
        {
          name: 'searchElement',
          type: 'any',
          optional: false,
          desc: 'Value to locate using strict equality (`===`). Because `NaN === NaN` is false, `indexOf(NaN)` is ALWAYS `-1`!',
          examples: [
            { code: "['a', 'b', 'a'].indexOf('a')", output: '0', note: 'Returns the FIRST match' },
            { code: "['a', 'b'].indexOf('z')", output: '-1', note: '-1 means not found (no exception)' },
            { code: '[1, NaN, 3].indexOf(NaN)', output: '-1', note: '⚠ Cannot find NaN! Use includes(NaN) or findIndex(Number.isNaN)' },
            { code: "['1', '2'].indexOf(1)", output: '-1', note: 'Strict ===: string "1" !== number 1' },
          ],
        },
        {
          name: 'fromIndex',
          type: 'integer',
          optional: true,
          default: '0',
          desc: 'Index to start searching from (still searches left-to-right!). Negative counts from the end (`arr.length + fromIndex`).',
          examples: [
            { code: "['a', 'b', 'a', 'c'].indexOf('a', 1)", output: '2', note: 'Skips index 0, finds second "a"' },
            { code: '[10, 20, 30, 20].indexOf(20, -2)', output: '3', note: 'Starts at index 2 (4 + -2), finds 20 at index 3' },
            { code: '[10, 20].indexOf(10, 5)', output: '-1', note: 'fromIndex ≥ length → -1' },
          ],
        },
      ],
      examples: [
        {
          title: 'Find ALL indexes of a repeated value',
          code: "const a = ['x', 'y', 'x', 'z', 'x'];\nconst hits = [];\nlet idx = a.indexOf('x');\nwhile (idx !== -1) {\n  hits.push(idx);\n  idx = a.indexOf('x', idx + 1);\n}\nhits;",
          output: '[0, 2, 4]',
        },
      ],
      gotchas: [
        'NEVER write `if (arr.indexOf(x))` — index `0` is falsy in JS, so a match at the start behaves like "not found"! Always write `arr.indexOf(x) !== -1` (or `arr.includes(x)`).',
        'indexOf() skips empty slots in sparse arrays: `[1, , 3].indexOf(undefined)` is `-1`, whereas `[1, undefined, 3].indexOf(undefined)` is `1`.',
      ],
    },
    {
      id: 'last-index-of',
      name: 'lastIndexOf()',
      syntax: 'arr.lastIndexOf(searchElement)\narr.lastIndexOf(searchElement, fromIndex)',
      summary:
        'Searches BACKWARDS (right-to-left) using strict equality (`===`) and returns the LAST index where `searchElement` appears, or `-1` if not found.',
      returns: 'Returns a NEW integer (last matching index, or `-1`). NEVER mutates the array.',
      tip: 'Python lists have NO built-in rindex()! In Python you compute `len(lst) - 1 - lst[::-1].index(x)` or search `reversed(list(enumerate(lst)))`.',
      equivalent: { lang: 'python', id: 'reverse-search', label: 'reversed() / rindex pattern' },
      args: [
        {
          name: 'searchElement',
          type: 'any',
          optional: false,
          desc: 'Value to locate using `===`. Just like `indexOf()`, `NaN` always returns `-1`.',
          examples: [
            { code: "['a', 'b', 'a', 'c'].lastIndexOf('a')", output: '2', note: 'Rightmost match' },
            { code: '[1, 2, 3].lastIndexOf(9)', output: '-1' },
            { code: '[NaN].lastIndexOf(NaN)', output: '-1', note: '=== cannot match NaN; use findLastIndex(Number.isNaN)' },
          ],
        },
        {
          name: 'fromIndex',
          type: 'integer',
          optional: true,
          default: 'arr.length - 1',
          desc: 'Index at which to start searching BACKWARDS toward index 0. Negative counts from the end (`arr.length + fromIndex`). If computed start < 0, returns `-1`.',
          examples: [
            { code: "['a', 'b', 'a', 'c'].lastIndexOf('a', 1)", output: '0', note: 'Searches index 1 then index 0' },
            { code: "['a', 'b', 'a', 'c'].lastIndexOf('a', -2)", output: '2', note: 'Starts at index 2 (4 + -2) and scans left' },
            { code: '[10, 20].lastIndexOf(10, -5)', output: '-1', note: '2 + (-5) < 0 → returns -1 immediately' },
            { code: '[1, 2, 1].lastIndexOf(1, undefined)', output: '0', note: '⚠ Passing explicit undefined coerces to 0, NOT length - 1!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Check if a value appears only once (unique check)',
          code: 'const nums = [4, 7, 4, 9];\n[nums.indexOf(9) === nums.lastIndexOf(9), nums.indexOf(4) === nums.lastIndexOf(4)];',
          output: '[true, false]',
        },
      ],
      gotchas: [
        'Explicitly passing `undefined` as the 2nd argument (`arr.lastIndexOf(x, undefined)`) converts `undefined` to `0`, so only index `0` is checked!',
      ],
    },
    {
      id: 'find',
      name: 'find()',
      syntax: 'arr.find(callbackFn)\narr.find(callbackFn, thisArg)',
      summary:
        'Calls `callbackFn` from left to right and returns the FIRST element for which the callback returns truthy. Stops immediately as soon as a match is found!',
      returns:
        'Returns the matching element itself (same reference if an object), or `undefined` if nothing matched. NEVER mutates the array.',
      tip: 'arr.find(fn) ≈ Python `next((x for x in lst if fn(x)), None)`. Go-to method for finding an object in an array!',
      equivalent: { lang: 'python', id: 'next-find', label: 'next((x for x in lst if ...), None)' },
      args: [
        {
          name: 'callbackFn',
          type: '(element, index, array) => boolean',
          optional: false,
          desc: 'Predicate tested on each item from index `0` upward until it returns truthy.',
          examples: [
            { code: '[5, 12, 8, 130].find(n => n > 10)', output: '12', note: 'Stops at 12; never checks 8 or 130' },
            { code: "[{ id: 1, name: 'Ada' }, { id: 2, name: 'Linus' }].find(u => u.id === 2)", output: "{ id: 2, name: 'Linus' }" },
            { code: '[1, 2, 3].find(n => n > 99)', output: 'undefined', note: 'No match → undefined' },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          desc: 'Value used as `this` inside `callbackFn` (ignored by arrow functions).',
          examples: [
            {
              code: 'const ctx = { min: 50 };\n[10, 60, 80].find(function (n) { return n >= this.min; }, ctx);',
              output: '60',
            },
            {
              code: 'const targets = new Set([30, 40]);\n[10, 20, 30, 40].find(targets.has, targets);',
              output: '30',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Fall back to a default object with ?? when nothing matches',
          code: "const users = [{ id: 1, role: 'guest' }];\nconst admin = users.find(u => u.role === 'admin') ?? { id: 0, role: 'none' };\nadmin;",
          output: "{ id: 0, role: 'none' }",
        },
      ],
      gotchas: [
        'Mutating the returned object (`const u = users.find(...); u.name = "X"`) mutates the object INSIDE `users` too, because `find()` returns the live reference!',
        '`find()` returns ONLY the first match — use `filter()` if you want an array of ALL matches.',
        '`find()` visits empty slots in sparse arrays as `undefined` (unlike `filter()` and `some()`, which skip holes).',
      ],
    },
    {
      id: 'find-index',
      name: 'findIndex()',
      syntax: 'arr.findIndex(callbackFn)\narr.findIndex(callbackFn, thisArg)',
      summary:
        'Like `find()`, but returns the INDEX of the first element that satisfies `callbackFn` (or `-1` if none match). Essential when searching objects or `NaN` by index.',
      returns: 'Returns a NEW integer (`0 … length-1`, or `-1` if no match). NEVER mutates the array.',
      tip: 'arr.findIndex(fn) ≈ Python `next((i for i, x in enumerate(lst) if fn(x)), -1)`. Use instead of indexOf() when matching objects or conditions!',
      equivalent: { lang: 'python', id: 'next-index', label: 'next((i for i, x in enumerate(lst) ...), -1)' },
      args: [
        {
          name: 'callbackFn',
          type: '(element, index, array) => boolean',
          optional: false,
          desc: 'Function called for each index `0 … length-1` until it returns a truthy value.',
          examples: [
            { code: '[5, 12, 8, 130].findIndex(n => n > 10)', output: '1', note: '12 is at index 1' },
            { code: '[{ id: 10 }, { id: 20 }].findIndex(x => x.id === 20)', output: '1', note: 'Finds object index (indexOf cannot)' },
            { code: '[1, NaN, 3].findIndex(Number.isNaN)', output: '1', note: '✔ Finds the index of NaN!' },
            { code: '[1, 2, 3].findIndex(n => n > 99)', output: '-1' },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          desc: 'Value bound as `this` inside a non-arrow `callbackFn`.',
          examples: [
            {
              code: 'const box = { target: 20 };\n[10, 20, 30].findIndex(function (x) { return x === this.target; }, box);',
              output: '1',
            },
            {
              code: "const vip = new Set(['grace']);\n['ada', 'grace'].findIndex(vip.has, vip);",
              output: '1',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Update or replace an object immutably with with()',
          code: "const todos = [{ id: 1, done: false }, { id: 2, done: false }];\nconst i = todos.findIndex(t => t.id === 2);\ni !== -1 ? todos.with(i, { ...todos[i], done: true }) : todos;",
          output: '[{ id: 1, done: false }, { id: 2, done: true }]',
        },
      ],
      gotchas: [
        'Same `-1` check rule as `indexOf()`: always test `idx !== -1` (never `if (idx)` because index `0` is falsy!).',
      ],
    },
    {
      id: 'find-last',
      name: 'findLast()',
      syntax: 'arr.findLast(callbackFn)\narr.findLast(callbackFn, thisArg)',
      summary:
        'ES2023 reverse cousin of `find()`: scans from the END of the array toward index `0` and returns the FIRST element from the right where `callbackFn` is truthy — without copying or reversing the array!',
      returns: 'Returns the last matching element, or `undefined` if none match. NEVER mutates the array.',
      tip: 'arr.findLast(fn) ≈ Python `next((x for x in reversed(lst) if fn(x)), None)`.',
      equivalent: { lang: 'python', id: 'reverse-search', label: 'next((x for x in reversed(lst) ...), None)' },
      args: [
        {
          name: 'callbackFn',
          type: '(element, index, array) => boolean',
          optional: false,
          desc: 'Predicate called from index `arr.length - 1` down to `0`; stops at the first truthy return.',
          examples: [
            { code: '[5, 12, 50, 4].findLast(n => n > 10)', output: '50', note: 'Checks 4, then 50 → match!' },
            {
              code: "[{ v: 1, ok: true }, { v: 2, ok: false }, { v: 3, ok: true }].findLast(x => x.ok)",
              output: '{ v: 3, ok: true }',
            },
            { code: '[1, 2, 3].findLast(n => n > 99)', output: 'undefined' },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          desc: 'Value bound as `this` inside a non-arrow `callbackFn`.',
          examples: [
            {
              code: 'const cfg = { cap: 25 };\n[10, 20, 30].findLast(function (n) { return n <= this.cap; }, cfg);',
              output: '20',
            },
            {
              code: 'const ok = new Set([2, 4]);\n[1, 2, 3, 4, 5].findLast(ok.has, ok);',
              output: '4',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Get the most recent error event from a chronological log',
          code: "const events = [\n  { ts: 1, level: 'error', msg: 'timeout' },\n  { ts: 2, level: 'info', msg: 'retry' },\n  { ts: 3, level: 'error', msg: 'disk full' },\n];\nevents.findLast(e => e.level === 'error');",
          output: "{ ts: 3, level: 'error', msg: 'disk full' }",
        },
      ],
      gotchas: [
        'Much cleaner and faster than `[...arr].reverse().find(fn)` (which allocates and reverses the entire array first) — and NEVER write `arr.reverse().find(fn)`, which mutates `arr` in place!',
      ],
    },
    {
      id: 'find-last-index',
      name: 'findLastIndex()',
      syntax: 'arr.findLastIndex(callbackFn)\narr.findLastIndex(callbackFn, thisArg)',
      summary:
        'ES2023 reverse cousin of `findIndex()`: scans from right to left and returns the original array INDEX of the last matching element, or `-1` if nothing matches.',
      returns: 'Returns a NEW integer (`0 … length-1`, or `-1`). NEVER mutates the array.',
      tip: 'arr.findLastIndex(fn) ≈ Python `next((i for i in range(len(lst) - 1, -1, -1) if fn(lst[i])), -1)`.',
      equivalent: { lang: 'python', id: 'reverse-search', label: 'reversed() + enumerate()' },
      args: [
        {
          name: 'callbackFn',
          type: '(element, index, array) => boolean',
          optional: false,
          desc: 'Predicate called from `arr.length - 1` down to `0`. Notice `index` passed to `callbackFn` is still the true index in `arr`!',
          examples: [
            { code: '[5, 12, 50, 4].findLastIndex(n => n > 10)', output: '2', note: '50 is at index 2' },
            { code: '[NaN, 1, NaN].findLastIndex(Number.isNaN)', output: '2', note: 'Last NaN index' },
            { code: '[1, 2, 3].findLastIndex(n => n < 0)', output: '-1' },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          desc: 'Value bound as `this` inside a non-arrow `callbackFn`.',
          examples: [
            {
              code: 'const rule = { max: 25 };\n[10, 20, 30].findLastIndex(function (n) { return n <= this.max; }, rule);',
              output: '1',
            },
            {
              code: "const tags = new Set(['urgent']);\n['urgent', 'low', 'urgent'].findLastIndex(tags.has, tags);",
              output: '2',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Trim trailing empty lines without touching internal blank lines',
          code: "const lines = ['title', '', 'body', '', ''];\nconst lastNonEmpty = lines.findLastIndex(l => l.trim() !== '');\nlines.slice(0, lastNonEmpty + 1);",
          output: "['title', '', 'body']",
        },
      ],
      gotchas: [
        'If nothing matches, `lastNonEmpty` is `-1` (so `lines.slice(0, -1 + 1)` cleanly gives `[]`!). Still watch out for `slice(0, lastNonEmpty)` when `lastNonEmpty === -1`.',
      ],
    },
    {
      id: 'some',
      name: 'some()',
      syntax: 'arr.some(callbackFn)\narr.some(callbackFn, thisArg)',
      summary:
        'Tests whether AT LEAST ONE element in the array passes `callbackFn`. Short-circuits and returns `true` on the very first match!',
      returns: 'Returns a NEW boolean (`true` if any item passes, `false` otherwise; `false` on `[]`). NEVER mutates the array.',
      tip: 'arr.some(fn) ≈ Python `any(fn(x) for x in lst)` ("does SOME item match?").',
      equivalent: { lang: 'python', id: 'any', label: 'any()' },
      args: [
        {
          name: 'callbackFn',
          type: '(element, index, array) => boolean',
          optional: false,
          desc: 'Predicate run from left to right until one call returns truthy.',
          examples: [
            { code: '[1, 3, 4, 7].some(n => n % 2 === 0)', output: 'true', note: 'Stops at 4' },
            { code: '[1, 3, 5].some(n => n % 2 === 0)', output: 'false' },
            { code: '[].some(n => n > 0)', output: 'false', note: 'Empty array is ALWAYS false' },
            { code: '[{ stock: 0 }, { stock: 5 }].some(p => p.stock > 0)', output: 'true' },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          desc: 'Value bound as `this` inside a non-arrow `callbackFn`.',
          examples: [
            {
              code: 'const limit = { max: 100 };\n[20, 150, 30].some(function (x) { return x > this.max; }, limit);',
              output: 'true',
            },
            {
              code: "const admins = new Set(['root']);\n['guest', 'root'].some(admins.has, admins);",
              output: 'true',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Prefer some() over filter(...).length > 0 (short-circuits!)',
          code: 'const scores = [42, 98, 55, 61];\nscores.some(s => s >= 95);',
          output: 'true',
        },
      ],
      gotchas: [
        '`some()` skips empty slots in sparse arrays: `[1, , 3].some(x => x === undefined)` returns `false`!',
        'Use `includes(val)` for plain value equality, and `some(fn)` when testing a condition or object property.',
      ],
    },
    {
      id: 'every',
      name: 'every()',
      syntax: 'arr.every(callbackFn)\narr.every(callbackFn, thisArg)',
      summary:
        'Tests whether EVERY element in the array passes `callbackFn`. Short-circuits and returns `false` on the very first failure!',
      returns: 'Returns a NEW boolean (`true` if all items pass — including `true` on `[]`!). NEVER mutates the array.',
      tip: 'arr.every(fn) ≈ Python `all(fn(x) for x in lst)` — and BOTH return true on an empty array/list!',
      equivalent: { lang: 'python', id: 'all', label: 'all()' },
      args: [
        {
          name: 'callbackFn',
          type: '(element, index, array) => boolean',
          optional: false,
          desc: 'Predicate run from left to right; stops immediately if any call returns falsy.',
          examples: [
            { code: '[2, 4, 6].every(n => n % 2 === 0)', output: 'true' },
            { code: '[2, 3, 6].every(n => n % 2 === 0)', output: 'false', note: 'Stops at 3; never checks 6' },
            { code: '[].every(n => n > 999)', output: 'true', note: '⚠ Vacuous truth: empty array ALWAYS returns true!' },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          desc: 'Value bound as `this` inside a non-arrow `callbackFn`.',
          examples: [
            {
              code: 'const rule = { minAge: 18 };\n[21, 34, 19].every(function (a) { return a >= this.minAge; }, rule);',
              output: 'true',
            },
            {
              code: "const allowed = new Set(['r', 'w']);\n['r', 'w'].every(allowed.has, allowed);",
              output: 'true',
              note: 'Subset check!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Require non-empty AND all valid (avoid the empty-array trap)',
          code: 'const fields = [];\nconst canSubmit = fields.length > 0 && fields.every(f => f.trim() !== "");\ncanSubmit;',
          output: 'false',
        },
      ],
      gotchas: [
        'Classic bug: `[].every(...)` returns `true` ("every one of the zero items passed"). Combine with `arr.length > 0 && arr.every(...)` when at least one item is required!',
        '`every()` skips empty slots in sparse arrays: `[1, , 3].every(x => typeof x === "number")` returns `true`!',
      ],
    },
  ],

  python: [
    {
      id: 'in-operator',
      name: 'in / not in',
      syntax: 'x in lst\nx not in lst',
      summary:
        'Python’s built-in membership operators test whether `x` appears anywhere in `lst` (or does not appear), scanning left-to-right and stopping on the first match.',
      returns: 'Returns a NEW `bool` (`True` or `False`). NEVER mutates the list.',
      tip: '`x in lst` ≈ JS `arr.includes(x)`. Always write `x not in lst` (reads like English) rather than `not x in lst`.',
      equivalent: { lang: 'js', id: 'includes', label: 'includes()' },
      args: [
        {
          name: 'x',
          type: 'any',
          optional: false,
          desc: 'Value to search for. Python checks `item is x or item == x` on each element — so nested lists/dicts compare by VALUE (deep equality), unlike JS!',
          examples: [
            { code: "'banana' in ['apple', 'banana']", output: 'True' },
            { code: "9 not in [1, 2, 3]", output: 'True' },
            { code: '[1, 2] in [[1, 2], [3, 4]]', output: 'True', note: '✔ Deep equality works! (JS [[1, 2]].includes([1, 2]) is false)' },
            { code: 'True in [1, 2, 3]', output: 'True', note: '⚠ True == 1 in Python!' },
            { code: "float('nan') in [float('nan')]", output: 'False', note: '⚠ Different NaN instances: nan != nan (differs from JS includes!)' },
          ],
        },
        {
          name: 'lst',
          type: 'list (or any iterable)',
          optional: false,
          desc: 'The list to scan. Membership in a `list` is O(n) linear scan; convert to a `set` if you do repeated lookups!',
          examples: [
            { code: '3 in []', output: 'False' },
            { code: "role = 'editor'\nrole in ('admin', 'editor', 'mod')", output: 'True', note: 'Works on tuples/sets too' },
          ],
        },
      ],
      examples: [
        {
          title: 'Upgrade to a set when checking membership in a loop (O(1) vs O(n))',
          code: 'allowed = set([101, 205, 309])\n[uid for uid in [101, 999, 309] if uid in allowed]',
          output: '[101, 309]',
        },
      ],
      gotchas: [
        'In JS `[1, 2] in [1, 2, 3]` checks object KEYS (`"1,2" in arr` → `false`)! Do not use JS `in` like Python `in` — JS `in` checks indexes, not values.',
        'Because Python tests `is` BEFORE `==`, `n = float("nan"); n in [n]` is `True` (same object), while `float("nan") in [float("nan")]` is `False` (two distinct NaN floats).',
        '`True == 1` and `False == 0` in Python, so `True in [1]` and `0 in [False]` both evaluate to `True`!',
      ],
    },
    {
      id: 'index',
      name: 'index()',
      syntax: 'lst.index(x)\nlst.index(x, start)\nlst.index(x, start, end)',
      summary:
        'Returns the zero-based index of the FIRST item equal to `x` (optionally restricted to slice `lst[start:end]`). Raises `ValueError` when `x` is not found!',
      returns: 'Returns an `int` (index in the full list), or raises `ValueError` if `x` is missing. NEVER mutates the list.',
      tip: 'lst.index(x) ≈ JS arr.indexOf(x) — CRITICAL difference: Python raises ValueError on miss (JS returns -1), and Python also accepts an `end` bound!',
      equivalent: { lang: 'js', id: 'index-of', label: 'indexOf()' },
      args: [
        {
          name: 'x',
          type: 'any',
          optional: false,
          desc: 'Value to find using `==`. Raises `ValueError` if not found within `[start:end]`.',
          examples: [
            { code: "['a', 'b', 'a'].index('a')", output: '0', note: 'First match' },
            { code: '[1, 2].index(9)', output: 'ValueError: list.index(x): x not in list', note: 'Raises error instead of returning -1!' },
            { code: '[0, False, 1].index(False)', output: '0', note: '⚠ 0 == False, so index 0 matches!' },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Start searching at this index (inclusive; negative counts from the end). Returned index is STILL relative to the start of the whole list!',
          examples: [
            { code: "['a', 'b', 'a', 'c'].index('a', 1)", output: '2', note: 'Returns 2 (index in full list, not 1)' },
            { code: '[10, 20, 30, 20].index(20, -2)', output: '3' },
          ],
        },
        {
          name: 'end',
          type: 'int',
          optional: true,
          default: 'len(lst)',
          desc: 'Stop searching BEFORE this index (exclusive, just like slicing). JS `indexOf()` does NOT have an `end` parameter!',
          examples: [
            { code: "['a', 'b', 'c', 'b'].index('b', 0, 3)", output: '1' },
            { code: "['a', 'b', 'c'].index('c', 0, 2)", output: 'ValueError: list.index(x): x not in list', note: "'c' is outside [0:2]" },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe JS-style index_of helper returning -1 on miss',
          code: "def index_of(lst, x):\n    return lst.index(x) if x in lst else -1\n\n(index_of(['a', 'b'], 'b'), index_of(['a', 'b'], 'z'))",
          output: '(1, -1)',
        },
      ],
      gotchas: [
        'Unlike Python strings (`"aba".find("z") == -1` and `"aba".rindex("a") == 2`), Python `list` has NEITHER `.find()` NOR `.rindex()`!',
        'Checking `if x in lst: i = lst.index(x)` scans the list twice; for huge lists `try: i = lst.index(x) except ValueError:` scans once.',
      ],
    },
    {
      id: 'count',
      name: 'count()',
      syntax: 'lst.count(x)',
      summary:
        'Counts and returns how many times `x` appears in the list (`0` if it never appears — never raises an error).',
      returns: 'Returns a NEW `int` (`>= 0`). NEVER mutates the list.',
      tip: 'JS has NO built-in Array count() method! In JS you write `arr.filter(v => v === x).length` or `arr.reduce((n, v) => n + (v === x), 0)`.',
      equivalent: null,
      args: [
        {
          name: 'x',
          type: 'any',
          optional: false,
          desc: 'Value to count using `==` comparison on every element.',
          examples: [
            { code: '[1, 2, 2, 3, 2].count(2)', output: '3' },
            { code: '[1, 2, 3].count(99)', output: '0', note: 'Missing value returns 0 (never raises ValueError)' },
            { code: '[[1], [2], [1]].count([1])', output: '2', note: 'Deep value equality on sublists' },
            { code: '[1, 2, True, False, 0].count(1)', output: '2', note: '⚠ Counts BOTH 1 and True because True == 1!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Count ALL distinct values in one pass with collections.Counter',
          code: "from collections import Counter\nCounter(['a', 'b', 'a', 'c', 'a']).most_common(2)",
          output: "[('a', 3), ('b', 1)]",
        },
      ],
      gotchas: [
        'Avoid `[x for x in lst if lst.count(x) == 1]` on large lists — calling `count()` inside a loop is O(n²)! Build `counts = Counter(lst)` once in O(n) instead.',
        'Because `bool` is a subclass of `int` (`True == 1`, `False == 0`), `[1, True].count(1)` is `2`. If exact type matters, use `sum(x is True for x in lst)` or check `type(x) is int`.',
      ],
    },
    {
      id: 'next-find',
      name: 'next((x for x in lst if cond), default)',
      syntax: 'next((x for x in lst if condition), None)\nnext((x for x in lst if condition), default_value)',
      summary:
        'Python’s idiomatic equivalent of JS `arr.find()`! Pairs `next()` with a lazy generator expression so Python tests items one by one and stops IMMEDIATELY at the first match.',
      returns:
        'Returns the first matching element, or `default` (commonly `None`) if nothing matches. NEVER mutates the list.',
      tip: 'next((x for x in lst if cond), None) ≈ JS arr.find(x => cond). Always pass the 2nd argument (`None`) so it never raises StopIteration!',
      equivalent: { lang: 'js', id: 'find', label: 'find()' },
      args: [
        {
          name: '(x for x in lst if cond)',
          type: 'generator expression',
          optional: false,
          desc: 'Lazy generator (round parentheses, NOT square brackets!) that yields matching elements one at a time.',
          examples: [
            { code: 'next((n for n in [5, 12, 8, 130] if n > 10), None)', output: '12', note: 'Short-circuits right at 12!' },
            {
              code: "users = [{'id': 1, 'name': 'Ada'}, {'id': 2, 'name': 'Linus'}]\nnext((u for u in users if u['id'] == 2), None)",
              output: "{'id': 2, 'name': 'Linus'}",
            },
            { code: 'next(n for n in [1, 2] if n > 99)', output: 'StopIteration', note: '⚠ Omitting default raises StopIteration on miss!' },
          ],
        },
        {
          name: 'default',
          type: 'any',
          optional: true,
          desc: 'Fallback value returned when the generator produces zero matches (`None` mirrors JS `undefined`).',
          examples: [
            { code: 'next((n for n in [1, 2, 3] if n > 99), None)', output: 'None' },
            { code: "next((w for w in ['a', 'bb'] if len(w) > 5), 'N/A')", output: "'N/A'", note: 'Custom fallback value' },
          ],
        },
      ],
      examples: [
        {
          title: 'Transform AND find in one lazy pass',
          code: "raw = ['  ', ' # comment ', '  hello  ', 'world']\nnext((s.strip() for s in raw if s.strip() and not s.strip().startswith('#')), None)",
          output: "'hello'",
        },
      ],
      gotchas: [
        'When passing BOTH a generator expression AND a `default`, the generator MUST have its own parentheses: `next((x for x in lst if cond), None)` — without inner parens it is a SyntaxError!',
        'Do NOT write `[x for x in lst if cond][0]` — that builds the ENTIRE filtered list in memory AND raises `IndexError` if empty.',
      ],
    },
    {
      id: 'next-index',
      name: 'next((i for i, x in enumerate(lst) if cond), -1)',
      syntax: 'next((i for i, x in enumerate(lst) if condition), -1)',
      summary:
        'Combines `next()` and `enumerate()` to lazily find the FIRST index whose element satisfies a condition — Python’s exact counterpart to JS `findIndex()`.',
      returns: 'Returns the matching `int` index (`0 … len(lst)-1`), or `-1` (or `None`) if nothing matches. NEVER mutates the list.',
      tip: 'next((i for i, x in enumerate(lst) if cond), -1) ≈ JS arr.findIndex(x => cond).',
      equivalent: { lang: 'js', id: 'find-index', label: 'findIndex()' },
      args: [
        {
          name: '(i for i, x in enumerate(lst) if cond)',
          type: 'generator expression over enumerate',
          optional: false,
          desc: '`enumerate(lst)` yields `(index, value)` pairs lazily; the generator yields `i` (or `(i, x)` if you want both!).',
          examples: [
            { code: 'next((i for i, n in enumerate([5, 12, 8]) if n > 10), -1)', output: '1' },
            {
              code: "todos = [{'id': 10}, {'id': 20}]\nnext((i for i, t in enumerate(todos) if t['id'] == 20), -1)",
              output: '1',
            },
            {
              code: 'import math\nnext((i for i, x in enumerate([1.0, float("nan"), 3.0]) if math.isnan(x)), -1)',
              output: '1',
              note: 'Finds index of NaN!',
            },
          ],
        },
        {
          name: 'default',
          type: 'any',
          optional: true,
          desc: 'Use `-1` to match JS `findIndex()`, or `None` for idiomatic Python (`if idx is not None:`).',
          examples: [
            { code: 'next((i for i, n in enumerate([1, 2, 3]) if n > 99), -1)', output: '-1' },
            { code: 'next(((i, n) for i, n in enumerate([4, 9, 2]) if n > 5), (None, None))', output: '(1, 9)', note: 'Return BOTH index and value at once!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Find ALL matching indexes with a list comprehension',
          code: "words = ['hi', 'hello', 'yo', 'hey']\n[i for i, w in enumerate(words) if w.startswith('h')]",
          output: '[0, 1, 3]',
        },
      ],
      gotchas: [
        'Be careful NOT to fall back to `-1` and then unconditionally index `lst[idx]` — in Python `lst[-1]` is a valid lookup that silently grabs the LAST item! Prefer `None` as the default in Python.',
      ],
    },
    {
      id: 'reverse-search',
      name: 'reversed() search (findLast / rindex)',
      syntax:
        'next((x for x in reversed(lst) if cond), None)\nnext((i for i in range(len(lst) - 1, -1, -1) if cond), -1)\nlen(lst) - 1 - lst[::-1].index(x)   # last index of value x',
      summary:
        'Python lists have no `.rindex()` or `.findLast()` method. Instead, iterate lazily in O(1) extra memory with `reversed(lst)` (for values) or `range(len(lst) - 1, -1, -1)` (for indexes).',
      returns: 'Returns the last matching item or index without copying or mutating `lst`.',
      tip: '`reversed(lst)` with `next()` ≈ JS `findLast()`. `range(len(lst)-1, -1, -1)` with `next()` ≈ JS `findLastIndex()` / `lastIndexOf()`.',
      equivalent: { lang: 'js', id: 'find-last', label: 'findLast() / lastIndexOf()' },
      args: [
        {
          name: 'reversed(lst)',
          type: 'reverse iterator',
          optional: false,
          desc: 'Walks `lst` from back to front in O(1) space (does NOT copy the list, unlike `lst[::-1]`).',
          examples: [
            { code: 'next((n for n in reversed([5, 12, 50, 4]) if n > 10), None)', output: '50', note: 'Like JS findLast()' },
            { code: 'next((n for n in reversed([1, 2, 3]) if n > 99), None)', output: 'None' },
          ],
        },
        {
          name: 'range(len(lst) - 1, -1, -1)',
          type: 'reverse index range',
          optional: true,
          desc: 'Counts indexes backwards `n-1, n-2, ..., 0` lazily — works for both value equality (`lastIndexOf`) and custom conditions (`findLastIndex`).',
          examples: [
            {
              code: "a = ['a', 'b', 'a', 'c']\nnext((i for i in range(len(a) - 1, -1, -1) if a[i] == 'a'), -1)",
              output: '2',
              note: 'Like JS lastIndexOf("a") without copying a[::-1]',
            },
            {
              code: 'a = [5, 12, 50, 4]\nnext((i for i in range(len(a) - 1, -1, -1) if a[i] > 10), -1)',
              output: '2',
              note: 'Like JS findLastIndex()',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Quick one-liner rindex when you know x is in the list',
          code: "letters = ['x', 'y', 'x', 'z']\nlen(letters) - 1 - letters[::-1].index('x')",
          output: '2',
        },
      ],
      gotchas: [
        '`reversed(enumerate(lst))` raises `TypeError: "enumerate" object is not reversible`! Either use `range(len(lst) - 1, -1, -1)` (lazy, O(1) memory) or wrap `reversed(list(enumerate(lst)))`.',
      ],
    },
    {
      id: 'any',
      name: 'any()',
      syntax: 'any(iterable)\nany(condition for x in lst)',
      summary:
        'Built-in function that returns `True` if AT LEAST ONE item in `iterable` is truthy. Short-circuits on the very first truthy element!',
      returns: 'Returns a NEW `bool` (`True` if any item is truthy; `False` if all are falsy or `iterable` is empty).',
      tip: 'any(fn(x) for x in lst) ≈ JS arr.some(fn). Calling bare `any(lst)` checks truthiness directly (`arr.some(Boolean)`).',
      equivalent: { lang: 'js', id: 'some', label: 'some()' },
      args: [
        {
          name: 'iterable',
          type: 'iterable (list, generator expression, …)',
          optional: false,
          desc: 'Pass a list directly to check truthiness, or a generator expression `cond for x in lst` to test a custom condition lazily.',
          examples: [
            { code: 'any(n % 2 == 0 for n in [1, 3, 4, 7])', output: 'True', note: 'Stops at 4' },
            { code: 'any(n % 2 == 0 for n in [1, 3, 5])', output: 'False' },
            { code: "any([0, '', None, 'hello'])", output: 'True', note: "'hello' is truthy" },
            { code: 'any([])', output: 'False', note: 'Empty iterable → False' },
          ],
        },
      ],
      examples: [
        {
          title: 'Check if a text contains any keyword from a list',
          code: "msg = 'Server disk error detected'\nany(word in msg.lower() for word in ['error', 'fail', 'panic'])",
          output: 'True',
        },
      ],
      gotchas: [
        'Pass a generator `any(x > 0 for x in lst)` WITHOUT square brackets — `any([x > 0 for x in lst])` wastes time and memory evaluating every item before `any()` even runs!',
        'Watch nested lists: `[[]]` is NOT all-falsy? Actually `bool([])` is `False`, so `any([[]])` is `False`, whereas `any([[0]])` is `True` because `[0]` is a non-empty list!',
      ],
    },
    {
      id: 'all',
      name: 'all()',
      syntax: 'all(iterable)\nall(condition for x in lst)',
      summary:
        'Built-in function that returns `True` if EVERY item in `iterable` is truthy. Short-circuits and returns `False` on the very first falsy element!',
      returns: 'Returns a NEW `bool` (`True` if all items are truthy — including `True` when `iterable` is empty!).',
      tip: 'all(fn(x) for x in lst) ≈ JS arr.every(fn). Both `all([])` and `[].every(...)` return True!',
      equivalent: { lang: 'js', id: 'every', label: 'every()' },
      args: [
        {
          name: 'iterable',
          type: 'iterable (list, generator expression, …)',
          optional: false,
          desc: 'Pass a list to test that no element is falsy, or a generator expression `cond for x in lst` to test a predicate lazily.',
          examples: [
            { code: 'all(n % 2 == 0 for n in [2, 4, 6])', output: 'True' },
            { code: 'all(n % 2 == 0 for n in [2, 3, 6])', output: 'False', note: 'Stops at 3' },
            { code: "all([1, 'ok', [0]])", output: 'True', note: '[0] has length 1, so it is truthy!' },
            { code: 'all([])', output: 'True', note: '⚠ Vacuous truth: empty iterable returns True!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Require non-empty list AND all positive numbers',
          code: 'nums = []\nbool(nums) and all(n > 0 for n in nums)',
          output: 'False',
        },
      ],
      gotchas: [
        'Same vacuous-truth trap as JS `every()`: `all([])` is `True`! Write `bool(lst) and all(...)` when an empty list should fail validation.',
        'Avoid square brackets inside `all(...)`: `all(cond for x in lst)` short-circuits lazily; `all([cond for x in lst])` computes the entire list first.',
      ],
    },
    {
      id: 'bisect',
      name: 'bisect_left() / bisect_right()',
      syntax:
        'import bisect\nbisect.bisect_left(sorted_lst, x, lo=0, hi=len(a), *, key=None)\nbisect.bisect_right(sorted_lst, x, lo=0, hi=len(a), *, key=None)',
      summary:
        'Standard-library binary search in O(log n) time on an ALREADY-SORTED list: returns the insertion index for `x` (`bisect_left` gives the first index `>= x`; `bisect_right` gives the first index `> x`).',
      returns: 'Returns a NEW `int` index (`0 … len(sorted_lst)`). NEVER mutates the list (unlike `bisect.insort`).',
      tip: 'JS has NO built-in binary search on Arrays — in JS you write a manual `lo`/`hi` loop, whereas Python ships `bisect` in the standard library (with `key=` since Python 3.10)!',
      equivalent: null,
      args: [
        {
          name: 'sorted_lst, x',
          type: 'sorted sequence, target value',
          optional: false,
          desc: '`sorted_lst` MUST already be sorted in ascending order. `bisect_left` lands BEFORE existing equal items; `bisect_right` (alias `bisect.bisect`) lands AFTER them.',
          examples: [
            { code: 'import bisect\nbisect.bisect_left([10, 20, 20, 30], 20)', output: '1', note: 'Leftmost 20' },
            { code: 'import bisect\nbisect.bisect_right([10, 20, 20, 30], 20)', output: '3', note: 'Just past the last 20' },
            { code: 'import bisect\nbisect.bisect_left([10, 20, 30], 25)', output: '2', note: 'Insertion point where 25 belongs' },
          ],
        },
        {
          name: 'key',
          type: 'callable | None (keyword-only, Python 3.10+)',
          optional: true,
          default: 'None',
          desc: 'Key function extracting a comparison key from each element of `sorted_lst` (note: pass the already-extracted key as `x`!).',
          examples: [
            {
              code: "import bisect\nusers = [{'id': 10}, {'id': 20}, {'id': 30}]\nbisect.bisect_left(users, 20, key=lambda u: u['id'])",
              output: '1',
              note: 'x is the key value (20), not a dict!',
            },
            {
              code: "import bisect\nwords = ['a', 'bb', 'ccc']\nbisect.bisect_left(words, 2, key=len)",
              output: '1',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Exact O(log n) binary_search helper returning index or -1',
          code: 'import bisect\n\ndef binary_search(a, x):\n    i = bisect.bisect_left(a, x)\n    return i if i < len(a) and a[i] == x else -1\n\n(binary_search([10, 20, 30], 20), binary_search([10, 20, 30], 25))',
          output: '(1, -1)',
        },
      ],
      gotchas: [
        '`bisect` does NOT verify that the list is sorted — passing an unsorted list silently returns a meaningless index!',
        '`bisect_left(a, x)` always returns an insertion point (even when `x` is missing, up to `len(a)`), so check `i < len(a) and a[i] == x` to confirm an exact match.',
      ],
    },
  ],
};
