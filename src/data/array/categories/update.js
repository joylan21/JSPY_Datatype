// Updating / replacing items — JS Array vs Python list

export default {
  js: [
    {
      id: 'index-assign',
      name: 'arr[i] = x',
      syntax: 'arr[index] = value\narr[index] += value   // compound assignment works too',
      summary:
        'Replaces the item at a position by assigning to it with square brackets. Indexes start at 0. This is the most common way to change one item.',
      returns: 'MUTATES the original array. The expression itself evaluates to the assigned value.',
      tip: 'arr[i] = x is identical in Python: lst[i] = x. But JS does NOT support negative indexes here (Python does).',
      equivalent: { lang: 'python', id: 'index-assign', label: 'lst[i] = x' },
      args: [
        {
          name: 'index',
          type: 'number (integer ≥ 0)',
          optional: false,
          desc: 'Position to write to. If it is past the end, the array GROWS and any gap becomes empty slots (holes). A negative number does NOT count from the end — it creates a normal object property instead.',
          examples: [
            { code: 'const a = [1, 2, 3];\na[0] = 99;\na', output: '[99, 2, 3]' },
            { code: 'const a = [1, 2, 3];\na[a.length - 1] = 0;\na', output: '[1, 2, 0]', note: 'Last item: use length - 1' },
            { code: 'const a = [1, 2, 3];\na[5] = 6;\na', output: '[1, 2, 3, <2 empty items>, 6]', note: 'No error! Array grows with holes' },
            { code: 'const a = [1, 2, 3];\na[-1] = 0;\na', output: "[1, 2, 3, '-1': 0]", note: 'Trap: adds a property called "-1", the last item is unchanged' },
          ],
        },
        {
          name: 'value',
          type: 'any',
          optional: false,
          desc: 'The new value to store. Any type is allowed, even a different type from the old item.',
          examples: [
            { code: "const a = [1, 2, 3];\na[1] = 'two';\na", output: "[1, 'two', 3]", note: 'Types can be mixed' },
            { code: 'const a = [1, 2, 3];\na[1] *= 10;\na', output: '[1, 20, 3]', note: 'Compound assignment reads then writes' },
            { code: 'const a = [1, 2, 3];\nconsole.log(a[0] = 7);', output: '7', note: 'An assignment evaluates to the value' },
          ],
        },
      ],
      examples: [
        { title: 'const arrays can still be modified', code: "const colors = ['red', 'green'];\ncolors[1] = 'blue';\nconsole.log(colors);", output: "['red', 'blue']" },
        { title: 'Update an object inside an array', code: "const users = [{ name: 'Ann', age: 30 }];\nusers[0].age = 31;\nconsole.log(users);", output: "[{ name: 'Ann', age: 31 }]" },
        { title: 'Double every item in place', code: 'const nums = [1, 2, 3];\nfor (let i = 0; i < nums.length; i++) nums[i] *= 2;\nconsole.log(nums);', output: '[2, 4, 6]' },
      ],
      gotchas: [
        'arr[-1] = x does NOT update the last item. Use arr[arr.length - 1] = x, or arr.with(-1, x) for a copy.',
        'Writing past the end silently creates holes instead of throwing an error like Python.',
        'In React state, never do state[i] = x — it mutates. Use arr.with(i, x) or map() to get a new array.',
      ],
    },
    {
      id: 'with',
      name: 'with()',
      syntax: 'arr.with(index, value)',
      summary:
        'Returns a COPY of the array with one item replaced. The original array is left untouched. Added in ES2023 — perfect for immutable updates (React state).',
      returns: 'A NEW array. Does NOT mutate the original.',
      tip: 'with() is the copy-version of arr[i] = x. Python has no built-in; use new = lst.copy(); new[i] = x.',
      equivalent: { lang: 'python', id: 'index-assign', label: 'lst[i] = x (on a copy)' },
      args: [
        {
          name: 'index',
          type: 'number (integer)',
          optional: false,
          desc: 'Position to replace. Negative values count from the end (-1 = last). Unlike arr[i] = x, an out-of-range index throws a RangeError instead of growing the array.',
          examples: [
            { code: '[1, 2, 3].with(0, 99)', output: '[99, 2, 3]' },
            { code: '[1, 2, 3].with(-1, 0)', output: '[1, 2, 0]', note: 'Negative index = from the end' },
            { code: '[1, 2, 3].with(5, 0)', output: 'RangeError: Invalid index : 5', note: 'Cannot grow the array' },
            { code: '[1, 2, 3].with(-4, 0)', output: 'RangeError: Invalid index : -4' },
          ],
        },
        {
          name: 'value',
          type: 'any',
          optional: false,
          desc: 'The value to put at that index in the new array.',
          examples: [
            { code: "['a', 'b'].with(1, 'B')", output: "['a', 'B']" },
            { code: '[1, 2].with(0, [9, 9])', output: '[[9, 9], 2]', note: 'An array value is stored as ONE item (not spread)' },
            { code: '[1, , 3].with(0, 9)', output: '[9, undefined, 3]', note: 'Holes become undefined in the copy' },
          ],
        },
      ],
      examples: [
        { title: 'Original is unchanged', code: 'const a = [1, 2, 3];\nconst b = a.with(1, 20);\nconsole.log(a, b);', output: '[1, 2, 3] [1, 20, 3]' },
        { title: 'React state update', code: 'setTodos(todos.with(i, { ...todos[i], done: true }));', output: '// new array → React re-renders' },
        { title: 'Chaining', code: '[1, 2, 3].with(0, 0).with(-1, 9)', output: '[0, 2, 9]' },
      ],
      gotchas: [
        'with() makes a SHALLOW copy: objects inside are still shared with the original.',
        'Needs Node 20+ / modern browsers (ES2023). On older engines use [...arr] then assign, or arr.map((x, j) => j === i ? v : x).',
      ],
    },
    {
      id: 'fill',
      name: 'fill()',
      syntax: 'arr.fill(value)\narr.fill(value, start)\narr.fill(value, start, end)',
      summary:
        'Overwrites every item from start up to (but not including) end with the same value. Often used with Array(n) to create a pre-filled array.',
      returns: 'MUTATES the original array and returns that same array (not a copy).',
      tip: 'arr.fill(v, a, b) ≈ Python lst[a:b] = [v] * (b - a).',
      equivalent: { lang: 'python', id: 'slice-assign', label: 'lst[a:b] = iterable' },
      args: [
        {
          name: 'value',
          type: 'any',
          optional: false,
          desc: 'The value written into every position. Objects/arrays are NOT copied — every slot gets the SAME reference.',
          examples: [
            { code: '[1, 2, 3].fill(0)', output: '[0, 0, 0]' },
            { code: 'new Array(3).fill(\'-\')', output: "['-', '-', '-']", note: 'Classic: pre-sized array' },
            { code: 'const g = Array(2).fill([]);\ng[0].push(1);\ng', output: '[[1], [1]]', note: 'Trap: both rows are the same array!' },
            { code: '[1, 2, 3].fill()', output: '[undefined, undefined, undefined]', note: 'No value → undefined' },
          ],
        },
        {
          name: 'start',
          type: 'number (integer)',
          optional: true,
          default: '0',
          desc: 'First index to fill (inclusive). Negative counts from the end.',
          examples: [
            { code: '[1, 2, 3, 4].fill(0, 2)', output: '[1, 2, 0, 0]' },
            { code: '[1, 2, 3].fill(0, -1)', output: '[1, 2, 0]', note: 'Only the last item' },
            { code: '[1, 2, 3].fill(9, 5)', output: '[1, 2, 3]', note: 'Start past the end → nothing changes, no error' },
          ],
        },
        {
          name: 'end',
          type: 'number (integer)',
          optional: true,
          default: 'arr.length',
          desc: 'Index to stop BEFORE (exclusive). Negative counts from the end. fill() never grows the array.',
          examples: [
            { code: '[1, 2, 3, 4, 5].fill(0, 1, 3)', output: '[1, 0, 0, 4, 5]', note: 'Indexes 1 and 2' },
            { code: '[1, 2, 3, 4].fill(0, 0, -1)', output: '[0, 0, 0, 4]', note: 'Everything except the last' },
            { code: '[1, 2, 3].fill(9, 1, 1)', output: '[1, 2, 3]', note: 'start === end → empty range' },
            { code: '[1, 2].fill(0, 0, 10)', output: '[0, 0]', note: 'end is clamped to length' },
          ],
        },
      ],
      examples: [
        { title: 'Reset a scoreboard', code: 'const scores = [5, 8, 2];\nscores.fill(0);\nconsole.log(scores);', output: '[0, 0, 0]' },
        { title: 'Safe 2D grid (unique rows)', code: 'const grid = Array.from({ length: 2 }, () => Array(3).fill(0));\ngrid[0][0] = 1;\nconsole.log(grid);', output: '[[1, 0, 0], [0, 0, 0]]' },
      ],
      gotchas: [
        'fill([]) or fill({}) shares ONE object across all slots. Use Array.from({ length: n }, () => []) instead.',
        'fill() mutates; for a copy use [...arr].fill(v) or arr.map(() => v).',
      ],
    },
    {
      id: 'splice-replace',
      name: 'splice() to replace',
      syntax: 'arr.splice(start, deleteCount, item1, item2, ..., itemN)',
      summary:
        'splice() removes deleteCount items starting at start and inserts the new items in their place. Removing N and inserting N replaces them; different counts make the array shorter or longer.',
      returns: 'MUTATES the original array. Returns a NEW array of the REMOVED items (not the updated array!).',
      tip: 'arr.splice(a, n, ...items) ≈ Python lst[a:a+n] = items. Non-mutating version: arr.toSpliced().',
      equivalent: { lang: 'python', id: 'slice-assign', label: 'lst[a:b] = iterable' },
      args: [
        {
          name: 'start',
          type: 'number (integer)',
          optional: false,
          desc: 'Index where replacing begins. Negative counts from the end. Past the end → items are just appended.',
          examples: [
            { code: "const a = ['a', 'b', 'c'];\na.splice(1, 1, 'B');\na", output: "['a', 'B', 'c']" },
            { code: "const a = ['a', 'b', 'c'];\na.splice(-1, 1, 'C');\na", output: "['a', 'b', 'C']", note: 'Negative start' },
            { code: "const a = ['a', 'b'];\na.splice(10, 1, 'z');\na", output: "['a', 'b', 'z']", note: 'Clamped to length → appended' },
          ],
        },
        {
          name: 'deleteCount',
          type: 'number (integer ≥ 0)',
          optional: true,
          default: 'arr.length - start (everything to the end)',
          desc: 'How many items to remove before inserting. Equal to the number of new items → a pure replace.',
          examples: [
            { code: 'const a = [1, 2, 3, 4];\nconst removed = a.splice(1, 2, 0, 0);\n[a, removed]', output: '[[1, 0, 0, 4], [2, 3]]', note: 'Replace 2 with 2' },
            { code: "const a = [1, 2, 3, 4];\na.splice(1, 2, 'x');\na", output: "[1, 'x', 4]", note: 'Replace 2 with 1 → shorter' },
            { code: 'const a = [1, 2, 3];\na.splice(1, 0, 9);\na', output: '[1, 9, 2, 3]', note: '0 → pure insert, nothing replaced' },
            { code: 'const a = [1, 2, 3];\na.splice(1);\na', output: '[1]', note: 'Omitted → deletes to the end' },
          ],
        },
        {
          name: 'item1 … itemN',
          type: 'any',
          optional: true,
          desc: 'Items to insert at start. Each argument is ONE item; spread an array with ... to insert its contents.',
          examples: [
            { code: 'const a = [1, 2, 3];\na.splice(0, 1, [7, 8]);\na', output: '[[7, 8], 2, 3]', note: 'Array inserted as ONE nested item' },
            { code: 'const a = [1, 2, 3];\na.splice(0, 1, ...[7, 8]);\na', output: '[7, 8, 2, 3]', note: 'Spread to insert each value' },
            { code: 'const a = [1, 2, 3];\na.splice(0, 3, ...a.map(x => x * 10));\na', output: '[10, 20, 30]', note: 'Replace all, keep same array reference' },
          ],
        },
      ],
      examples: [
        { title: 'Replace by value', code: "const fruits = ['apple', 'kiwi', 'plum'];\nconst i = fruits.indexOf('kiwi');\nif (i !== -1) fruits.splice(i, 1, 'mango');\nconsole.log(fruits);", output: "['apple', 'mango', 'plum']" },
        { title: 'Non-mutating toSpliced() (ES2023)', code: 'const a = [1, 2, 3];\nconst b = a.toSpliced(1, 1, 20);\nconsole.log(a, b);', output: '[1, 2, 3] [1, 20, 3]' },
      ],
      gotchas: [
        'splice returns the REMOVED items, not the new array: a = a.splice(...) is a classic bug.',
        'Do not confuse splice (mutates, edits) with slice (copies, read-only).',
      ],
    },
    {
      id: 'copy-within',
      name: 'copyWithin()',
      syntax: 'arr.copyWithin(target)\narr.copyWithin(target, start)\narr.copyWithin(target, start, end)',
      summary:
        'Copies a section of the array (start → end) and pastes it over the same array starting at target. The length never changes. Rarely needed outside low-level/typed-array code.',
      returns: 'MUTATES the original array and returns that same array.',
      tip: 'arr.copyWithin(t, s, e) ≈ Python lst[t:t+(e-s)] = lst[s:e] (Python can change length; copyWithin cannot).',
      equivalent: { lang: 'python', id: 'slice-assign', label: 'lst[a:b] = iterable' },
      args: [
        {
          name: 'target',
          type: 'number (integer)',
          optional: false,
          desc: 'Index where the pasted items start. Negative counts from the end. If ≥ length, nothing is copied.',
          examples: [
            { code: '[1, 2, 3, 4, 5].copyWithin(0, 3)', output: '[4, 5, 3, 4, 5]', note: 'Copy [4, 5] to the front' },
            { code: '[1, 2, 3, 4, 5].copyWithin(-2, 0, 2)', output: '[1, 2, 3, 1, 2]', note: 'Negative target' },
            { code: '[1, 2, 3].copyWithin(5, 0)', output: '[1, 2, 3]', note: 'Target past end → no change' },
          ],
        },
        {
          name: 'start',
          type: 'number (integer)',
          optional: true,
          default: '0',
          desc: 'First index to copy FROM (inclusive). Negative counts from the end.',
          examples: [
            { code: '[1, 2, 3, 4, 5].copyWithin(1)', output: '[1, 1, 2, 3, 4]', note: 'Copies from 0; overlap is handled correctly' },
            { code: '[1, 2, 3, 4, 5].copyWithin(0, -2, -1)', output: '[4, 2, 3, 4, 5]', note: 'Negative start/end' },
          ],
        },
        {
          name: 'end',
          type: 'number (integer)',
          optional: true,
          default: 'arr.length',
          desc: 'Index to stop copying BEFORE (exclusive). Items that would go past the end are dropped.',
          examples: [
            { code: '[1, 2, 3, 4, 5].copyWithin(0, 1, 3)', output: '[2, 3, 3, 4, 5]', note: 'Copy indexes 1–2 to 0–1' },
            { code: '[1, 2, 3, 4, 5].copyWithin(3, 0, 4)', output: '[1, 2, 3, 1, 2]', note: 'Only 2 slots left → extra items dropped' },
          ],
        },
      ],
      examples: [
        { title: 'Shift items left by one (keep length)', code: 'const a = [1, 2, 3, 4];\na.copyWithin(0, 1);\nconsole.log(a);', output: '[2, 3, 4, 4]' },
      ],
      gotchas: [
        'Never changes length — overflow is silently cut off.',
        'Mutates in place; there is no toCopyWithin(). Copy first with [...arr] if needed.',
      ],
    },
    {
      id: 'at-note',
      name: 'at() — read only!',
      syntax: 'arr.at(index)          // read: OK\narr.at(index) = value  // SyntaxError',
      summary:
        'at() supports negative indexes for READING (arr.at(-1) is the last item), but it is a method call, so you cannot assign to it. To update with a negative index use arr[arr.length - n] = x, or arr.with(-n, x) for a copy.',
      returns: 'at() returns the item (or undefined). Assigning to it is a SyntaxError — nothing is updated.',
      tip: 'Python lst[-1] = x works directly. In JS use arr[arr.length - 1] = x (mutate) or arr.with(-1, x) (copy).',
      equivalent: { lang: 'python', id: 'index-assign', label: 'lst[i] = x' },
      args: [
        {
          name: 'index',
          type: 'number (integer)',
          optional: false,
          desc: 'Position to READ. Negative counts from the end. Out of range → undefined.',
          examples: [
            { code: '[1, 2, 3].at(-1)', output: '3', note: 'Reading works' },
            { code: 'const a = [1, 2, 3];\na.at(-1) = 0;', output: 'SyntaxError: Invalid left-hand side in assignment', note: 'Cannot assign to a call' },
            { code: 'const a = [1, 2, 3];\na[a.length - 1] = 0;\na', output: '[1, 2, 0]', note: 'Correct way to update the last item' },
            { code: '[1, 2, 3].with(-1, 0)', output: '[1, 2, 0]', note: 'Copy with last item replaced' },
          ],
        },
      ],
      examples: [
        { title: 'Update the second-to-last item', code: 'const a = [10, 20, 30];\na[a.length - 2] = 0;\nconsole.log(a);', output: '[10, 0, 30]' },
      ],
      gotchas: [
        'arr.at(-1) = x is a SyntaxError and arr[-1] = x silently does the wrong thing. Neither updates the last item.',
      ],
    },
  ],

  python: [
    {
      id: 'index-assign',
      name: 'lst[i] = x',
      syntax: 'lst[index] = value\nlst[index] += value   # augmented assignment works too',
      summary:
        'Replaces the item at a position. Indexes start at 0 and negative indexes count from the end (-1 = last). The index must already exist.',
      returns: 'MUTATES the list in place. Assignment is a statement, so nothing is returned.',
      tip: 'Same as JS arr[i] = x, but Python allows negative indexes and raises IndexError instead of creating holes.',
      equivalent: { lang: 'js', id: 'index-assign', label: 'arr[i] = x' },
      args: [
        {
          name: 'index',
          type: 'int',
          optional: false,
          desc: 'Existing position to replace. Negative counts from the end. Out of range → IndexError (the list never grows by assignment).',
          examples: [
            { code: 'a = [1, 2, 3]\na[0] = 99\na', output: '[99, 2, 3]' },
            { code: 'a = [1, 2, 3]\na[-1] = 0\na', output: '[1, 2, 0]', note: 'Negative index = from the end' },
            { code: 'a = [1, 2, 3]\na[5] = 6', output: 'IndexError: list assignment index out of range', note: 'Use append() to add' },
            { code: "a = [1, 2, 3]\na['0'] = 1", output: 'TypeError: list indices must be integers or slices, not str' },
          ],
        },
        {
          name: 'value',
          type: 'any',
          optional: false,
          desc: 'The new object to store. Any type is allowed.',
          examples: [
            { code: "a = [1, 2, 3]\na[1] = 'two'\na", output: "[1, 'two', 3]" },
            { code: 'a = [1, 2, 3]\na[1] *= 10\na', output: '[1, 20, 3]', note: 'Augmented assignment' },
            { code: 'a = [1, 2, 3]\na[0] = [7, 8]\na', output: '[[7, 8], 2, 3]', note: 'A list value is ONE item (use slices to splice)' },
          ],
        },
      ],
      examples: [
        { title: 'Update a dict inside a list', code: "users = [{'name': 'Ann', 'age': 30}]\nusers[0]['age'] = 31\nprint(users)", output: "[{'name': 'Ann', 'age': 31}]" },
        { title: 'Change a copy, keep the original (≈ JS with())', code: 'a = [1, 2, 3]\nb = a.copy()\nb[1] = 20\nprint(a, b)', output: '[1, 2, 3] [1, 20, 3]' },
        { title: 'Swap two items', code: 'a = [1, 2, 3]\na[0], a[2] = a[2], a[0]\nprint(a)', output: '[3, 2, 1]' },
      ],
      gotchas: [
        'b = a does NOT copy. b[0] = 9 also changes a. Use a.copy() or a[:] first.',
        'Tuples and strings are immutable: t[0] = 1 → TypeError: \'tuple\' object does not support item assignment.',
      ],
    },
    {
      id: 'slice-assign',
      name: 'lst[a:b] = iterable',
      syntax: 'lst[start:stop] = iterable\nlst[:stop] = iterable\nlst[start:] = iterable\nlst[:] = iterable',
      summary:
        'Replaces a whole section of the list with the items from an iterable. The new section can be shorter or longer, so the list can shrink or grow. This is Python’s version of JS splice().',
      returns: 'MUTATES the list in place (same list object). Returns nothing.',
      tip: 'lst[a:b] = items ≈ JS arr.splice(a, b - a, ...items).  lst[a:b] = [v] * (b - a) ≈ arr.fill(v, a, b).',
      equivalent: { lang: 'js', id: 'splice-replace', label: 'splice() to replace' },
      args: [
        {
          name: 'start',
          type: 'int | None',
          optional: true,
          default: '0',
          desc: 'First index of the section (inclusive). Negative counts from the end. Out-of-range values are clamped, never an error.',
          examples: [
            { code: 'a = [1, 2, 3, 4]\na[2:] = [0, 0]\na', output: '[1, 2, 0, 0]' },
            { code: 'a = [1, 2, 3, 4]\na[-2:] = [9]\na', output: '[1, 2, 9]', note: 'Replace last 2 with 1 → shorter' },
            { code: 'a = [1, 2]\na[10:] = [3, 4]\na', output: '[1, 2, 3, 4]', note: 'Clamped → appends' },
          ],
        },
        {
          name: 'stop',
          type: 'int | None',
          optional: true,
          default: 'len(lst)',
          desc: 'Index to stop BEFORE (exclusive). start == stop is an empty section → pure insert.',
          examples: [
            { code: 'a = [1, 2, 3, 4, 5]\na[1:3] = [0, 0]\na', output: '[1, 0, 0, 4, 5]', note: 'Same size → replace' },
            { code: "a = [1, 2, 3]\na[1:2] = ['x', 'y', 'z']\na", output: "[1, 'x', 'y', 'z', 3]", note: 'Bigger → list grows' },
            { code: 'a = [1, 2, 3]\na[1:1] = [9]\na', output: '[1, 9, 2, 3]', note: 'Empty slice → insert' },
            { code: 'a = [1, 2, 3]\na[:2] = []\na', output: '[3]', note: 'Empty iterable → delete' },
          ],
        },
        {
          name: 'iterable',
          type: 'iterable (list, tuple, str, range, generator, …)',
          optional: false,
          desc: 'Where the new items come from. Must be iterable — a single number is an error. A string is split into characters.',
          examples: [
            { code: 'a = [0, 0, 0]\na[:] = range(3)\na', output: '[0, 1, 2]' },
            { code: "a = [1, 2]\na[0:1] = 'hi'\na", output: "['h', 'i', 2]", note: 'Trap: string → characters' },
            { code: 'a = [1, 2, 3]\na[0:2] = 5', output: 'TypeError: can only assign an iterable', note: 'Wrap it: [5]' },
            { code: 'a = [1, 2, 3, 4]\na[1:3] = [0] * 2\na', output: '[1, 0, 0, 4]', note: '≈ JS fill(0, 1, 3)' },
          ],
        },
      ],
      examples: [
        { title: 'Replace everything, keep the same object', code: 'a = [1, 2, 3]\nb = a\na[:] = [7, 8]\nprint(b)', output: '[7, 8]' },
        { title: 'Copy a section over another (≈ copyWithin)', code: 'a = [1, 2, 3, 4, 5]\na[0:2] = a[3:5]\nprint(a)', output: '[4, 5, 3, 4, 5]' },
      ],
      gotchas: [
        'lst[0:1] = [[1, 2]] inserts a nested list; lst[0:1] = [1, 2] inserts two items. Watch the brackets.',
        'Assigning a string inserts each character separately.',
      ],
    },
    {
      id: 'extended-slice-assign',
      name: 'lst[a:b:step] = iterable',
      syntax: 'lst[start:stop:step] = iterable\nlst[::2] = iterable\nlst[::-1] = iterable',
      summary:
        'Assigning to a slice WITH a step (other than 1) replaces every step-th item. Because the positions are fixed, the iterable must have exactly the same number of items.',
      returns: 'MUTATES the list in place. Length never changes. Returns nothing.',
      tip: 'No JS equivalent — in JS loop with for (let i = 0; i < arr.length; i += 2) arr[i] = ….',
      equivalent: null,
      args: [
        {
          name: 'step',
          type: 'int (not 0)',
          optional: false,
          desc: 'Jump between positions. Negative walks backwards. Step 0 raises ValueError.',
          examples: [
            { code: 'a = [1, 2, 3, 4, 5, 6]\na[::2] = [0, 0, 0]\na', output: '[0, 2, 0, 4, 0, 6]', note: 'Every even index' },
            { code: "a = [1, 2, 3, 4]\na[1::2] = ['x', 'y']\na", output: "[1, 'x', 3, 'y']", note: 'Every odd index' },
            { code: 'a = [1, 2, 3]\na[::-1] = [7, 8, 9]\na', output: '[9, 8, 7]', note: 'Fills from the end' },
            { code: 'a = [1, 2, 3]\na[::0] = [1]', output: 'ValueError: slice step cannot be zero' },
          ],
        },
        {
          name: 'iterable',
          type: 'iterable',
          optional: false,
          desc: 'Must contain exactly as many items as the slice selects.',
          examples: [
            { code: 'a = [1, 2, 3, 4, 5]\na[::2] = [0, 0]', output: 'ValueError: attempt to assign sequence of size 2 to extended slice of size 3', note: 'Sizes must match' },
            { code: 'a = [1, 2, 3, 4]\na[::2] = [0] * len(a[::2])\na', output: '[0, 2, 0, 4]', note: 'Compute the size safely' },
            { code: 'a = [1, 2, 3]\na[::2] = 5', output: 'TypeError: must assign iterable to extended slice' },
          ],
        },
      ],
      examples: [
        { title: 'Negate every other number', code: 'a = [1, 2, 3, 4, 5]\na[::2] = [-x for x in a[::2]]\nprint(a)', output: '[-1, 2, -3, 4, -5]' },
      ],
      gotchas: [
        'lst[a:b:1] behaves like a normal slice (length may change); only steps ≠ 1 require matching sizes.',
      ],
    },
    {
      id: 'enumerate-loop',
      name: 'for i, x in enumerate(lst)',
      syntax: 'for i, x in enumerate(lst):\n    lst[i] = new_value\n\nfor i, x in enumerate(lst, start=0): ...',
      summary:
        'To change items while looping you need the INDEX — assigning to the loop variable x does nothing to the list. enumerate() gives you both the index and the value.',
      returns: 'MUTATES the list through lst[i] = …. enumerate() itself returns an iterator of (index, value) tuples.',
      tip: 'Like JS arr.forEach((x, i) => arr[i] = …). Plain `for x in lst: x = …` (like JS for…of) does NOT update.',
      equivalent: { lang: 'js', id: 'index-assign', label: 'arr[i] = x in a loop' },
      args: [
        {
          name: 'iterable',
          type: 'iterable',
          optional: false,
          desc: 'The list to walk through. Do not add or remove items while looping — only replace them.',
          examples: [
            { code: 'a = [1, 2, 3]\nfor i, x in enumerate(a):\n    a[i] = x * 2\na', output: '[2, 4, 6]' },
            { code: 'a = [1, 2, 3]\nfor x in a:\n    x = x * 2\na', output: '[1, 2, 3]', note: 'Trap: only rebinds the local name x' },
            { code: "a = ['  hi ', 'yo  ']\nfor i, s in enumerate(a):\n    a[i] = s.strip()\na", output: "['hi', 'yo']" },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Number the counter starts at. It only changes the counter, not where the loop begins — so with start ≠ 0 the counter is NOT a valid index.',
          examples: [
            { code: "list(enumerate(['a', 'b'], start=1))", output: "[(1, 'a'), (2, 'b')]" },
            { code: 'a = [10, 20]\nfor i, x in enumerate(a, start=1):\n    a[i] = 0', output: 'IndexError: list assignment index out of range', note: 'Counter is off by one' },
          ],
        },
      ],
      examples: [
        { title: 'Conditional update', code: 'scores = [45, 80, 30]\nfor i, s in enumerate(scores):\n    if s < 50:\n        scores[i] = 50\nprint(scores)', output: '[50, 80, 50]' },
        { title: 'Old style with range(len())', code: 'a = [1, 2, 3]\nfor i in range(len(a)):\n    a[i] += 1\nprint(a)', output: '[2, 3, 4]' },
      ],
      gotchas: [
        'Mutable items (dicts, lists) CAN be changed through x: for d in users: d["age"] += 1 works, because x points to the same object.',
      ],
    },
    {
      id: 'comprehension-replace',
      name: 'lst[:] = [f(x) for x in lst]',
      syntax: 'lst[:] = [expr for x in lst]\nlst[:] = [expr for x in lst if cond]\nlst = [expr for x in lst]   # rebinds, does NOT mutate',
      summary:
        'Transforms every item and writes the results back into the SAME list object. Using lst[:] = … (instead of lst = …) matters when other variables point to the same list.',
      returns: 'lst[:] = … MUTATES in place. lst = … creates a NEW list and leaves other references unchanged.',
      tip: 'lst[:] = [f(x) for x in lst] ≈ JS arr.splice(0, arr.length, ...arr.map(f)). lst = [...] ≈ arr = arr.map(f).',
      equivalent: { lang: 'js', id: 'splice-replace', label: 'splice() to replace' },
      args: [
        {
          name: 'expr / cond',
          type: 'expression',
          optional: false,
          desc: 'expr computes each new value; an optional if cond keeps only matching items (so the length may change).',
          examples: [
            { code: 'a = [1, 2, 3]\na[:] = [x * 10 for x in a]\na', output: '[10, 20, 30]' },
            { code: 'a = [1, 2, 3, 4]\na[:] = [x for x in a if x % 2 == 0]\na', output: '[2, 4]', note: 'Filter in place' },
            { code: "a = [1, -2, 3]\na[:] = [x if x > 0 else 0 for x in a]\na", output: '[1, 0, 3]', note: 'Conditional expression updates some items' },
          ],
        },
        {
          name: 'lst[:] vs lst',
          type: 'assignment target',
          optional: false,
          desc: 'lst[:] = keeps the list identity (aliases see the change). lst = makes a brand-new list.',
          examples: [
            { code: 'a = [1, 2]\nb = a\na[:] = [x + 1 for x in a]\nb', output: '[2, 3]', note: 'b sees the update' },
            { code: 'a = [1, 2]\nb = a\na = [x + 1 for x in a]\nb', output: '[1, 2]', note: 'b still has the old list' },
          ],
        },
      ],
      examples: [
        { title: 'Inside a function, modify the caller’s list', code: 'def upper_all(words):\n    words[:] = [w.upper() for w in words]\n\nw = [\'a\', \'b\']\nupper_all(w)\nprint(w)', output: "['A', 'B']" },
        { title: 'Using map()', code: 'a = [1.5, 2.7]\na[:] = map(round, a)\nprint(a)', output: '[2, 3]' },
      ],
      gotchas: [
        'Writing lst = [...] inside a function only changes the local name; the caller’s list is untouched. Use lst[:] = [...].',
      ],
    },
  ],
};
