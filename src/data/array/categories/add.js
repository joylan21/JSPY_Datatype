// JavaScript Array vs Python list — adding & inserting elements (mutating & non-mutating)

export default {
  js: [
    {
      id: 'push',
      name: 'push()',
      syntax: 'arr.push(element0)\narr.push(element0, element1, ..., elementN)',
      summary:
        'Appends one or more elements to the END of an array in place. Fast O(1) amortized, and the go-to way to grow an array dynamically.',
      returns: 'MUTATES the original array in place and returns the NEW length (a number — NOT the array!).',
      tip: 'arr.push(x) ≈ Python lst.append(x). With multiple args or spread, arr.push(...b) ≈ Python lst.extend(b).',
      equivalent: { lang: 'python', id: 'append', label: 'append() / extend()' },
      args: [
        {
          name: 'element0 … elementN',
          type: 'any',
          optional: true,
          desc: 'Zero or more values to append at the end, in order. Passing an array without ... adds that array as a single nested item; zero args leaves the array unchanged and returns its current length.',
          examples: [
            { code: 'const a = [1, 2];\na.push(3);\na', output: '[1, 2, 3]' },
            { code: 'const a = [1];\na.push(2, 3, 4);\na', output: '[1, 2, 3, 4]', note: 'Multiple items added in order' },
            { code: 'const a = [10, 20];\na.push(30)', output: '3', note: 'Return value is the NEW length!' },
            { code: 'const a = [1, 2];\na.push([3, 4]);\na', output: '[1, 2, [3, 4]]', note: 'Array without ... is nested' },
            { code: 'const a = [1, 2];\na.push(...[3, 4]);\na', output: '[1, 2, 3, 4]', note: 'Spread to append items flatly' },
          ],
        },
      ],
      examples: [
        {
          title: 'Build an array in a loop',
          code: 'const squares = [];\nfor (let i = 1; i <= 4; i++) squares.push(i * i);\nsquares',
          output: '[1, 4, 9, 16]',
        },
      ],
      gotchas: [
        'const x = arr.push(4) stores the number 4 (the new length), NOT the updated array! Never chain array methods right after .push().',
        'arr.push(...hugeArray) with 100k+ items can throw RangeError: Maximum call stack size exceeded because every item becomes a function argument.',
      ],
    },
    {
      id: 'unshift',
      name: 'unshift()',
      syntax: 'arr.unshift(element0)\narr.unshift(element0, element1, ..., elementN)',
      summary:
        'Inserts one or more elements at the START (index 0) of an array in place, shifting all existing items to the right.',
      returns: 'MUTATES the original array in place and returns the NEW length (a number — NOT the array!).',
      tip: 'arr.unshift(x) ≈ Python lst.insert(0, x). Pair it mentally with shift() (which removes from index 0).',
      equivalent: { lang: 'python', id: 'insert', label: 'lst.insert(0, x)' },
      args: [
        {
          name: 'element0 … elementN',
          type: 'any',
          optional: true,
          desc: 'Items to add at the front. When multiple items are passed in ONE call, they keep the exact order written — different from calling unshift() one by one!',
          examples: [
            { code: 'const a = [2, 3];\na.unshift(1);\na', output: '[1, 2, 3]' },
            { code: 'const a = [3, 4];\na.unshift(1, 2);\na', output: '[1, 2, 3, 4]', note: 'Single call keeps chunk order [1, 2]' },
            { code: 'const a = [3, 4];\na.unshift(1);\na.unshift(2);\na', output: '[2, 1, 3, 4]', note: 'Separate calls reverse the order!' },
            { code: "const a = ['b'];\na.unshift('a')", output: '2', note: 'Returns new length' },
          ],
        },
      ],
      examples: [
        {
          title: 'Prepend newest alert to an activity feed',
          code: "const feed = ['Older post'];\nfeed.unshift('Breaking news!');\nfeed",
          output: "['Breaking news!', 'Older post']",
        },
      ],
      gotchas: [
        'unshift() is O(n) because every existing element must shift one index higher — avoid calling it inside tight loops on large arrays.',
        'Just like push(), unshift() returns the new length, NOT the array.',
      ],
    },
    {
      id: 'splice-insert',
      name: 'splice() (insert)',
      syntax: 'arr.splice(start, 0, item1)\narr.splice(start, 0, item1, item2, ..., itemN)',
      summary:
        'With deleteCount set to 0, splice() inserts one or more items BEFORE index start in place without removing anything.',
      returns: 'MUTATES the original array in place and returns [] (an empty array of deleted items, since 0 items were removed).',
      tip: 'arr.splice(i, 0, x) ≈ Python lst.insert(i, x). With multiple items, arr.splice(i, 0, ...items) ≈ Python lst[i:i] = items.',
      equivalent: { lang: 'python', id: 'insert', label: 'insert() / lst[i:i] = [...]' },
      args: [
        {
          name: 'start',
          type: 'integer',
          optional: false,
          desc: 'Index BEFORE which to insert. Negative counts back from the end (-1 inserts BEFORE the last element). If start ≥ arr.length, items are appended at the end.',
          examples: [
            { code: "const a = ['a', 'c'];\na.splice(1, 0, 'b');\na", output: "['a', 'b', 'c']" },
            { code: 'const a = [1, 2, 4];\na.splice(-1, 0, 3);\na', output: '[1, 2, 3, 4]', note: '-1 inserts BEFORE the last item' },
            { code: 'const a = [1, 2];\na.splice(99, 0, 3);\na', output: '[1, 2, 3]', note: 'start ≥ length appends to end' },
          ],
        },
        {
          name: 'deleteCount (0)',
          type: '0',
          optional: false,
          desc: 'Pass 0 so no existing elements are deleted when inserting.',
          examples: [
            { code: 'const a = [10, 20];\na.splice(1, 0, 15)', output: '[]', note: 'Return value is [] (0 items deleted)' },
            { code: 'const a = [10, 20, 30];\na.splice(1, 1, 99);\na', output: '[10, 99, 30]', note: '⚠ deleteCount 1 replaces instead of inserting!' },
          ],
        },
        {
          name: 'item1 … itemN',
          type: 'any',
          optional: false,
          desc: 'One or more elements to insert at start, in order.',
          examples: [
            { code: 'const a = [1, 5];\na.splice(1, 0, 2, 3, 4);\na', output: '[1, 2, 3, 4, 5]' },
            { code: 'const a = [1, 4];\na.splice(1, 0, ...[2, 3]);\na', output: '[1, 2, 3, 4]' },
          ],
        },
      ],
      examples: [
        {
          title: 'Insert into a sorted array at the right spot',
          code: 'const scores = [10, 20, 40, 50];\nconst idx = scores.findIndex(n => n > 30);\nscores.splice(idx, 0, 30);\nscores',
          output: '[10, 20, 30, 40, 50]',
        },
      ],
      gotchas: [
        'Forgetting the 0 (writing arr.splice(1, "b")) treats "b" as deleteCount (NaN → 0) and inserts NOTHING!',
        'In React/Redux state, never call splice() directly on state arrays — use toSpliced() instead.',
      ],
    },
    {
      id: 'index-assign',
      name: 'arr[arr.length] = x',
      syntax: 'arr[arr.length] = value\narr[index] = value',
      summary:
        'Assigning to arr[arr.length] appends one item at the end in place (like push(value)). However, assigning to an index FURTHER beyond length grows the array and leaves empty "holes" in between!',
      returns: 'MUTATES the original array in place; the assignment expression evaluates to the assigned value.',
      tip: 'No Python equivalent! In Python, lst[len(lst)] = x immediately raises IndexError: list assignment index out of range.',
      equivalent: null,
      args: [
        {
          name: 'index',
          type: 'integer ≥ 0',
          optional: false,
          desc: 'At index === arr.length, appends cleanly with no holes. At index > arr.length, creates a sparse array with empty slots up to index - 1. Negative indexes do NOT index from the end!',
          examples: [
            { code: "const a = ['x', 'y'];\na[a.length] = 'z';\na", output: "['x', 'y', 'z']", note: 'Clean append at arr.length' },
            { code: 'const a = [1];\na[4] = 99;\nconsole.log(a, a.length);', output: '[ 1, <3 empty items>, 99 ] 5', note: 'Creates 3 sparse holes!' },
            { code: 'const a = [1, 2];\na[-1] = 99;\nconsole.log(a, a.length);', output: "[ 1, 2, '-1': 99 ] 2", note: '⚠ Attaches object key "-1", length stays 2!' },
          ],
        },
        {
          name: 'value',
          type: 'any',
          optional: false,
          desc: 'Value placed at index (even undefined creates a real slot, distinct from an empty hole).',
          examples: [
            { code: 'const a = [];\na[0] = undefined;\n[a, 0 in a]', output: '[[undefined], true]', note: 'Real slot: 0 in a is true' },
            { code: 'const a = [];\na[1] = 5;\n0 in a', output: 'false', note: 'Skipped slot 0 is a hole: 0 in a is false' },
          ],
        },
      ],
      examples: [
        {
          title: 'Sparse holes are skipped by map()',
          code: 'const a = [1];\na[3] = 4;\na.map(x => x * 10)',
          output: '[ 10, <2 empty items>, 40 ]',
        },
      ],
      gotchas: [
        'Prefer arr.push(x) over arr[arr.length] = x — it is clearer and avoids accidental sparse holes from off-by-one typos.',
        'arr[-1] = x is a silent bug: it attaches a string property "-1" onto the array object without changing elements or length!',
      ],
    },
    {
      id: 'concat',
      name: 'concat()',
      syntax: 'arr.concat(value0)\narr.concat(value0, value1, ..., valueN)',
      summary:
        'Builds and returns a NEW array containing the original elements followed by any values or arrays passed in. Array arguments are unpacked one level deep; non-array values are appended as-is.',
      returns: 'A NEW Array (shallow copy). Does NOT mutate the original array.',
      tip: 'a.concat(b) ≈ Python a + b (and a.concat(x) ≈ Python a + [x], since JS concat accepts bare non-array values too).',
      equivalent: { lang: 'python', id: 'plus-add', label: 'a + [x] / a + b' },
      args: [
        {
          name: 'value0 … valueN',
          type: 'any | Array',
          optional: true,
          desc: 'Values and/or arrays to append. Top-level arrays are flattened one level; nested arrays inside them stay nested.',
          examples: [
            { code: '[1, 2].concat(3)', output: '[1, 2, 3]', note: 'Single value appended' },
            { code: '[1, 2].concat([3, 4], [5])', output: '[1, 2, 3, 4, 5]', note: 'Arrays unpacked one level' },
            { code: '[1, 2].concat([[3, 4]])', output: '[1, 2, [3, 4]]', note: 'Wrap in [ ] to keep inner array nested' },
            { code: 'const a = [1];\nconst b = a.concat(2);\n[a, b]', output: '[[1], [1, 2]]', note: 'Original a is untouched' },
          ],
        },
      ],
      examples: [
        {
          title: 'Non-mutating prepend with [x].concat(arr)',
          code: 'const items = [2, 3];\n[1].concat(items)',
          output: '[1, 2, 3]',
        },
      ],
      gotchas: [
        'In JS, NEVER use + to join arrays: [1, 2] + [3, 4] coerces both to strings and returns "1,23,4"!',
        'Because concat() auto-flattens arrays one level, appending an array AS a single item needs extra brackets: arr.concat([sub]) — or prefer [...arr, sub].',
      ],
    },
    {
      id: 'spread-add',
      name: '[...arr, x] spread',
      syntax: '[...arr, newItem]\n[newItem, ...arr]\n[...arr.slice(0, i), newItem, ...arr.slice(i)]',
      summary:
        'Spreading an existing array inside a new [ ] literal lets you append, prepend, merge, or insert items cleanly without mutating the original. The standard pattern in React and immutable state.',
      returns: 'A NEW Array (shallow copy). Does NOT mutate the original array.',
      tip: '[...a, x] ≈ Python [*a, x] — three dots in JS, one star in Python!',
      equivalent: { lang: 'python', id: 'unpack-add', label: '[*a, x]' },
      args: [
        {
          name: '...arr & new items',
          type: 'iterable + any values',
          optional: false,
          desc: 'Place ...arr anywhere inside [ ] alongside new items or other spreads. Unlike concat(), nested arrays are never unexpectedly flattened.',
          examples: [
            { code: 'const a = [1, 2];\n[...a, 3]', output: '[1, 2, 3]', note: 'Append to end' },
            { code: 'const a = [2, 3];\n[1, ...a]', output: '[1, 2, 3]', note: 'Prepend to start' },
            { code: 'const a = [1, 2];\n[...a, [3, 4]]', output: '[1, 2, [3, 4]]', note: 'Sub-array stays nested (no auto-flatten)' },
            { code: 'const a = [1, 4];\n[...a.slice(0, 1), 2, 3, ...a.slice(1)]', output: '[1, 2, 3, 4]', note: 'Insert at index 1 (or use toSpliced)' },
            { code: 'const ok = true;\n[1, ...(ok ? [2, 3] : []), 4]', output: '[1, 2, 3, 4]', note: 'Conditional spread' },
          ],
        },
      ],
      examples: [
        {
          title: 'Immutable React state update',
          code: "const todos = ['Buy milk'];\nconst nextTodos = [...todos, 'Walk dog'];\n[todos, nextTodos]",
          output: "[['Buy milk'], ['Buy milk', 'Walk dog']]",
        },
      ],
      gotchas: [
        'Avoid arr = [...arr, x] inside a big loop — copying the whole array each iteration turns an O(n) loop into O(n²). Use push() locally instead.',
        'Spreading a sparse array converts empty holes into real undefined elements: [...[1, , 3]] → [1, undefined, 3].',
      ],
    },
    {
      id: 'to-spliced',
      name: 'toSpliced() (insert)',
      syntax: 'arr.toSpliced(start, 0, item1)\narr.toSpliced(start, 0, item1, ..., itemN)',
      summary:
        'Added in ES2023, toSpliced() is the non-mutating twin of splice(). With deleteCount = 0, it returns a brand-new array with the items inserted at start, leaving the original untouched.',
      returns: 'A NEW Array containing the inserted elements (unlike splice(), which mutates and returns the deleted items!).',
      tip: 'arr.toSpliced(i, 0, x) ≈ Python lst[:i] + [x] + lst[i:] — clean immutable insert at any index.',
      equivalent: { lang: 'python', id: 'plus-add', label: 'lst[:i] + [x] + lst[i:]' },
      args: [
        {
          name: 'start',
          type: 'integer',
          optional: false,
          desc: 'Zero-based index before which to insert. Negative values count back from the end.',
          examples: [
            { code: "const a = ['a', 'c'];\nconst b = a.toSpliced(1, 0, 'b');\n[a, b]", output: "[['a', 'c'], ['a', 'b', 'c']]", note: 'a stays unchanged!' },
            { code: '[1, 2, 4].toSpliced(-1, 0, 3)', output: '[1, 2, 3, 4]', note: 'Insert before last item' },
            { code: '[2, 3].toSpliced(0, 0, 1)', output: '[1, 2, 3]', note: 'Immutable prepend' },
          ],
        },
        {
          name: 'deleteCount (0) & item1 … itemN',
          type: '0, ...any',
          optional: false,
          desc: 'Pass 0 for deleteCount followed by any number of items to insert in order.',
          examples: [
            { code: '[1, 5].toSpliced(1, 0, 2, 3, 4)', output: '[1, 2, 3, 4, 5]' },
            { code: '[1, , 3].toSpliced(1, 0, 99)', output: '[ 1, 99, undefined, 3 ]', note: 'Sparse holes become undefined in the copy' },
          ],
        },
      ],
      examples: [
        {
          title: 'Insert card into a hand without mutating',
          code: "const hand = ['Ace', 'King'];\nhand.toSpliced(1, 0, 'Queen')",
          output: "['Ace', 'Queen', 'King']",
        },
      ],
      gotchas: [
        'Notice the return-value flip: splice() returns the DELETED items, whereas toSpliced() returns the NEW updated array!',
        'Do not confuse with arr.with(i, x) — with() REPLACES an existing index and throws RangeError out of bounds, whereas toSpliced(i, 0, x) INSERTS and grows the array.',
      ],
    },
  ],

  python: [
    {
      id: 'append',
      name: 'append()',
      syntax: 'lst.append(x)',
      summary:
        'Adds exactly ONE item to the END of the list in place. Amortized O(1) fast, and the everyday way to build up a list.',
      returns: 'MUTATES the list in place and returns None!',
      tip: 'lst.append(x) ≈ JS arr.push(x) — but append() accepts ONLY 1 argument and returns None (not the new length).',
      equivalent: { lang: 'js', id: 'push', label: 'push(x)' },
      args: [
        {
          name: 'x',
          type: 'any (single object)',
          optional: false,
          desc: 'The single object to place at the end. Even if x is another list, it is added as ONE nested element (use extend() to unpack it).',
          examples: [
            { code: 'a = [1, 2]\na.append(3)\na', output: '[1, 2, 3]' },
            { code: 'a = [1, 2]\na.append([3, 4])\na', output: '[1, 2, [3, 4]]', note: 'List added as a single nested item' },
            { code: 'a = [1]\nprint(a.append(2))', output: 'None', note: 'Returns None!' },
            { code: '[1].append(2, 3)', output: 'TypeError: list.append() takes exactly one argument (2 given)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Collect matching items in a loop',
          code: 'evens = []\nfor n in range(6):\n    if n % 2 == 0:\n        evens.append(n)\nevens',
          output: '[0, 2, 4]',
        },
      ],
      gotchas: [
        '#1 beginner bug: lst = lst.append(x) overwrites lst with None! Always call lst.append(x) as a standalone statement.',
        'Appending the SAME mutable dict/list inside a loop adds multiple references to one object — append a .copy() if each entry must be independent.',
      ],
    },
    {
      id: 'insert',
      name: 'insert()',
      syntax: 'lst.insert(index, x)',
      summary:
        'Inserts a single item x BEFORE position index in place, shifting elements from index onward one position to the right.',
      returns: 'MUTATES the list in place and returns None!',
      tip: 'lst.insert(0, x) ≈ JS arr.unshift(x); lst.insert(i, x) ≈ JS arr.splice(i, 0, x).',
      equivalent: { lang: 'js', id: 'splice-insert', label: 'splice(i, 0, x) / unshift()' },
      args: [
        {
          name: 'index',
          type: 'int',
          optional: false,
          desc: 'Position BEFORE which x is inserted (same spot as lst[:index] + [x] + lst[index:]). Negative values count from the end BEFORE insertion; out-of-range values clamp quietly without IndexError.',
          examples: [
            { code: "a = ['b', 'c']\na.insert(0, 'a')\na", output: "['a', 'b', 'c']", note: 'index 0 prepends to start' },
            { code: "a = ['a', 'c']\na.insert(1, 'b')\na", output: "['a', 'b', 'c']" },
            { code: 'a = [1, 2, 4]\na.insert(-1, 3)\na', output: '[1, 2, 3, 4]', note: '-1 inserts BEFORE the last item, NOT at the end!' },
            { code: 'a = [1, 2]\na.insert(999, 3)\na', output: '[1, 2, 3]', note: 'Out-of-bounds clamps to end (no error)' },
          ],
        },
        {
          name: 'x',
          type: 'any (single object)',
          optional: false,
          desc: 'The single element to insert. Passing a list inserts that list as one nested element.',
          examples: [
            { code: 'a = [1, 4]\na.insert(1, [2, 3])\na', output: '[1, [2, 3], 4]', note: 'Nested! Use a[1:1] = [2, 3] for flat multi-insert' },
            { code: 'a = [1]\nprint(a.insert(0, 0))', output: 'None', note: 'Returns None' },
          ],
        },
      ],
      examples: [
        {
          title: 'Fast O(1) prepend alternative for queues',
          code: 'from collections import deque\nq = deque([2, 3])\nq.appendleft(1)\nlist(q)',
          output: '[1, 2, 3]',
        },
      ],
      gotchas: [
        'lst.insert(-1, x) does NOT append to the end — it lands second-to-last! Always use lst.append(x) for the end.',
        'lst.insert(0, x) is O(n) slow on big lists because every element shifts right; use collections.deque.appendleft() for O(1) queues.',
      ],
    },
    {
      id: 'extend',
      name: 'extend()',
      syntax: 'lst.extend(iterable)',
      summary:
        'Loops over any iterable (list, tuple, set, range, generator, string…) and appends each of its elements to the END of lst in place.',
      returns: 'MUTATES the list in place and returns None!',
      tip: 'lst.extend(other) ≈ JS arr.push(...other) — without JS call-stack limits on huge iterables.',
      equivalent: { lang: 'js', id: 'push', label: 'arr.push(...items)' },
      args: [
        {
          name: 'iterable',
          type: 'iterable (list, tuple, range, set, str, dict, …)',
          optional: false,
          desc: 'Any object you can iterate over. Passing a non-iterable (like an int) raises TypeError; passing a string adds each character individually!',
          examples: [
            { code: 'a = [1, 2]\na.extend([3, 4])\na', output: '[1, 2, 3, 4]' },
            { code: 'a = [1]\na.extend((2, 3))\na', output: '[1, 2, 3]', note: 'Works with tuples, sets, ranges…' },
            { code: 'a = [0]\na.extend(range(1, 4))\na', output: '[0, 1, 2, 3]' },
            { code: "a = ['hi']\na.extend('yo')\na", output: "['hi', 'y', 'o']", note: '⚠ Strings are iterable → split into chars!' },
            { code: '[1, 2].extend(3)', output: "TypeError: 'int' object is not iterable" },
          ],
        },
      ],
      examples: [
        {
          title: 'append() vs extend() side by side',
          code: 'a, b = [1, 2], [1, 2]\na.append([3, 4])\nb.extend([3, 4])\n[a, b]',
          output: '[[1, 2, [3, 4]], [1, 2, 3, 4]]',
        },
      ],
      gotchas: [
        'lst.extend("abc") adds "a", "b", "c" as 3 separate items! To add the whole string, use lst.append("abc").',
        'Like append() and insert(), extend() returns None — never write lst = lst.extend(other).',
      ],
    },
    {
      id: 'iadd',
      name: '+= (in-place extend)',
      syntax: 'lst += iterable',
      summary:
        'Augmented assignment on a list calls __iadd__(), which mutates the existing list IN PLACE just like lst.extend(iterable) — even when other variables reference that same list!',
      returns: 'MUTATES the original list in place (and rebinds the variable to that same list object).',
      tip: 'lst += other ≈ lst.extend(other) ≈ JS arr.push(...other). Watch out: lst += x mutates in place, whereas lst = lst + x creates a NEW list!',
      equivalent: { lang: 'js', id: 'push', label: 'arr.push(...iterable)' },
      args: [
        {
          name: 'iterable (right-hand side)',
          type: 'any iterable',
          optional: false,
          desc: 'Unlike lst + other (which strictly requires two lists), lst += other accepts ANY iterable — tuple, range, set, generator, or string.',
          examples: [
            { code: 'a = [1, 2]\na += [3, 4]\na', output: '[1, 2, 3, 4]' },
            { code: 'a = [1, 2]\na += (3, 4)\na', output: '[1, 2, 3, 4]', note: 'Tuple works with += (would fail with +)' },
            { code: "a = ['a']\na += 'bc'\na", output: "['a', 'b', 'c']", note: '⚠ String unpacked into characters!' },
            { code: 'a = [1]\na += 2', output: "TypeError: 'int' object is not iterable" },
          ],
        },
      ],
      examples: [
        {
          title: '+= mutates aliases vs + creates a new list',
          code: 'a = [1, 2]\nalias = a\na += [3]       # mutates shared list!\n[a, alias]',
          output: '[[1, 2, 3], [1, 2, 3]]',
        },
        {
          title: 'Compare with a = a + [3]',
          code: 'a = [1, 2]\nalias = a\na = a + [3]    # new list, alias untouched\n[a, alias]',
          output: '[[1, 2, 3], [1, 2]]',
        },
      ],
      gotchas: [
        'Passing a list into a function and running param += [x] MUTATES the caller’s list! Use param = param + [x] if you want a separate copy.',
      ],
    },
    {
      id: 'slice-insert',
      name: 'lst[i:i] = [...]',
      syntax: 'lst[i:i] = iterable\nlst[:0] = iterable          # prepend many\nlst[len(lst):] = iterable   # append many',
      summary:
        'Assigning an iterable to an empty zero-width slice lst[i:i] inserts ALL its elements at index i in place without deleting anything. Python’s built-in multi-item splice!',
      returns: 'MUTATES the list in place (statement, no return value).',
      tip: 'lst[i:i] = items ≈ JS arr.splice(i, 0, ...items) — zero-width slice means 0 items deleted.',
      equivalent: { lang: 'js', id: 'splice-insert', label: 'splice(i, 0, ...items)' },
      args: [
        {
          name: 'i:i (empty slice)',
          type: 'int bounds where start == stop',
          optional: false,
          desc: 'Because start and stop are equal, 0 existing items are replaced, and the new items are spliced right before index i.',
          examples: [
            { code: 'a = [1, 5]\na[1:1] = [2, 3, 4]\na', output: '[1, 2, 3, 4, 5]', note: 'Insert 3 items at index 1' },
            { code: 'a = [3, 4]\na[:0] = [1, 2]\na', output: '[1, 2, 3, 4]', note: 'Prepend multiple items in order!' },
            { code: 'a = [1, 2]\na[len(a):] = [3, 4]\na', output: '[1, 2, 3, 4]', note: 'Equivalent to a.extend([3, 4])' },
          ],
        },
        {
          name: 'iterable',
          type: 'iterable',
          optional: false,
          desc: 'Must be an iterable (each item is inserted). Assigning a non-iterable raises TypeError.',
          examples: [
            { code: 'a = [10, 40]\na[1:1] = (20, 30)\na', output: '[10, 20, 30, 40]', note: 'Any iterable works' },
            { code: 'a = [1, 2]\na[1:1] = 99', output: 'TypeError: can only assign an iterable' },
          ],
        },
      ],
      examples: [
        {
          title: 'Prepend chunk in order (unlike looped insert(0, x))',
          code: "log = ['step 3']\nlog[:0] = ['step 1', 'step 2']\nlog",
          output: "['step 1', 'step 2', 'step 3']",
        },
      ],
      gotchas: [
        'Make sure start and stop match (a[1:1], NOT a[1:2]) — a[1:2] = [9, 9] overwrites index 1 instead of purely inserting!',
        'Like extend(), assigning a bare string a[1:1] = "hi" inserts "h" and "i" separately; wrap it as ["hi"].',
      ],
    },
    {
      id: 'unpack-add',
      name: '[*a, x] unpacking',
      syntax: '[*a, new_item]\n[new_item, *a]\n[*a, *b]',
      summary:
        'Star-unpacking inside a list literal builds a brand-new list with extra elements added at the start, end, or between iterables — leaving the originals untouched.',
      returns: 'A NEW list (shallow copy). Does NOT mutate the original list.',
      tip: '[*a, x] ≈ JS [...a, x] — the cleanest non-mutating way to add items or mix lists with other iterables.',
      equivalent: { lang: 'js', id: 'spread-add', label: '[...a, x]' },
      args: [
        {
          name: '*iterable & items',
          type: 'any iterables + any values',
          optional: false,
          desc: 'Unpack one or more iterables (lists, sets, tuples, ranges) alongside plain items in any order.',
          examples: [
            { code: 'a = [1, 2]\n[*a, 3]', output: '[1, 2, 3]', note: 'Non-mutating append' },
            { code: 'a = [2, 3]\n[1, *a]', output: '[1, 2, 3]', note: 'Non-mutating prepend' },
            { code: 'a = [1, 2]\n[*a, [3, 4]]', output: '[1, 2, [3, 4]]', note: 'Without *, inner list stays nested' },
            { code: '[0, *range(1, 3), *(3, 4)]', output: '[0, 1, 2, 3, 4]', note: 'Mix lists, ranges, tuples freely' },
          ],
        },
      ],
      examples: [
        {
          title: 'Original list stays untouched',
          code: 'base = [10, 20]\nwith_fee = [*base, 5]\n[base, with_fee]',
          output: '[[10, 20], [10, 20, 5]]',
        },
      ],
      gotchas: [
        'Avoid a = [*a, x] inside a large loop — copying the entire list every iteration makes it O(n²); use a.append(x) instead.',
      ],
    },
    {
      id: 'plus-add',
      name: 'a + [x] / a + b',
      syntax: 'a + [x]\n[x] + a\na[:i] + [x] + a[i:]',
      summary:
        'The + operator concatenates two lists into a brand-new list without modifying either input. Combined with slicing, a[:i] + [x] + a[i:] is Python’s non-mutating insert at index i.',
      returns: 'A NEW list. Does NOT mutate either operand.',
      tip: 'a + b ≈ JS a.concat(b), and a[:i] + [x] + a[i:] ≈ JS a.toSpliced(i, 0, x). (Remember: in JS, a + b turns arrays into strings!)',
      equivalent: { lang: 'js', id: 'concat', label: 'concat() / toSpliced()' },
      args: [
        {
          name: 'left + right',
          type: 'list + list',
          optional: false,
          desc: 'BOTH sides of + MUST be lists. Wrap single values in [x], or convert tuples/ranges with list() (or use [*a, *b] instead).',
          examples: [
            { code: '[1, 2] + [3]', output: '[1, 2, 3]', note: 'Wrap single item in [ ]' },
            { code: '[0] + [1, 2]', output: '[0, 1, 2]', note: 'Non-mutating prepend' },
            { code: 'a = [10, 20, 40]\na[:2] + [30] + a[2:]', output: '[10, 20, 30, 40]', note: 'Non-mutating insert at index 2' },
            { code: '[1, 2] + 3', output: 'TypeError: can only concatenate list (not "int") to list' },
            { code: '[1, 2] + (3, 4)', output: 'TypeError: can only concatenate list (not "tuple") to list', note: 'Use [*a, *(3, 4)] for mixed iterables' },
          ],
        },
      ],
      examples: [
        {
          title: 'Add a footer without mutating the caller’s list',
          code: "def with_footer(lines):\n    return lines + ['--- END ---']\n\nsrc = ['Hello']\n[with_footer(src), src]",
          output: "[['Hello', '--- END ---'], ['Hello']]",
        },
      ],
      gotchas: [
        'Writing lst + x instead of lst + [x] raises TypeError (unlike JS arr.concat(x) which accepts bare values).',
        'Remember the difference: a = a + [x] builds a NEW list, while a += [x] mutates a in place!',
      ],
    },
  ],
};
