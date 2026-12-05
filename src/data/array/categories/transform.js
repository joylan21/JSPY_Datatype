// Array & List — Transforming (map, filter, reduce, flatten, group…)
// Shape matches src/data/array/js.js and python.js

export default {
  js: [
    {
      id: 'map',
      name: 'map()',
      syntax: 'arr.map(callbackFn)\narr.map(callbackFn, thisArg)',
      summary:
        'Calls a function on every element and returns a NEW array of the same length filled with the returned values. The original array is never modified.',
      returns: 'A NEW Array of the same length; original array is NOT mutated.',
      tip: 'arr.map(x => x * 2) ≈ Python [x * 2 for x in lst] or list(map(lambda x: x * 2, lst)).',
      equivalent: { lang: 'python', id: 'comprehension', label: '[expr for x in lst]' },
      args: [
        {
          name: 'callbackFn',
          type: '(element, index, array) => newElement',
          optional: false,
          desc: 'Called once per assigned element with (element, index, array). Whatever it returns becomes the item at that index in the new array.',
          examples: [
            { code: '[1, 2, 3].map(x => x * 2)', output: '[2, 4, 6]' },
            { code: "['a', 'b'].map((ch, i) => `${i}:${ch}`)", output: "['0:a', '1:b']", note: 'Using index (2nd arg)' },
            { code: '[10, 20].map(n => ({ val: n }))', output: '[{ val: 10 }, { val: 20 }]', note: 'Wrap object literal in ()' },
            { code: '[1, , 3].map(x => x * 2)', output: '[2, <1 empty item>, 6]', note: 'Skips & preserves sparse holes' },
            { code: "[1, 2].map('notFn')", output: 'TypeError: string "notFn" is not a function', note: 'Callback must be a function' },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          default: 'undefined',
          desc: 'Value bound as `this` when executing callbackFn. Ignored by arrow functions (which bind `this` lexically).',
          examples: [
            {
              code: 'const cfg = { mult: 10 };\n[1, 2, 3].map(function (x) { return x * this.mult; }, cfg)',
              output: '[10, 20, 30]',
              note: 'Works with function () { ... }',
            },
            {
              code: 'const cfg = { mult: 10 };\n[1, 2, 3].map(x => x * this?.mult, cfg)',
              output: '[NaN, NaN, NaN]',
              note: 'Arrow functions ignore thisArg!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'The famous parseInt(element, index) trap',
          code: "['1', '2', '3'].map(parseInt);  // calls parseInt('2', 1)!\n['1', '2', '3'].map(Number);    // safe",
          output: '[1, NaN, NaN]\n[1, 2, 3]',
        },
        {
          title: 'Extract one field from objects',
          code: "const users = [{ id: 1, name: 'Ada' }, { id: 2, name: 'Lin' }];\nusers.map(u => u.name);",
          output: "['Ada', 'Lin']",
        },
      ],
      gotchas: [
        "Never write arr.map(parseInt) — map passes (item, index, array), and parseInt uses the 2nd argument as the radix (base)! Use arr.map(Number) or arr.map(s => parseInt(s, 10)).",
        'In arrow functions, x => { id: x } is parsed as a block with a label and returns undefined! Wrap returned object literals in parentheses: x => ({ id: x }).',
        'Do not use map() if you ignore the returned array — use forEach() or for...of for side effects.',
      ],
    },
    {
      id: 'filter',
      name: 'filter()',
      syntax: 'arr.filter(callbackFn)\narr.filter(callbackFn, thisArg)',
      summary:
        'Tests every element with a function and returns a NEW array containing only the items for which the function returned a truthy value.',
      returns: 'A NEW dense Array (0 up to arr.length items); original array is NOT mutated.',
      tip: 'arr.filter(x => x > 0) ≈ Python [x for x in lst if x > 0] or list(filter(fn, lst)).',
      equivalent: { lang: 'python', id: 'comprehension', label: '[x for x in lst if cond]' },
      args: [
        {
          name: 'callbackFn',
          type: '(element, index, array) => unknown (truthy/falsy)',
          optional: false,
          desc: 'Predicate called with (element, index, array). Return truthy to keep the item, falsy to drop it.',
          examples: [
            { code: '[1, 4, 2, 5].filter(x => x > 2)', output: '[4, 5]' },
            { code: "[0, 1, '', 'hi', null, undefined, NaN, false].filter(Boolean)", output: "[1, 'hi']", note: 'Quickly strip all falsy values' },
            { code: '[1, 2, 2, 3, 1].filter((x, i, a) => a.indexOf(x) === i)', output: '[1, 2, 3]', note: 'Deduplicate using index & array' },
            { code: '[1, , 3].filter(() => true)', output: '[1, 3]', note: 'Skips sparse holes — result is always dense' },
            { code: '[1, 2, 3].filter(x => x > 99)', output: '[]', note: 'No matches → empty array' },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          default: 'undefined',
          desc: 'Value used as `this` inside a non-arrow callbackFn.',
          examples: [
            {
              code: 'const bounds = { min: 3, max: 7 };\n[1, 4, 6, 9].filter(function (x) { return x >= this.min && x <= this.max; }, bounds)',
              output: '[4, 6]',
            },
            {
              code: 'const bounds = { min: 3 };\n[1, 4, 6].filter(x => x >= this?.min, bounds)',
              output: '[]',
              note: 'Arrow function ignores thisArg (x >= undefined is false)',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Remove null & undefined WITHOUT losing 0 or ""',
          code: "[0, '', null, 'ok', undefined, false].filter(x => x != null);",
          output: "[0, '', 'ok', false]",
        },
      ],
      gotchas: [
        'arr.filter(Boolean) also deletes legitimate 0, false, and "" values! Use arr.filter(x => x != null) when you only want to strip null and undefined.',
        'filter() shallow-copies kept elements: mutating an object inside the filtered array also mutates it in the original array.',
      ],
    },
    {
      id: 'reduce',
      name: 'reduce()',
      syntax: 'arr.reduce(callbackFn)\narr.reduce(callbackFn, initialValue)',
      summary:
        'Folds an array from left to right into a single value (a number, object, array, Map…) by passing the running result (accumulator) from one step to the next.',
      returns: 'The final accumulated value (any type); original array is NOT mutated.',
      tip: 'arr.reduce(fn, init) ≈ Python functools.reduce(fn, lst, init) — except JS also passes index & array to fn!',
      equivalent: { lang: 'python', id: 'reduce', label: 'functools.reduce()' },
      args: [
        {
          name: 'callbackFn',
          type: '(accumulator, currentValue, currentIndex, array) => nextAccumulator',
          optional: false,
          desc: 'Runs on each element. Whatever it returns becomes `accumulator` for the next element.',
          examples: [
            { code: '[1, 2, 3, 4].reduce((acc, n) => acc + n, 0)', output: '10', note: 'Sum' },
            {
              code: "['a', 'b', 'a'].reduce((acc, ch) => ((acc[ch] = (acc[ch] ?? 0) + 1), acc), {})",
              output: '{ a: 2, b: 1 }',
              note: 'Frequency counter object',
            },
            {
              code: '[10, 20, 30].reduce((acc, n, i, a) => acc + n / a.length, 0)',
              output: '20',
              note: 'Using array (4th arg) for average',
            },
            {
              code: '[1, 2, 3].reduce((acc, n) => { acc + n; }, 0)',
              output: 'undefined',
              note: '⚠ Forgot `return` inside { } → acc becomes undefined!',
            },
          ],
        },
        {
          name: 'initialValue',
          type: 'any',
          optional: true,
          desc: 'Starting value for `accumulator` (callback starts at index 0). If omitted, `arr[0]` is used as `accumulator` and the callback starts at index 1 — and an empty array throws TypeError!',
          examples: [
            { code: '[1, 2, 3].reduce((acc, n) => acc + n, 100)', output: '106', note: 'Starts from 100 at index 0' },
            { code: '[].reduce((acc, n) => acc + n, 0)', output: '0', note: 'Empty array + initialValue → returns initialValue safely' },
            { code: '[].reduce((acc, n) => acc + n)', output: 'TypeError: Reduce of empty array with no initial value', note: '⚠ Empty array without initialValue throws!' },
            { code: '[42].reduce((acc, n) => acc + n)', output: '42', note: '1-item array without initialValue returns item without calling fn' },
          ],
        },
      ],
      examples: [
        {
          title: 'Key an array of objects by id',
          code: "const list = [{ id: 'u1', name: 'Ada' }, { id: 'u2', name: 'Lin' }];\nlist.reduce((byId, u) => ({ ...byId, [u.id]: u }), {});",
          output: "{ u1: { id: 'u1', name: 'Ada' }, u2: { id: 'u2', name: 'Lin' } }",
        },
      ],
      gotchas: [
        'ALWAYS pass initialValue! Without it, [].reduce(fn) throws TypeError, and [{ p: 5 }, { p: 10 }].reduce((s, x) => s + x.p) starts s as { p: 5 }, yielding "[object Object]10"!',
        'Avoid ({ ...acc, [k]: v }) inside reduce on huge arrays (copies the object every step → O(n²)); mutate the fresh accumulator object and return it instead.',
      ],
    },
    {
      id: 'reduce-right',
      name: 'reduceRight()',
      syntax: 'arr.reduceRight(callbackFn)\narr.reduceRight(callbackFn, initialValue)',
      summary:
        'Works just like reduce(), except it processes elements from RIGHT to LEFT (from the last index down to index 0).',
      returns: 'The final accumulated value; original array is NOT mutated.',
      tip: 'No single Python built-in — use functools.reduce(fn, reversed(lst), init).',
      equivalent: null,
      args: [
        {
          name: 'callbackFn',
          type: '(accumulator, currentValue, currentIndex, array) => nextAccumulator',
          optional: false,
          desc: 'Same signature `(acc, cur, index, array)` as reduce(), visited from high index to 0.',
          examples: [
            { code: "['a', 'b', 'c'].reduceRight((acc, ch) => acc + ch, '')", output: "'cba'" },
            { code: '[[1], [2, 3], [4]].reduceRight((acc, cur) => acc.concat(cur), [])', output: '[4, 2, 3, 1]', note: 'Concatenate sub-arrays right-to-left' },
            { code: '[10, 2, 1].reduceRight((acc, n) => acc - n)', output: '-11', note: '(1 - 2) - 10 = -11' },
          ],
        },
        {
          name: 'initialValue',
          type: 'any',
          optional: true,
          desc: 'Starting accumulator value. If omitted, the LAST element is used as initial accumulator and iteration starts from `length - 2`.',
          examples: [
            { code: "['x', 'y', 'z'].reduceRight((acc, k) => ({ [k]: acc }), null)", output: '{ x: { y: { z: null } } }', note: 'Build inside-out nested object' },
            { code: '[].reduceRight((a, b) => a + b, 0)', output: '0' },
            { code: '[].reduceRight((a, b) => a + b)', output: 'TypeError: Reduce of empty array with no initial value' },
          ],
        },
      ],
      examples: [
        {
          title: 'Right-to-left function composition f(g(h(x)))',
          code: 'const compose = (...fns) => x => fns.reduceRight((v, fn) => fn(v), x);\nconst fn = compose(n => n * 2, n => n + 1);\nfn(5);',
          output: '12',
        },
      ],
      gotchas: [
        'Parameter order is still (accumulator, currentValue), NOT (currentValue, accumulator)!',
      ],
    },
    {
      id: 'flat',
      name: 'flat()',
      syntax: 'arr.flat()\narr.flat(depth)',
      summary:
        'Creates a NEW array with sub-array elements unpacked into it recursively up to the specified depth (default 1). Pass Infinity to flatten any nesting depth.',
      returns: 'A NEW flattened Array (also strips empty sparse slots); original is NOT mutated.',
      tip: 'arr.flat() ≈ Python list(chain.from_iterable(lst)) or [x for sub in lst for x in sub].',
      equivalent: { lang: 'python', id: 'flatten', label: 'chain.from_iterable / nested comp' },
      args: [
        {
          name: 'depth',
          type: 'number',
          optional: true,
          default: '1',
          desc: 'How many levels of nested arrays to unwrap. Pass Infinity for arbitrary nesting; <= 0 returns a shallow copy without unwrapping.',
          examples: [
            { code: '[1, [2, [3]]].flat()', output: '[1, 2, [3]]', note: 'Default depth = 1' },
            { code: '[1, [2, [3, [4]]]].flat(2)', output: '[1, 2, 3, [4]]', note: 'Unwrap 2 levels' },
            { code: '[1, [2, [3, [4]]]].flat(Infinity)', output: '[1, 2, 3, 4]', note: 'Flatten all levels!' },
            { code: '[1, [2]].flat(0)', output: '[1, [2]]', note: 'depth <= 0 → no flattening (shallow copy)' },
            { code: '[1, , 3, , 5].flat()', output: '[1, 3, 5]', note: 'Removes empty slots in sparse arrays' },
          ],
        },
      ],
      examples: [
        {
          title: 'Flatten a 2D grid into 1D',
          code: 'const grid = [[1, 2], [3, 4], [5, 6]];\ngrid.flat();',
          output: '[1, 2, 3, 4, 5, 6]',
        },
      ],
      gotchas: [
        'Only unwraps actual Arrays — Sets, Maps, strings, or plain objects inside the array are left as-is (unlike Python chain.from_iterable, which also unpacks strings!).',
      ],
    },
    {
      id: 'flat-map',
      name: 'flatMap()',
      syntax: 'arr.flatMap(callbackFn)\narr.flatMap(callbackFn, thisArg)',
      summary:
        'Maps each element using a function and then flattens the result by ONE level — identical to arr.map(fn).flat(1), but in a single pass. Great for filtering + mapping or expanding 1 item into 0, 1, or many items.',
      returns: 'A NEW Array (flattened 1 level); original array is NOT mutated.',
      tip: 'arr.flatMap(fn) ≈ Python [y for x in lst for y in fn(x)].',
      equivalent: { lang: 'python', id: 'flatten', label: '[y for x in lst for y in fn(x)]' },
      args: [
        {
          name: 'callbackFn',
          type: '(element, index, array) => any | any[]',
          optional: false,
          desc: 'Return [] to remove the item, [newItem] to keep/transform it, or [a, b, ...] to expand it into multiple items.',
          examples: [
            { code: "['it is', 'sunny'].flatMap(s => s.split(' '))", output: "['it', 'is', 'sunny']", note: 'Split sentences into flat word list' },
            { code: '[1, -2, 3, -4].flatMap(n => (n > 0 ? [n * 10] : []))', output: '[10, 30]', note: 'Filter + map in one pass!' },
            { code: '[1, 2].flatMap(x => [x, x * 10])', output: '[1, 10, 2, 20]', note: '1 item → 2 items' },
            { code: '[1, 2].flatMap(x => [[x]])', output: '[[1], [2]]', note: 'Flattens ONLY 1 level deep' },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          default: 'undefined',
          desc: 'Value bound as `this` inside a non-arrow callbackFn.',
          examples: [
            {
              code: "const tok = { sep: '-' };\n['a-b', 'c-d'].flatMap(function (s) { return s.split(this.sep); }, tok)",
              output: "['a', 'b', 'c', 'd']",
            },
            {
              code: "const tok = { sep: '-' };\n['a-b', 'c-d'].flatMap(s => s.split(this?.sep), tok)",
              output: "['a-b', 'c-d']",
              note: 'Arrow function ignores thisArg (split(undefined))',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Collect all tags from blog posts',
          code: "const posts = [{ tags: ['js', 'web'] }, { tags: [] }, { tags: ['py'] }];\nposts.flatMap(p => p.tags);",
          output: "['js', 'web', 'py']",
        },
      ],
      gotchas: [
        'flatMap() cannot take a depth argument — it always flattens 1 level. Use arr.map(fn).flat(Infinity) for deeper nesting.',
      ],
    },
    {
      id: 'group-by',
      name: 'Object.groupBy() / Map.groupBy()',
      syntax: 'Object.groupBy(items, callbackFn)\nMap.groupBy(items, callbackFn)',
      summary:
        'ES2024 static helpers that group elements of any iterable into buckets according to the key returned by callbackFn — preserving element order without needing to sort first!',
      returns: 'Object.groupBy → NEW null-prototype Object of arrays; Map.groupBy → NEW Map of arrays. Original is NOT mutated.',
      tip: 'Object.groupBy(arr, fn) ≈ Python defaultdict(list) loop — and unlike Python itertools.groupby, input does NOT need to be sorted!',
      equivalent: { lang: 'python', id: 'defaultdict-group', label: 'defaultdict(list)' },
      args: [
        {
          name: 'items',
          type: 'iterable',
          optional: false,
          desc: 'Any iterable (Array, Set, String, generator…) whose elements will be grouped.',
          examples: [
            {
              code: "Object.groupBy(['ant', 'bear', 'apple'], w => w[0])",
              output: "[Object: null prototype] { a: ['ant', 'apple'], b: ['bear'] }",
              note: 'Non-adjacent "ant" & "apple" land in the same bucket!',
            },
            {
              code: "Object.groupBy(new Set([1, 2, 3, 4]), n => (n % 2 ? 'odd' : 'even'))",
              output: "[Object: null prototype] { odd: [1, 3], even: [2, 4] }",
              note: 'Works on any iterable',
            },
            {
              code: 'Object.groupBy(null, x => x)',
              output: 'TypeError: Object.groupBy called on null or undefined',
            },
          ],
        },
        {
          name: 'callbackFn',
          type: '(element, index) => key',
          optional: false,
          desc: 'Returns the bucket key for `(element, index)`. Object.groupBy coerces keys to property strings/Symbols; Map.groupBy keeps any key value as-is (booleans, numbers, object references).',
          examples: [
            {
              code: 'Map.groupBy([1, 2, 3, 4], n => n % 2 === 0)',
              output: 'Map(2) { false => [1, 3], true => [2, 4] }',
              note: 'Map.groupBy preserves real boolean/object keys',
            },
            {
              code: "Object.groupBy(['a', 'b', 'c', 'd'], (_, i) => (i % 2 ? 'oddIdx' : 'evenIdx'))",
              output: "[Object: null prototype] { evenIdx: ['a', 'c'], oddIdx: ['b', 'd'] }",
              note: 'Using index (2nd arg)',
            },
            {
              code: 'Object.groupBy([], x => x)',
              output: '[Object: null prototype] {}',
              note: 'Empty input → empty object',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe destructuring with empty-array defaults',
          code: "const stock = [{ item: 'pen', qty: 2 }, { item: 'pad', qty: 10 }];\nconst { low = [], ok = [] } = Object.groupBy(stock, s => (s.qty < 5 ? 'low' : 'ok'));\n[low.length, ok.length];",
          output: '[1, 1]',
        },
      ],
      gotchas: [
        'It is a static method Object.groupBy(arr, fn), NOT arr.groupBy(fn) (which does not exist).',
        'Object.groupBy returns a null-prototype object, so groups.hasOwnProperty is undefined — use Object.hasOwn(groups, key) or `key in groups`.',
        'Buckets with zero matching items are omitted (undefined), so fall back with `groups.urgent ?? []`.',
      ],
    },
  ],

  python: [
    {
      id: 'comprehension',
      name: 'List comprehension',
      syntax: '[expr for item in iterable]\n[expr for item in iterable if condition]\n[a if cond else b for item in iterable]',
      summary:
        'Python’s signature one-liner for transforming and/or filtering any iterable into a NEW list — replacing both .map() and .filter() cleanly.',
      returns: 'A NEW list; original iterable is NOT mutated.',
      tip: '[x * 2 for x in lst if x > 0] ≈ JS lst.filter(x => x > 0).map(x => x * 2) — in a single pass!',
      equivalent: { lang: 'js', id: 'map', label: 'map() / filter()' },
      args: [
        {
          name: 'expr',
          type: 'any expression',
          optional: false,
          desc: 'Transformed value placed into the new list for each kept item.',
          examples: [
            { code: '[x * 2 for x in [1, 2, 3]]', output: '[2, 4, 6]', note: 'Map' },
            { code: "[w.strip().lower() for w in [' Hi ', ' YO ']]", output: "['hi', 'yo']" },
            { code: "[(i, ch) for i, ch in enumerate(['a', 'b'])]", output: "[(0, 'a'), (1, 'b')]", note: 'With index via enumerate()' },
          ],
        },
        {
          name: 'if condition (filter)',
          type: 'boolean expression (at the END)',
          optional: true,
          desc: 'Optional filter clause after `for ... in ...`. Only items where `condition` is truthy are included.',
          examples: [
            { code: '[x for x in [1, 4, 2, 5] if x > 2]', output: '[4, 5]', note: 'Filter only' },
            { code: '[x * 10 for x in [1, -2, 3, -4] if x > 0]', output: '[10, 30]', note: 'Filter + transform in one pass!' },
            { code: "[s for s in ['a', '', 'b', None] if s]", output: "['a', 'b']", note: 'Drop falsy items' },
          ],
        },
        {
          name: 'a if cond else b (ternary)',
          type: 'conditional expression (at the START)',
          optional: true,
          desc: 'Chooses between two values per item WITHOUT changing list length. Written BEFORE `for`.',
          examples: [
            { code: "['even' if x % 2 == 0 else 'odd' for x in [1, 2, 3]]", output: "['odd', 'even', 'odd']" },
            { code: '[x if x >= 0 else 0 for x in [-3, 5, -1]]', output: '[0, 5, 0]', note: 'Clamp negatives to 0' },
          ],
        },
      ],
      examples: [
        {
          title: 'Walrus := avoids computing expensive fn(x) twice',
          code: '[y for x in [1, 2, 3, 4] if (y := x * x) > 5]',
          output: '[9, 16]',
        },
      ],
      gotchas: [
        'Filter `if` goes at the END ([x for x in a if cond]); ternary `a if cond else b` goes at the START. Writing [x if cond for x in a] is a SyntaxError.',
        'For huge streams where you do not need a list in memory, swap [ ] for ( ) to create a lazy generator expression.',
      ],
    },
    {
      id: 'map',
      name: 'map()',
      syntax: 'map(function, iterable, *iterables)\nlist(map(function, iterable, *iterables))',
      summary:
        'Applies a function lazily to every item of one or more iterables. Wrap in list() when you want an actual list.',
      returns: 'A lazy map iterator (wrap in list() for a NEW list); original iterables are NOT mutated.',
      tip: 'list(map(int, strs)) ≈ JS strs.map(Number) — with NO parseInt index trap, plus support for multiple iterables!',
      equivalent: { lang: 'js', id: 'map', label: 'map()' },
      args: [
        {
          name: 'function',
          type: 'callable',
          optional: false,
          desc: 'Function called with 1 item (or N items when N iterables are given). Unlike JS, it does NOT receive index or array.',
          examples: [
            { code: "list(map(int, ['1', '2', '3']))", output: '[1, 2, 3]', note: 'Clean with existing built-in functions!' },
            { code: "list(map(str.upper, ['a', 'b']))", output: "['A', 'B']" },
            { code: 'list(map(lambda x: x * 2, [1, 2, 3]))', output: '[2, 4, 6]' },
            { code: 'list(map(None, [1, 2]))', output: "TypeError: 'NoneType' object is not callable", note: 'None is not valid in Python 3 map()' },
          ],
        },
        {
          name: 'iterable, *iterables',
          type: '1 or more iterables',
          optional: false,
          desc: 'If multiple iterables are passed, `function` receives one argument from each in parallel and stops as soon as the SHORTEST iterable runs out.',
          examples: [
            { code: 'map(abs, [-1, -2])', output: '<map object at 0x...>', note: 'Lazy iterator until consumed' },
            { code: 'list(map(lambda a, b: a + b, [1, 2, 3], [10, 20, 30]))', output: '[11, 22, 33]', note: 'Parallel map across 2 lists!' },
            { code: 'list(map(pow, [2, 3, 99], [3, 2]))', output: '[8, 9]', note: 'Stops at shortest iterable' },
          ],
        },
      ],
      examples: [
        {
          title: 'Parse whitespace-separated numbers',
          code: "list(map(int, '10 20 30'.split()))",
          output: '[10, 20, 30]',
        },
      ],
      gotchas: [
        'map() returns a one-shot iterator, NOT a list — wrap in list() if you need len(), indexing, or a second loop.',
        'Python style prefers [x * 2 for x in lst] over list(map(lambda x: x * 2, lst)); map() shines when passing an already-named function like int or str.strip.',
      ],
    },
    {
      id: 'filter',
      name: 'filter()',
      syntax: 'filter(function, iterable)\nlist(filter(function, iterable))',
      summary:
        'Lazily yields items from an iterable where `function(item)` is truthy (or items that are themselves truthy when `function` is None). Wrap in list() to materialize.',
      returns: 'A lazy filter iterator (wrap in list() for a NEW list); original iterable is NOT mutated.',
      tip: 'list(filter(None, lst)) ≈ JS arr.filter(Boolean).',
      equivalent: { lang: 'js', id: 'filter', label: 'filter()' },
      args: [
        {
          name: 'function',
          type: 'callable | None',
          optional: false,
          desc: '1-argument test function, or None to keep all truthy elements.',
          examples: [
            { code: 'list(filter(lambda x: x > 2, [1, 4, 2, 5]))', output: '[4, 5]' },
            { code: "list(filter(None, [0, 1, '', 'hi', None, False, []]))", output: "[1, 'hi']", note: 'None drops all falsy values' },
            { code: "list(filter(str.isdigit, ['12', 'ab', '3']))", output: "['12', '3']" },
            { code: 'filter(None, [1, 2])', output: '<filter object at 0x...>', note: 'Lazy iterator' },
          ],
        },
        {
          name: 'iterable',
          type: 'iterable',
          optional: false,
          desc: 'Any iterable source (list, str, tuple, set, generator…).',
          examples: [
            { code: "''.join(filter(str.isalpha, 'p3y-t9h!on'))", output: "'python'" },
            { code: 'list(filter(None, []))', output: '[]' },
          ],
        },
      ],
      examples: [
        {
          title: 'Inverted filter with itertools.filterfalse',
          code: 'from itertools import filterfalse\nlist(filterfalse(lambda x: x % 2 == 0, [1, 2, 3, 4]))',
          output: '[1, 3]',
        },
      ],
      gotchas: [
        'filter(None, lst) strips 0, "", [], and False too! Use [x for x in lst if x is not None] when 0 or "" are valid.',
        'Like map(), filter() returns a single-use iterator until wrapped in list().',
      ],
    },
    {
      id: 'starmap',
      name: 'itertools.starmap()',
      syntax: 'from itertools import starmap\nlist(starmap(function, iterable_of_tuples))',
      summary:
        'Like map(), but unpacks each tuple/row as `function(*row)` — ideal when your data is already a list of `(a, b)` pairs.',
      returns: 'A lazy starmap iterator (wrap in list() for a NEW list); original iterable is NOT mutated.',
      tip: 'list(starmap(fn, pairs)) ≈ JS pairs.map(([a, b]) => fn(a, b)).',
      equivalent: { lang: 'js', id: 'map', label: 'arr.map(([a, b]) => ...)' },
      args: [
        {
          name: 'function',
          type: 'callable',
          optional: false,
          desc: 'Callable invoked as `function(*item)` for every sub-iterable.',
          examples: [
            { code: 'from itertools import starmap\nlist(starmap(pow, [(2, 5), (3, 2), (10, 3)]))', output: '[32, 9, 1000]' },
            { code: 'from itertools import starmap\nlist(starmap(lambda w, h: w * h, [(3, 4), (5, 6)]))', output: '[12, 30]' },
          ],
        },
        {
          name: 'iterable_of_tuples',
          type: 'iterable of iterables',
          optional: false,
          desc: 'Each element must itself be an iterable whose items match `function`’s parameters.',
          examples: [
            { code: 'from itertools import starmap\nlist(starmap(max, [[1, 9, 3], [8, 2]]))', output: '[9, 8]' },
            { code: 'from itertools import starmap\nlist(starmap(pow, [2, 3]))', output: "TypeError: 'int' object is not iterable", note: 'Items must be tuples/lists, not scalars' },
          ],
        },
      ],
      examples: [
        {
          title: 'Format (label, score) rows',
          code: "from itertools import starmap\nlist(starmap('{}: {}'.format, [('Ada', 98), ('Lin', 91)]))",
          output: "['Ada: 98', 'Lin: 91']",
        },
      ],
      gotchas: [
        'Use map(fn, a, b) for two separate lists; use starmap(fn, pairs) for one list of tuples.',
      ],
    },
    {
      id: 'reduce',
      name: 'functools.reduce()',
      syntax: 'from functools import reduce\nreduce(function, iterable)\nreduce(function, iterable, initial)',
      summary:
        'Folds an iterable from left to right into a single value using a 2-argument function `function(accumulator, item)`. Lives in `functools` because Python prefers built-ins like `sum()`, `min()`, `max()`, `any()`, and `all()` for everyday cases.',
      returns: 'The single accumulated value; original iterable is NOT mutated.',
      tip: 'functools.reduce(fn, lst, init) ≈ JS arr.reduce(fn, init) — Note arg order: (fn, lst, init), and fn gets ONLY 2 args!',
      equivalent: { lang: 'js', id: 'reduce', label: 'reduce()' },
      args: [
        {
          name: 'function',
          type: '(accumulator, item) => next_accumulator',
          optional: false,
          desc: 'Takes ONLY 2 arguments: `(accumulator, item)` (no index or list argument like JS!).',
          examples: [
            { code: 'from functools import reduce\nreduce(lambda acc, x: acc + x, [1, 2, 3, 4])', output: '10' },
            { code: 'from functools import reduce\nimport operator\nreduce(operator.mul, [2, 3, 4], 1)', output: '24', note: 'Product (also see math.prod)' },
            {
              code: 'from functools import reduce\nreduce(lambda acc, x, i: acc + x, [1, 2])',
              output: "TypeError: <lambda>() missing 1 required positional argument: 'i'",
              note: 'Only 2 args are passed to function!',
            },
          ],
        },
        {
          name: 'iterable',
          type: 'iterable',
          optional: false,
          desc: 'Any iterable to fold left-to-right.',
          examples: [
            { code: "from functools import reduce\nreduce(lambda a, d: a | d, [{'x': 1}, {'y': 2}, {'x': 9}])", output: "{'x': 9, 'y': 2}", note: 'Merge list of dicts' },
            { code: 'from functools import reduce\nreduce(lambda a, b: a + b, [42])', output: '42', note: 'Single item without initial returns item directly' },
          ],
        },
        {
          name: 'initial',
          type: 'any (pass positionally)',
          optional: true,
          desc: 'Starting value placed before the items (and returned as-is when the iterable is empty). Without it, an empty iterable raises TypeError.',
          examples: [
            { code: 'from functools import reduce\nreduce(lambda acc, x: acc + x, [1, 2, 3], 100)', output: '106' },
            { code: 'from functools import reduce\nreduce(lambda acc, x: acc + x, [], 0)', output: '0', note: 'Safe on empty iterable' },
            { code: 'from functools import reduce\nreduce(lambda acc, x: acc + x, [])', output: 'TypeError: reduce() of empty iterable with no initial value' },
          ],
        },
      ],
      examples: [
        {
          title: 'Drill into a nested dict safely',
          code: "from functools import reduce\ndata = {'user': {'profile': {'name': 'Ada'}}}\nreduce(lambda d, k: d.get(k, {}), ['user', 'profile', 'name'], data)",
          output: "'Ada'",
        },
      ],
      gotchas: [
        'Pass `initial` positionally (`reduce(fn, lst, 0)`) — in Python <= 3.13 keyword `initial=0` raises TypeError.',
        'Reach for sum(lst), math.prod(lst), min(lst), max(lst), any(lst), or all(lst) before functools.reduce() — they are faster and much easier to read.',
      ],
    },
    {
      id: 'accumulate',
      name: 'itertools.accumulate()',
      syntax: 'from itertools import accumulate\nlist(accumulate(iterable, func=operator.add, *, initial=None))',
      summary:
        'Like reduce(), except it yields EVERY intermediate running result instead of just the final value — defaults to a running sum (prefix sum)!',
      returns: 'A lazy iterator of running values (wrap in list() for a NEW list); original iterable is NOT mutated.',
      tip: 'No JS built-in! In JS write: let s = 0; arr.map(x => (s += x)).',
      equivalent: null,
      args: [
        {
          name: 'iterable',
          type: 'iterable',
          optional: false,
          desc: 'Input sequence. Empty input yields empty output (unless `initial` is set).',
          examples: [
            { code: 'from itertools import accumulate\nlist(accumulate([1, 2, 3, 4]))', output: '[1, 3, 6, 10]', note: 'Running sum by default!' },
            { code: 'from itertools import accumulate\nlist(accumulate([]))', output: '[]' },
          ],
        },
        {
          name: 'func',
          type: '(acc, item) => next_acc',
          optional: true,
          default: 'operator.add',
          desc: '2-argument binary function such as `operator.mul`, `max`, `min`, or a `lambda`.',
          examples: [
            { code: 'from itertools import accumulate\nimport operator\nlist(accumulate([2, 3, 4], operator.mul))', output: '[2, 6, 24]', note: 'Running product' },
            { code: 'from itertools import accumulate\nlist(accumulate([3, 1, 4, 2, 5], max))', output: '[3, 3, 4, 4, 5]', note: 'Running high-water mark' },
            { code: "from itertools import accumulate\nlist(accumulate(['a', 'b', 'c']))", output: "['a', 'ab', 'abc']" },
          ],
        },
        {
          name: 'initial',
          type: 'any (keyword-only)',
          optional: true,
          default: 'None',
          desc: 'If not None, output starts with `initial` and therefore contains `len(iterable) + 1` elements.',
          examples: [
            { code: 'from itertools import accumulate\nlist(accumulate([1, 2, 3], initial=10))', output: '[10, 11, 13, 16]', note: '4 items out for 3 items in' },
            { code: 'from itertools import accumulate\nlist(accumulate([], initial=0))', output: '[0]' },
          ],
        },
      ],
      examples: [
        {
          title: 'Bank balance after each transaction',
          code: 'from itertools import accumulate\ntx = [100, -30, -20, 50]\nlist(accumulate(tx, initial=500))',
          output: '[500, 600, 570, 550, 600]',
        },
      ],
      gotchas: [
        'Setting initial=0 prepends 0 to the output ([0, 1, 3, 6] instead of [1, 3, 6]) — slice [1:] if you do not want the seed element.',
      ],
    },
    {
      id: 'flatten',
      name: 'chain.from_iterable() / nested comp',
      syntax: 'from itertools import chain\nlist(chain.from_iterable(nested))\n[item for sublist in nested for item in sublist]',
      summary:
        'Python lists have no built-in .flat() method. Flatten one level cleanly with itertools.chain.from_iterable(nested) or a two-loop list comprehension (which also doubles as flatMap!).',
      returns: 'A NEW 1-level flattened list; original nested list is NOT mutated.',
      tip: 'chain.from_iterable(lst) ≈ JS arr.flat(1).  [y for x in lst for y in fn(x)] ≈ JS arr.flatMap(fn).',
      equivalent: { lang: 'js', id: 'flat', label: 'flat() / flatMap()' },
      args: [
        {
          name: 'nested (chain.from_iterable)',
          type: 'iterable of iterables',
          optional: false,
          desc: 'Lazily chains every inner iterable end-to-end (1 level deep). Every outer item MUST be iterable.',
          examples: [
            { code: 'from itertools import chain\nlist(chain.from_iterable([[1, 2], [3], [], [4, 5]]))', output: '[1, 2, 3, 4, 5]' },
            { code: "from itertools import chain\nlist(chain.from_iterable(['ab', 'cd']))", output: "['a', 'b', 'c', 'd']", note: '⚠ Strings are iterable, so they split into chars!' },
            { code: 'from itertools import chain\nlist(chain.from_iterable([1, [2, 3]]))', output: "TypeError: 'int' object is not iterable", note: 'Fails if outer list mixes non-iterables with lists' },
          ],
        },
        {
          name: '[item for sub in nested for item in sub]',
          type: 'nested comprehension',
          optional: true,
          desc: 'Outer loop comes FIRST (`for sub in nested`), inner loop comes SECOND (`for item in sub`) — exact same order as regular nested `for` statements.',
          examples: [
            { code: '[x for row in [[1, 2], [3, 4]] for x in row]', output: '[1, 2, 3, 4]', note: 'Flatten 2D matrix' },
            { code: "[w for s in ['it is', 'sunny'] for w in s.split()]", output: "['it', 'is', 'sunny']", note: 'Idiomatic Python flatMap()!' },
            { code: '[x for row in [[[1]], [[2]]] for x in row]', output: '[[1], [2]]', note: 'Unwraps 1 level' },
          ],
        },
      ],
      examples: [
        {
          title: 'Arbitrary-depth flatten (like JS flat(Infinity))',
          code: 'def flat_inf(xs):\n    out = []\n    for x in xs:\n        out.extend(flat_inf(x) if isinstance(x, list) else [x])\n    return out\n\nflat_inf([1, [2, [3, [4]]]])',
          output: '[1, 2, 3, 4]',
        },
      ],
      gotchas: [
        'Loop order trap: [x for x in row for row in grid] raises NameError! Read nested comprehensions top-down like normal nested for-loops: `for row in grid` then `for x in row`.',
        'Never flatten large lists with sum(nested, []) — it re-copies the list every step (quadratic O(n²) time!).',
      ],
    },
    {
      id: 'groupby',
      name: 'itertools.groupby()',
      syntax: 'from itertools import groupby\n[(k, list(g)) for k, g in groupby(sorted_iterable, key=None)]',
      summary:
        'Groups CONSECUTIVE elements that share the same key (like the Unix `uniq` command). To group all matching items across the whole list, you MUST sort by the same key first!',
      returns: 'A lazy iterator of `(key, group_iterator)` pairs; original iterable is NOT mutated.',
      tip: 'Unlike JS Object.groupBy(), itertools.groupby() ONLY merges adjacent matches — sort first or use defaultdict(list)!',
      equivalent: { lang: 'js', id: 'group-by', label: 'Object.groupBy()' },
      args: [
        {
          name: 'iterable',
          type: 'iterable (sort by key first for full grouping!)',
          optional: false,
          desc: 'Starts a new group every time the key value changes from one item to the next.',
          examples: [
            {
              code: "from itertools import groupby\n[(k, list(g)) for k, g in groupby('AAABBAA')]",
              output: "[('A', ['A', 'A', 'A']), ('B', ['B', 'B']), ('A', ['A', 'A'])]",
              note: 'Consecutive runs: two separate "A" groups!',
            },
            {
              code: "from itertools import groupby\nwords = sorted(['ant', 'bear', 'apple'], key=lambda w: w[0])\n{k: list(g) for k, g in groupby(words, key=lambda w: w[0])}",
              output: "{'a': ['ant', 'apple'], 'b': ['bear']}",
              note: 'Sorted by same key first → one bucket per key',
            },
            {
              code: "from itertools import groupby\n[(k, list(g)) for k, g in groupby(['ant', 'bear', 'apple'], key=lambda w: w[0])]",
              output: "[('a', ['ant']), ('b', ['bear']), ('a', ['apple'])]",
              note: '⚠ Unsorted input splits "a" into two groups!',
            },
          ],
        },
        {
          name: 'key',
          type: 'callable | None',
          optional: true,
          default: 'None',
          desc: 'Function computing the key for each element. None compares elements directly (`x == y`).',
          examples: [
            {
              code: 'from itertools import groupby\nnums = sorted([1, 2, 3, 4], key=lambda n: n % 2)\n{k: list(g) for k, g in groupby(nums, key=lambda n: n % 2)}',
              output: '{0: [2, 4], 1: [1, 3]}',
            },
            {
              code: 'from itertools import groupby\n[k for k, _ in groupby([1, 1, 2, 2, 2, 1])]',
              output: '[1, 2, 1]',
              note: 'Remove consecutive duplicates',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Run-length encoding',
          code: "from itertools import groupby\n[(ch, sum(1 for _ in grp)) for ch, grp in groupby('aaabbc')]",
          output: "[('a', 3), ('b', 2), ('c', 1)]",
        },
      ],
      gotchas: [
        'Forgetting to sort by the exact same `key` first is one of Python’s most common bugs — use defaultdict(list) whenever you want hash-based grouping without sorting.',
        'Materialize each inner group `list(g)` INSIDE the loop! Advancing the outer groupby iterator invalidates the previous `g` iterator (`[(k, g) for k, g in ...]` leaves empty iterators!).',
      ],
    },
    {
      id: 'defaultdict-group',
      name: 'collections.defaultdict(list)',
      syntax: 'from collections import defaultdict\ngroups = defaultdict(list)\nfor item in lst:\n    groups[key_fn(item)].append(item)',
      summary:
        'The idiomatic O(n) Python recipe for grouping items into buckets by key — preserves original order and does NOT require sorting first.',
      returns: 'A NEW defaultdict(list) mapping each key to a list of items; original list is NOT mutated.',
      tip: 'Python’s closest match to JS Object.groupBy() / Map.groupBy()!',
      equivalent: { lang: 'js', id: 'group-by', label: 'Object.groupBy() / Map.groupBy()' },
      args: [
        {
          name: 'default_factory (list)',
          type: 'callable (() => list)',
          optional: false,
          desc: 'Zero-argument callable invoked automatically to create a missing key’s initial value (`list` creates `[]`).',
          examples: [
            {
              code: "from collections import defaultdict\ng = defaultdict(list)\nfor w in ['ant', 'bear', 'apple']:\n    g[w[0]].append(w)\ndict(g)",
              output: "{'a': ['ant', 'apple'], 'b': ['bear']}",
              note: 'Single pass, no sorting needed!',
            },
            {
              code: "from collections import defaultdict\ng = defaultdict(list)\ng['missing']",
              output: '[]',
              note: 'Reading a missing key auto-creates []',
            },
            {
              code: 'from collections import defaultdict\ndefaultdict([])',
              output: 'TypeError: first argument must be callable or None',
              note: 'Pass `list` (the class), NOT `[]`!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Zero-import alternative with dict.setdefault()',
          code: "groups = {}\nfor w in ['ant', 'bear', 'apple']:\n    groups.setdefault(w[0], []).append(w)\ngroups",
          output: "{'a': ['ant', 'apple'], 'b': ['bear']}",
        },
      ],
      gotchas: [
        'Accessing `g[missing_key]` mutates `g` by inserting `missing_key: []`! Use `g.get(key, [])` or convert with `dict(g)` after building.',
      ],
    },
    {
      id: 'batched',
      name: 'itertools.batched()',
      syntax: 'from itertools import batched\nlist(batched(iterable, n))',
      summary:
        'Added in Python 3.12: splits any iterable into fixed-size tuple chunks of length `n` (the final batch may be shorter if items do not divide evenly).',
      returns: 'A lazy iterator of tuples (wrap in list() for a NEW list of batches); original iterable is NOT mutated.',
      tip: 'No JS built-in! In JS: Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n)).',
      equivalent: null,
      args: [
        {
          name: 'iterable',
          type: 'iterable',
          optional: false,
          desc: 'Source items to chunk in order.',
          examples: [
            { code: 'from itertools import batched\nlist(batched([1, 2, 3, 4, 5], 2))', output: '[(1, 2), (3, 4), (5,)]' },
            { code: "from itertools import batched\nlist(batched('abcdef', 3))", output: "[('a', 'b', 'c'), ('d', 'e', 'f')]" },
          ],
        },
        {
          name: 'n',
          type: 'int >= 1',
          optional: false,
          desc: 'Maximum number of elements per batch. Must be >= 1.',
          examples: [
            { code: 'from itertools import batched\nlist(batched([1, 2, 3], 10))', output: '[(1, 2, 3)]', note: 'n > len → single tuple' },
            { code: 'from itertools import batched\nlist(batched([], 3))', output: '[]' },
            { code: 'from itertools import batched\nlist(batched([1, 2], 0))', output: 'ValueError: n must be at least one' },
          ],
        },
      ],
      examples: [
        {
          title: 'Chunk into sub-lists instead of tuples',
          code: 'from itertools import batched\n[list(chunk) for chunk in batched(range(7), 3)]',
          output: '[[0, 1, 2], [3, 4, 5], [6]]',
        },
      ],
      gotchas: [
        'Requires Python 3.12+. Each chunk is a tuple, not a list — wrap with list(chunk) if you need to mutate chunks.',
      ],
    },
  ],
};
