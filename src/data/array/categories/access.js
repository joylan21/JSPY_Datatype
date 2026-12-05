// JavaScript Array vs Python list — accessing elements, ranges & length

export default {
  js: [
    {
      id: 'bracket-index',
      name: 'arr[i]',
      syntax: 'arr[index]\ngrid[row][col]',
      summary:
        'Reads the item at a zero-based position using square brackets. If the index is negative or outside the array bounds, JavaScript quietly returns undefined instead of throwing an error.',
      returns: 'The value at that index (or undefined if out of range / empty slot). Does NOT mutate the array.',
      tip: 'arr[0] === Python lst[0], but out-of-bounds gives undefined in JS vs IndexError in Python.',
      equivalent: { lang: 'python', id: 'bracket-index', label: 'lst[i]' },
      args: [
        {
          name: 'index',
          type: 'integer ≥ 0',
          optional: false,
          desc: 'Zero-based position to read (0 is the first element). JavaScript converts the expression inside [ ] to a property key, so negative numbers look up a plain "-1" object property instead of counting from the end.',
          examples: [
            { code: "const fruits = ['apple', 'banana', 'cherry'];\nfruits[0]", output: "'apple'", note: 'First element is index 0' },
            { code: "['apple', 'banana', 'cherry'][2]", output: "'cherry'" },
            { code: '[10, 20][99]', output: 'undefined', note: 'Out of range → undefined (no error)' },
            { code: '[10, 20][-1]', output: 'undefined', note: 'Negative index does NOT count from the end!' },
            { code: '[[1, 2], [3, 4]][1][0]', output: '3', note: 'Chained brackets for 2D arrays' },
          ],
        },
      ],
      examples: [
        {
          title: 'Middle element with Math.floor()',
          code: "const items = ['a', 'b', 'c', 'd'];\nitems[Math.floor(items.length / 2)]",
          output: "'c'",
        },
        {
          title: 'Fallback default with ??',
          code: 'const scores = [100, 0];\n[scores[1] ?? -1, scores[5] ?? -1]',
          output: '[0, -1]',
        },
      ],
      gotchas: [
        'arr[-1] does NOT read the last item — it looks up the object property "-1", which is almost always undefined. Use arr.at(-1) instead.',
        'Numeric strings work by accident: arr["1"] returns arr[1] because array indexes are string keys under the hood, whereas arr["01"] returns undefined.',
        'Reading an empty slot in a sparse array ([1, , 3][1]) also returns undefined.',
      ],
    },
    {
      id: 'at',
      name: 'at()',
      syntax: 'arr.at(index)',
      summary:
        'Returns the element at the given index, allowing both positive (from the start) and negative (counting back from the end) integers. Added in ES2022 as the clean, Python-style way to read from the end.',
      returns: 'The element at that position, or undefined if the index is out of bounds. Does NOT mutate the array.',
      tip: 'arr.at(-1) ≈ Python lst[-1] — the cleanest way to grab the last element in modern JS.',
      equivalent: { lang: 'python', id: 'negative-index', label: 'lst[-i]' },
      args: [
        {
          name: 'index',
          type: 'integer',
          optional: false,
          desc: 'Zero-based index if ≥ 0, or relative to the end if < 0 (-1 is the last item, -2 is second-to-last). Decimals are truncated toward zero; out-of-range values return undefined.',
          examples: [
            { code: "['a', 'b', 'c'].at(0)", output: "'a'" },
            { code: "['a', 'b', 'c'].at(-1)", output: "'c'", note: 'Last item' },
            { code: "['a', 'b', 'c'].at(-2)", output: "'b'", note: 'Second from the end' },
            { code: '[10, 20].at(5)', output: 'undefined', note: 'Out of bounds (positive or negative) → undefined' },
            { code: '[10, 20, 30].at(-1.9)', output: '30', note: 'Decimals truncate toward 0 (-1.9 → -1)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Great at the end of method chains',
          code: "'report.final.pdf'.split('.').at(-1)",
          output: "'pdf'",
        },
        {
          title: 'Empty array safely gives undefined',
          code: '[].at(-1)',
          output: 'undefined',
        },
      ],
      gotchas: [
        'at() is read-only — you cannot assign to it (arr.at(-1) = 99 is a SyntaxError). Use arr[arr.length - 1] = 99 or arr.with(-1, 99).',
        'Calling arr.at() with no argument converts undefined to 0 and returns arr[0], NOT undefined.',
      ],
    },
    {
      id: 'last-element',
      name: 'arr[arr.length - 1]',
      syntax: 'arr[arr.length - 1]',
      summary:
        'The classic idiom for reading (or updating) the last element of an array using its length property. Still essential whenever you need to assign to the last slot in place.',
      returns: 'The last element of the array, or undefined if the array is empty. Does NOT mutate when reading.',
      tip: 'arr[arr.length - 1] ≈ Python lst[-1]. Prefer arr.at(-1) when just reading, especially on chained expressions.',
      equivalent: { lang: 'python', id: 'negative-index', label: 'lst[-1]' },
      args: [
        {
          name: 'arr.length - 1',
          type: 'integer',
          optional: false,
          desc: 'Since indexes start at 0, the last element of a non-empty array sits at length - 1. On an empty array, 0 - 1 evaluates to -1, so arr[-1] safely returns undefined.',
          examples: [
            { code: "const stack = ['first', 'second', 'top'];\nstack[stack.length - 1]", output: "'top'" },
            { code: 'const empty = [];\nempty[empty.length - 1]', output: 'undefined', note: 'empty[-1] → undefined' },
            { code: 'const single = [42];\nsingle[single.length - 1]', output: '42', note: 'length 1 → index 0' },
            { code: 'const nums = [10, 20, 30];\nnums[nums.length - 2]', output: '20', note: 'Second from the end' },
          ],
        },
      ],
      examples: [
        {
          title: 'Updating the last item in place (where at(-1) cannot be used)',
          code: 'const scores = [10, 20, 30];\nscores[scores.length - 1] += 5;\nscores',
          output: '[10, 20, 35]',
        },
      ],
      gotchas: [
        'Forgetting the - 1 is the #1 off-by-one bug: arr[arr.length] is ALWAYS one past the end and returns undefined.',
      ],
    },
    {
      id: 'length',
      name: 'arr.length',
      syntax: 'arr.length',
      summary:
        'A built-in numeric property (not a method!) holding the number of slots in the array — specifically, one more than the highest numeric index. Reading it is instant O(1).',
      returns: 'A non-negative integer (0 to 2³² - 1). Reading length does NOT mutate the array (though assigning to it does!).',
      tip: 'arr.length ≈ Python len(lst) — property in JS (no parentheses!), built-in function in Python.',
      equivalent: { lang: 'python', id: 'len', label: 'len(lst)' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Access .length as a property without parentheses. Calling arr.length() throws a TypeError because length is a number.',
          examples: [
            { code: "['a', 'b', 'c'].length", output: '3' },
            { code: '[].length', output: '0', note: 'Empty array has length 0' },
            { code: '[1, , 3].length', output: '3', note: 'Counts empty slots (holes) too!' },
            { code: 'const a = [1, 2];\na.length()', output: 'TypeError: a.length is not a function', note: 'Property, NOT a method!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Check if an array is empty',
          code: 'const cart = [];\ncart.length === 0',
          output: 'true',
        },
        {
          title: 'Sparse array length = highest index + 1',
          code: "const a = [];\na[99] = 'x';\na.length",
          output: '100',
        },
      ],
      gotchas: [
        'Unlike Python, empty arrays [] are truthy in JS (Boolean([]) === true)! Always check arr.length === 0 or !arr.length.',
        'arr.length is writable: setting arr.length = 0 wipes the array in place, and arr.length = 2 deletes everything from index 2 onward!',
      ],
    },
    {
      id: 'destructuring',
      name: 'const [a, b, ...rest] = arr',
      syntax: 'const [a, b] = arr;\nconst [a = defaultVal, , c] = arr;\nconst [first, ...rest] = arr;',
      summary:
        'Array destructuring unpacks elements by position into variables in a single statement. You can skip unwanted slots with commas, supply fallback defaults, and collect remaining items with ...rest.',
      returns: 'Binds new variables (or assigns to existing ones). Does NOT mutate the source array — ...rest creates a NEW shallow-copied Array.',
      tip: 'const [a, ...rest] = arr ≈ Python a, *rest = lst — JS silently ignores extra/missing items, whereas Python requires an exact count unless * is used.',
      equivalent: { lang: 'python', id: 'unpacking', label: 'a, b, *rest = lst' },
      args: [
        {
          name: 'a, b (positional bindings)',
          type: 'identifiers | nested patterns',
          optional: true,
          desc: 'Variables matched left-to-right from index 0. Extra items in the array are ignored; missing items become undefined.',
          examples: [
            { code: 'const [x, y] = [10, 20, 30];\n[x, y]', output: '[10, 20]', note: 'Extra item (30) is ignored' },
            { code: 'const [a, b] = [10];\n[a, b]', output: '[10, undefined]', note: 'Missing item → undefined (no error)' },
            { code: 'const [p, [q, r]] = [1, [2, 3]];\n[p, q, r]', output: '[1, 2, 3]', note: 'Nested destructuring' },
          ],
        },
        {
          name: ', (comma skipping)',
          type: 'empty slot',
          optional: true,
          desc: 'Leave a blank before a comma to skip that index without creating an unused variable.',
          examples: [
            { code: "const [, second, , fourth] = ['a', 'b', 'c', 'd'];\n[second, fourth]", output: "['b', 'd']" },
            { code: 'const [, , third] = [1, 2];\nthird', output: 'undefined' },
          ],
        },
        {
          name: '= defaultVal',
          type: 'any expression',
          optional: true,
          desc: 'Fallback value evaluated ONLY when the element is strictly undefined (or missing). null does NOT trigger the default!',
          examples: [
            { code: 'const [a = 1, b = 2] = [99];\n[a, b]', output: '[99, 2]' },
            { code: 'const [a = 1, b = 2] = [undefined, null];\n[a, b]', output: '[1, null]', note: 'null is kept; only undefined triggers default' },
            { code: 'const [x = 5] = [];\nx', output: '5' },
          ],
        },
        {
          name: '...rest',
          type: 'rest element (must be last)',
          optional: true,
          desc: 'Collects all remaining elements into a new Array (or [] if none remain). Must be the very last item in the brackets.',
          examples: [
            { code: 'const [head, ...tail] = [1, 2, 3, 4];\n[head, tail]', output: '[1, [2, 3, 4]]' },
            { code: 'const [only, ...rest] = [42];\n[only, rest]', output: '[42, []]', note: 'Empty array when nothing is left' },
            { code: 'const [a, ...mid, z] = [1, 2, 3];', output: 'SyntaxError: Rest element must be last element', note: 'Unlike Python, ...rest cannot go in the middle!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Swap two variables in place',
          code: 'let a = 1, b = 2;\n[a, b] = [b, a];\n[a, b]',
          output: '[2, 1]',
        },
        {
          title: 'Unpack split() results directly',
          code: "const [user, domain] = 'ada@lovelace.org'.split('@');\n[user, domain]",
          output: "['ada', 'lovelace.org']",
        },
      ],
      gotchas: [
        'Destructuring null or undefined throws TypeError: Cannot destructure non-iterable. Guard with const [a] = maybeArr ?? [].',
        'Starting a line with [a, b] = [b, a] when the previous line omits semicolons can parse as property access! Always keep semicolons before leading [.',
      ],
    },
    {
      id: 'slice-read',
      name: 'slice()',
      syntax: 'arr.slice()\narr.slice(start)\narr.slice(start, end)',
      summary:
        'Extracts a contiguous range of elements from start up to (but not including) end into a brand-new array. Negative indexes count backward from the end, and out-of-range bounds are safely clamped.',
      returns: 'A NEW Array containing the extracted elements (shallow copy). Does NOT mutate the original array.',
      tip: 'arr.slice(start, end) ≈ Python lst[start:stop] — same half-open [start, end) range and negative index rules, just without a step argument.',
      equivalent: { lang: 'python', id: 'slicing', label: 'lst[start:stop:step]' },
      args: [
        {
          name: 'start',
          type: 'integer',
          optional: true,
          default: '0',
          desc: 'Zero-based index at which to begin extraction (inclusive). Negative values count from the end (-2 means last 2 items). If start ≥ arr.length, returns [].',
          examples: [
            { code: '[10, 20, 30, 40].slice(1)', output: '[20, 30, 40]' },
            { code: '[10, 20, 30, 40].slice(-2)', output: '[30, 40]', note: 'Last 2 elements' },
            { code: '[10, 20, 30].slice(99)', output: '[]', note: 'Past the end → empty array' },
            { code: '[10, 20, 30].slice()', output: '[10, 20, 30]', note: 'Omitted → shallow copy from 0' },
          ],
        },
        {
          name: 'end',
          type: 'integer',
          optional: true,
          default: 'arr.length',
          desc: 'Zero-based index BEFORE which to stop extraction (exclusive). Negative values count from the end (-1 drops the last item). If end ≤ start after normalization, returns [].',
          examples: [
            { code: '[10, 20, 30, 40, 50].slice(1, 4)', output: '[20, 30, 40]', note: 'Indexes 1, 2, 3 (index 4 excluded)' },
            { code: '[10, 20, 30, 40].slice(0, -1)', output: '[10, 20, 30]', note: 'Everything except the last item' },
            { code: '[10, 20, 30, 40].slice(3, 1)', output: '[]', note: 'end ≤ start → []' },
            { code: '[10, 20].slice(0, 100)', output: '[10, 20]', note: 'Clamped to arr.length' },
          ],
        },
      ],
      examples: [
        {
          title: 'Paginate an array (page 2, pageSize 3)',
          code: "const items = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];\nconst page = 2, size = 3;\nitems.slice((page - 1) * size, page * size)",
          output: "['d', 'e', 'f']",
        },
        {
          title: 'First N and last N items',
          code: 'const nums = [1, 2, 3, 4, 5];\n[nums.slice(0, 2), nums.slice(-2)]',
          output: '[[1, 2], [4, 5]]',
        },
      ],
      gotchas: [
        'Do NOT confuse slice() (reads a range, never mutates) with splice() (inserts/removes in place, MUTATES!).',
        'JS slice() has no step parameter like Python lst[::2]. Use arr.filter((_, i) => i % 2 === 0) instead.',
      ],
    },
  ],

  python: [
    {
      id: 'bracket-index',
      name: 'lst[i]',
      syntax: 'lst[index]\ngrid[row][col]',
      summary:
        'Reads the item at zero-based position index. Unlike JavaScript, Python is strict: accessing an index ≥ len(lst) immediately raises an IndexError instead of returning None.',
      returns: 'The element at that position. Does NOT mutate the list.',
      tip: 'lst[0] === JS arr[0], but out-of-range raises IndexError in Python vs returning undefined in JS!',
      equivalent: { lang: 'js', id: 'bracket-index', label: 'arr[i]' },
      args: [
        {
          name: 'index',
          type: 'int',
          optional: false,
          desc: 'Zero-based integer index (0 to len(lst) - 1, or negative from -1 to -len(lst)). Passing a float or string raises TypeError; out-of-range raises IndexError.',
          examples: [
            { code: "fruits = ['apple', 'banana', 'cherry']\nfruits[0]", output: "'apple'", note: 'First item is index 0' },
            { code: "['apple', 'banana', 'cherry'][2]", output: "'cherry'" },
            { code: '[10, 20][5]', output: 'IndexError: list index out of range', note: 'Strict bounds check!' },
            { code: '[10, 20][1.0]', output: 'TypeError: list indices must be integers or slices, not float' },
            { code: '[[1, 2], [3, 4]][1][0]', output: '3', note: '2D nested indexing' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe access helper (dict.get style)',
          code: 'def get_at(lst, i, default=None):\n    return lst[i] if -len(lst) <= i < len(lst) else default\n\n[get_at([10, 20], 1), get_at([10, 20], 9, -1)]',
          output: '[20, -1]',
        },
      ],
      gotchas: [
        'Lists do NOT have a .get(i, default) method like dicts do — check bounds first or catch IndexError.',
        'Booleans are a subclass of int in Python (True == 1, False == 0), so [10, 20][True] surprisingly returns 20!',
      ],
    },
    {
      id: 'negative-index',
      name: 'lst[-i]',
      syntax: 'lst[-1]\nlst[-k]',
      summary:
        'Negative integers inside square brackets count backward from the end of the list: -1 is the last item, -2 is second-to-last, and -len(lst) is the first item.',
      returns: 'The element at len(lst) - i. Does NOT mutate the list.',
      tip: 'lst[-1] ≈ JS arr.at(-1) (or arr[arr.length - 1]). Remember: in JS, arr[-1] is undefined!',
      equivalent: { lang: 'js', id: 'at', label: 'arr.at(-i)' },
      args: [
        {
          name: '-i',
          type: 'negative int (-len(lst) … -1)',
          optional: false,
          desc: 'Offset from the end of the list. Python internally adds len(lst) once; if the result is still < 0 (empty list or -i < -len(lst)), it raises IndexError.',
          examples: [
            { code: "['a', 'b', 'c'][-1]", output: "'c'", note: 'Last item' },
            { code: "['a', 'b', 'c'][-2]", output: "'b'", note: 'Second from the end' },
            { code: "['a', 'b', 'c'][-3]", output: "'a'", note: '-len(lst) reaches index 0' },
            { code: '[][-1]', output: 'IndexError: list index out of range', note: 'Empty list still raises IndexError!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Update the last item in place',
          code: 'scores = [10, 20, 30]\nscores[-1] = 99\nscores',
          output: '[10, 20, 99]',
        },
        {
          title: 'Safe last item on a possibly-empty list',
          code: 'items = []\nlast = items[-1] if items else None\nprint(last)',
          output: 'None',
        },
      ],
      gotchas: [
        'Watch out for accidental negative indexes from math bugs: lst[i - 1] when i == 0 silently wraps around to lst[-1] instead of raising an error!',
      ],
    },
    {
      id: 'len',
      name: 'len(lst)',
      syntax: 'len(lst)',
      summary:
        'Built-in function that returns the number of items in a list (or any other sized collection). Python stores the length in the list header, so len(lst) always runs in O(1) constant time.',
      returns: 'A non-negative int. Does NOT mutate the list.',
      tip: 'len(lst) ≈ JS arr.length — standalone built-in function in Python vs property in JS.',
      equivalent: { lang: 'js', id: 'length', label: 'arr.length' },
      args: [
        {
          name: 's (lst)',
          type: 'sized object (list, tuple, str, dict, set, range, …)',
          optional: false,
          desc: 'Any object implementing __len__(). Passing a lazy generator or number raises TypeError.',
          examples: [
            { code: "len(['a', 'b', 'c'])", output: '3' },
            { code: 'len([])', output: '0' },
            { code: 'len([[1, 2], [3, 4, 5]])', output: '2', note: 'Counts top-level items only' },
            { code: 'len(x for x in range(5))', output: "TypeError: object of type 'generator' has no len()" },
          ],
        },
      ],
      examples: [
        {
          title: 'Idiomatic emptiness check (PEP 8)',
          code: 'cart = []\n[not cart, bool([1, 2])]',
          output: '[True, True]',
        },
      ],
      gotchas: [
        'Writing lst.length or lst.len() raises AttributeError — len() is always a built-in function.',
        'In Python, [] is falsy (unlike JS where [] is truthy!), so prefer if not lst: over if len(lst) == 0:.',
      ],
    },
    {
      id: 'unpacking',
      name: 'a, b, *rest = lst',
      syntax: 'a, b = lst\na, *rest = lst\nfirst, *middle, last = lst',
      summary:
        'Sequence unpacking assigns list elements to variables by position. Without *, the variable count must match len(lst) exactly; adding one starred *target captures any surplus items into a new list — at the end, middle, or start!',
      returns: 'Binds variables. Does NOT mutate the original list — the starred variable always receives a NEW list.',
      tip: 'a, *rest = lst ≈ JS const [a, ...rest] = arr — Python allows *middle anywhere, whereas JS ...rest must be last (and JS has = defaults, which Python unpacking lacks).',
      equivalent: { lang: 'js', id: 'destructuring', label: 'const [a, ...rest] = arr' },
      args: [
        {
          name: 'a, b (positional targets)',
          type: 'variables | nested patterns',
          optional: false,
          desc: 'Without a starred target, the number of variables MUST equal len(lst) or Python raises ValueError. Use _ by convention to ignore unwanted positions.',
          examples: [
            { code: 'x, y = [10, 20]\n[x, y]', output: '[10, 20]' },
            { code: '_, second, _ = [10, 20, 30]\nsecond', output: '20', note: '_ marks ignored positions by convention' },
            { code: 'a, b = [10, 20, 30]', output: 'ValueError: too many values to unpack (expected 2)' },
            { code: 'a, b, c = [10, 20]', output: 'ValueError: not enough values to unpack (expected 3, got 2)' },
          ],
        },
        {
          name: '*rest (starred target)',
          type: 'single *variable (start, middle, or end)',
          optional: true,
          desc: 'At most ONE starred variable may appear per unpacking level. It captures 0 or more items as a new list (even when unpacking a tuple or string).',
          examples: [
            { code: 'head, *tail = [1, 2, 3, 4]\n[head, tail]', output: '[1, [2, 3, 4]]' },
            { code: 'first, *mid, last = [10, 20, 30, 40]\n[first, mid, last]', output: '[10, [20, 30], 40]', note: '*mid in the middle — impossible with JS ...rest!' },
            { code: '*init, last = [1, 2, 3]\n[init, last]', output: '[[1, 2], 3]', note: '*init at the start' },
            { code: 'only, *rest = [42]\n[only, rest]', output: '[42, []]', note: 'Zero remaining items → []' },
          ],
        },
      ],
      examples: [
        {
          title: 'Swap variables without a temp',
          code: 'a, b = 1, 2\na, b = b, a\n[a, b]',
          output: '[2, 1]',
        },
        {
          title: 'Nested unpacking',
          code: "city, (lat, lon) = ['Paris', [48.85, 2.35]]\n[city, lat, lon]",
          output: "['Paris', 48.85, 2.35]",
        },
      ],
      gotchas: [
        'Python unpacking has NO inline default syntax — unlike JS const [a = 1] = arr.',
        'Only ONE *starred variable is allowed per unpacking level: *a, *b = [1, 2, 3] is a SyntaxError.',
      ],
    },
    {
      id: 'slicing',
      name: 'lst[start:stop:step]',
      syntax: 'lst[start:stop]\nlst[start:stop:step]\nlst[:]    # shallow copy',
      summary:
        'Extracts a sub-list from start up to (excluding) stop, taking every step-th element. Slicing is completely forgiving: out-of-range bounds are clamped and never raise IndexError.',
      returns: 'A NEW list (shallow copy of the selected slice). Does NOT mutate the original list.',
      tip: 'lst[a:b] ≈ JS arr.slice(a, b) — plus Python adds a third :step slot (like lst[::-1] to reverse).',
      equivalent: { lang: 'js', id: 'slice-read', label: 'arr.slice(start, end)' },
      args: [
        {
          name: 'start',
          type: 'int | None',
          optional: true,
          default: '0 (or len(lst) - 1 if step < 0)',
          desc: 'Inclusive starting index. Negative counts from the end.',
          examples: [
            { code: '[10, 20, 30, 40][1:]', output: '[20, 30, 40]' },
            { code: '[10, 20, 30, 40][-2:]', output: '[30, 40]', note: 'Last 2 items' },
            { code: '[10, 20, 30][99:]', output: '[]', note: 'Out of bounds → [], never IndexError' },
          ],
        },
        {
          name: 'stop',
          type: 'int | None',
          optional: true,
          default: 'len(lst) (or before index 0 if step < 0)',
          desc: 'Exclusive stopping index. Negative counts from the end.',
          examples: [
            { code: '[10, 20, 30, 40, 50][1:4]', output: '[20, 30, 40]' },
            { code: '[10, 20, 30, 40][:-1]', output: '[10, 20, 30]', note: 'All except the last' },
            { code: '[10, 20][0:100]', output: '[10, 20]', note: 'Clamped to len(lst)' },
          ],
        },
        {
          name: 'step',
          type: 'int (non-zero) | None',
          optional: true,
          default: '1',
          desc: 'Stride between elements. Negative step walks right-to-left; step == 0 raises ValueError.',
          examples: [
            { code: '[0, 1, 2, 3, 4, 5][::2]', output: '[0, 2, 4]', note: 'Every 2nd item' },
            { code: '[1, 2, 3, 4][::-1]', output: '[4, 3, 2, 1]', note: 'Reversed copy' },
            { code: '[0, 1, 2, 3, 4][4:1:-1]', output: '[4, 3, 2]', note: 'Count down from index 4 to >1' },
            { code: '[1, 2, 3][::0]', output: 'ValueError: slice step cannot be zero' },
          ],
        },
      ],
      examples: [
        {
          title: 'Split into head chunk and remainder',
          code: 'nums = [1, 2, 3, 4, 5, 6]\n[nums[:3], nums[3:]]',
          output: '[[1, 2, 3], [4, 5, 6]]',
        },
      ],
      gotchas: [
        'With a negative step, start must sit to the RIGHT of stop: [1, 2, 3, 4][1:3:-1] returns []!',
        'Slices copy references (shallow copy): mutating a nested list inside lst[:] also mutates it in lst.',
      ],
    },
    {
      id: 'slice-object',
      name: 'slice() object',
      syntax: 's = slice(stop)\ns = slice(start, stop, step)\nlst[s]',
      summary:
        'The built-in slice() constructor builds a reusable slice object that you can name and pass into lst[s]. Handy for replacing magic numbers when reading fixed-column rows.',
      returns: 'slice() returns a slice object; lst[s] returns a NEW list without mutating lst.',
      tip: 'No built-in slice object in JS — write a small helper like const firstTwo = arr => arr.slice(0, 2).',
      equivalent: null,
      args: [
        {
          name: 'start, stop, step',
          type: 'int | None',
          optional: true,
          desc: 'Same semantics as start:stop:step. With 1 argument slice(stop), start and step default to None.',
          examples: [
            { code: 'FIRST_TWO = slice(2)\n[10, 20, 30, 40][FIRST_TWO]', output: '[10, 20]' },
            { code: 'MIDDLE = slice(1, -1)\n[10, 20, 30, 40][MIDDLE]', output: '[20, 30]' },
            { code: 'EVENS = slice(0, None, 2)\n[0, 1, 2, 3, 4][EVENS]', output: '[0, 2, 4]' },
          ],
        },
      ],
      examples: [
        {
          title: 'Named column ranges on tabular data',
          code: "row = ['2026', 'Ada', '98', 'PASS']\nMETA, RESULT = slice(0, 2), slice(2, 4)\n[row[META], row[RESULT]]",
          output: "[['2026', 'Ada'], ['98', 'PASS']]",
        },
      ],
      gotchas: [
        'Inside brackets use colons lst[1:3]; inside slice() use commas slice(1, 3) — writing slice(1:3) is a SyntaxError.',
      ],
    },
  ],
};
