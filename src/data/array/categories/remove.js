// Array / list — removing & clearing elements

export default {
  js: [
    {
      id: 'pop',
      name: 'pop()',
      syntax: 'arr.pop()',
      summary:
        'Removes the LAST element from an array and gives that element back to you. Fast O(1) operation because no other indexes move.',
      returns:
        'MUTATES the original array in place and returns the removed element (or undefined if the array was already empty).',
      tip: 'arr.pop() ≈ Python lst.pop() — but on an empty array JS returns undefined instead of throwing an error.',
      equivalent: { lang: 'python', id: 'pop', label: 'pop()' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'pop() takes no arguments. Any argument you pass is silently ignored (unlike Python lst.pop(i), which accepts an index!).',
          examples: [
            { code: "const a = ['x', 'y', 'z'];\na.pop();", output: "'z'", note: "a is now ['x', 'y']" },
            { code: 'const a = [10, 20, 30];\na.pop();\na;', output: '[10, 20]', note: 'Length shrinks by 1' },
            { code: '[].pop()', output: 'undefined', note: 'Empty array → undefined (no error)' },
            { code: '[10, 20, 30].pop(0)', output: '30', note: '⚠ Argument 0 is ignored! Still removes the last item' },
          ],
        },
      ],
      examples: [
        {
          title: 'LIFO stack (undo history)',
          code: "const history = ['typed a', 'typed b', 'bold'];\nconst undone = history.pop();\nconsole.log(undone, history);",
          output: "'bold' ['typed a', 'typed b']",
        },
        {
          title: 'Drain an array from the end',
          code: 'const tasks = [1, 2, 3];\nconst order = [];\nwhile (tasks.length > 0) {\n  order.push(tasks.pop());\n}\norder;',
          output: '[3, 2, 1]',
        },
      ],
      gotchas: [
        'arr.pop(0) does NOT remove index 0 — JS ignores the argument and removes the last item. Use shift() or splice(0, 1) instead.',
        'If an array literally contains undefined ([undefined].pop()), returning undefined is ambiguous — check arr.length > 0 first if needed.',
      ],
    },
    {
      id: 'shift',
      name: 'shift()',
      syntax: 'arr.shift()',
      summary:
        'Removes the FIRST element (index 0) from an array and shifts every remaining element one position to the left.',
      returns:
        'MUTATES the original array in place and returns the removed first element (or undefined if the array is empty).',
      tip: 'arr.shift() ≈ Python lst.pop(0). Both are O(n) because all remaining items shift left.',
      equivalent: { lang: 'python', id: 'pop', label: 'pop(0)' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'shift() takes no arguments. Always removes index 0 and decrements arr.length by 1.',
          examples: [
            { code: "const q = ['first', 'second', 'third'];\nq.shift();", output: "'first'", note: "q is now ['second', 'third']" },
            { code: 'const nums = [10, 20, 30];\nnums.shift();\nnums;', output: '[20, 30]' },
            { code: '[].shift()', output: 'undefined', note: 'Safe on empty arrays' },
          ],
        },
      ],
      examples: [
        {
          title: 'Simple FIFO queue',
          code: "const queue = ['job1', 'job2'];\nqueue.push('job3');\nconst next = queue.shift();\nconsole.log(next, queue);",
          output: "'job1' ['job2', 'job3']",
        },
      ],
      gotchas: [
        'shift() is O(n) because every remaining item must be re-indexed. Calling shift() inside a while loop over 100k items becomes O(n²); track a read index instead.',
        'Confusing names: shift() removes from the start, while unshift() adds to the start.',
      ],
    },
    {
      id: 'splice',
      name: 'splice()',
      syntax:
        'arr.splice(start)\narr.splice(start, deleteCount)\narr.splice(start, deleteCount, item1, ..., itemN)',
      summary:
        'The Swiss-army knife for in-place array surgery: removes deleteCount elements starting at index start (and can optionally insert replacement items at the same spot).',
      returns:
        'MUTATES the original array in place and returns a NEW Array containing the removed elements ([] if nothing was removed).',
      tip: 'arr.splice(i, n) ≈ Python del lst[i:i+n] (except splice also returns the deleted slice!).',
      equivalent: { lang: 'python', id: 'del', label: 'del lst[i] / del lst[a:b]' },
      args: [
        {
          name: 'start',
          type: 'integer',
          optional: false,
          desc: 'Zero-based index where removal begins. Negative values count from the end (-1 = last element). If omitted completely (arr.splice()), nothing is removed.',
          examples: [
            { code: "const a = ['a', 'b', 'c', 'd'];\na.splice(2);\na;", output: "['a', 'b']", note: 'No deleteCount → deletes from start to the end' },
            { code: 'const a = [10, 20, 30, 40];\na.splice(-2, 1);\na;', output: '[10, 20, 40]', note: '-2 starts at 30' },
            { code: 'const a = [1, 2, 3];\na.splice();', output: '[]', note: 'No args at all → removes nothing, a stays [1, 2, 3]' },
          ],
        },
        {
          name: 'deleteCount',
          type: 'integer',
          optional: true,
          default: 'arr.length - start',
          desc: 'How many elements to remove from start. 0 or negative removes nothing. If omitted (while start is given), removes everything from start to the end.',
          examples: [
            { code: "const a = ['a', 'b', 'c', 'd'];\nconst removed = a.splice(1, 2);\n[removed, a];", output: "[['b', 'c'], ['a', 'd']]", note: 'Returns removed items AND mutates a' },
            { code: 'const a = [1, 2, 3];\na.splice(1, 0);\na;', output: '[1, 2, 3]', note: '0 → nothing deleted' },
            { code: 'const a = [1, 2, 3];\na.splice(1, 99);\na;', output: '[1]', note: 'Clamped safely if larger than remaining items' },
            { code: 'const a = [1, 2, 3];\na.splice(1, -5);\na;', output: '[1, 2, 3]', note: 'Negative deleteCount is treated as 0' },
          ],
        },
        {
          name: 'item1 … itemN',
          type: 'any',
          optional: true,
          desc: 'Optional replacement items inserted at start right after deletion.',
          examples: [
            { code: "const a = ['a', 'b', 'c'];\na.splice(1, 1, 'B1', 'B2');\na;", output: "['a', 'B1', 'B2', 'c']", note: "Removed 'b', inserted 2 items" },
            { code: 'const a = [1, 4];\na.splice(1, 0, 2, 3);\na;', output: '[1, 2, 3, 4]', note: 'deleteCount 0 = pure insert' },
          ],
        },
      ],
      examples: [
        {
          title: 'Remove the first occurrence of a value (like Python list.remove)',
          code: "const tags = ['js', 'css', 'js', 'html'];\nconst idx = tags.indexOf('js');\nif (idx !== -1) tags.splice(idx, 1);\ntags;",
          output: "['css', 'js', 'html']",
        },
      ],
      gotchas: [
        'Huge beginner trap: arr.splice(indexOf(x), 1) when x is NOT in the array calls arr.splice(-1, 1), which silently deletes the LAST item! Always check idx !== -1 first.',
        'Do not confuse splice() (MUTATES) with slice() (non-mutating copy) or toSpliced() (non-mutating splice).',
        'Remember that const deleted = arr.splice(1, 1) puts the removed element inside an array ([item]), not the bare value.',
      ],
    },
    {
      id: 'to-spliced',
      name: 'toSpliced()',
      syntax:
        'arr.toSpliced(start)\narr.toSpliced(start, skipCount)\narr.toSpliced(start, skipCount, item1, ..., itemN)',
      summary:
        'ES2023 immutable version of splice(). Returns a brand-new array with elements removed (and/or inserted) while leaving the original array completely untouched.',
      returns:
        'Returns a NEW Array with the requested changes. NEVER mutates the original array (and unlike splice(), does NOT return the deleted items).',
      tip: 'arr.toSpliced(i, n) ≈ Python lst[:i] + lst[i+n:]. Ideal for React / Redux state updates!',
      equivalent: { lang: 'python', id: 'slice-drop', label: 'lst[:i] + lst[i+n:]' },
      args: [
        {
          name: 'start',
          type: 'integer',
          optional: false,
          desc: 'Index at which to start skipping/changing elements. Negative counts from the end.',
          examples: [
            { code: 'const a = [10, 20, 30, 40];\nconst b = a.toSpliced(1, 2);\n[a, b];', output: '[[10, 20, 30, 40], [10, 40]]', note: 'a is untouched!' },
            { code: '[10, 20, 30].toSpliced(-1, 1)', output: '[10, 20]', note: 'Drops last item immutably' },
            { code: '[10, 20, 30, 40].toSpliced(2)', output: '[10, 20]', note: 'No skipCount → drops from index 2 onward' },
          ],
        },
        {
          name: 'skipCount',
          type: 'integer',
          optional: true,
          default: 'arr.length - start',
          desc: 'Number of elements to omit starting from start. 0 or negative omits nothing.',
          examples: [
            { code: "['a', 'b', 'c'].toSpliced(0, 1)", output: "['b', 'c']" },
            { code: "['a', 'b', 'c'].toSpliced(1, 0, 'X')", output: "['a', 'X', 'b', 'c']", note: '0 skips nothing, inserts X' },
          ],
        },
        {
          name: 'item1 … itemN',
          type: 'any',
          optional: true,
          desc: 'Elements to insert at start in the returned array.',
          examples: [
            { code: "['a', 'b', 'c'].toSpliced(1, 1, 'B')", output: "['a', 'B', 'c']" },
            { code: '[1, 5].toSpliced(1, 0, 2, 3, 4)', output: '[1, 2, 3, 4, 5]' },
          ],
        },
      ],
      examples: [
        {
          title: 'Remove an item by index in React state',
          code: "const todos = ['buy milk', 'walk dog', 'read'];\nconst nextTodos = todos.toSpliced(1, 1);\nconsole.log(todos.length, nextTodos);",
          output: "3 ['buy milk', 'read']",
        },
      ],
      gotchas: [
        'Return value differs from splice(): splice() returns the REMOVED items; toSpliced() returns the NEW updated array.',
        'toSpliced() replaces sparse empty slots (holes) with real undefined values in the returned array: [1, , 3].toSpliced(0, 0) → [1, undefined, 3].',
      ],
    },
    {
      id: 'filter',
      name: 'filter() (remove by value / condition)',
      syntax: 'arr.filter(callbackFn)\narr.filter(callbackFn, thisArg)',
      summary:
        'Creates a new array keeping only elements where callbackFn returns truthy — the idiomatic non-mutating way in JS to remove ALL occurrences of a value, falsy entries, or items matching a rule.',
      returns: 'Returns a NEW Array (shallow copy of matching items). NEVER mutates the original array.',
      tip: 'arr.filter(x => x !== val) ≈ Python [x for x in lst if x != val] (removes ALL matches, whereas Python lst.remove(val) removes only the first).',
      equivalent: { lang: 'python', id: 'comprehension-filter', label: '[x for x in lst if ...]' },
      args: [
        {
          name: 'callbackFn',
          type: '(element, index, array) => boolean',
          optional: false,
          desc: 'Test function called on each element. Return true (or truthy) to KEEP the item; return false (or falsy) to REMOVE it.',
          examples: [
            { code: '[1, 2, 3, 2, 4].filter(x => x !== 2)', output: '[1, 3, 4]', note: 'Removes ALL 2s' },
            { code: "['a', 'b', 'c'].filter((_, i) => i !== 1)", output: "['a', 'c']", note: 'Remove index 1 without mutating' },
            { code: "[0, 1, '', 'hi', null, undefined, NaN].filter(Boolean)", output: "[1, 'hi']", note: 'filter(Boolean) strips all falsy values' },
            { code: '[{ id: 1 }, { id: 2 }].filter(u => u.id !== 1)', output: '[{ id: 2 }]', note: 'Remove object by property' },
          ],
        },
        {
          name: 'thisArg',
          type: 'any',
          optional: true,
          desc: 'Value used as `this` inside callbackFn (ignored by arrow functions). Rarely used.',
          examples: [
            {
              code: 'const rule = { banned: 99 };\n[10, 99, 20].filter(function (x) { return x !== this.banned; }, rule);',
              output: '[10, 20]',
            },
            {
              code: 'const keep = new Set([1, 3]);\n[1, 2, 3, 4].filter(keep.has, keep);',
              output: '[1, 3]',
              note: 'Bind Set instance as this',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Remove multiple unwanted values cleanly with a Set',
          code: "const drop = new Set(['spam', 'ads']);\nconst feed = ['news', 'spam', 'tech', 'ads'];\nfeed.filter(item => !drop.has(item));",
          output: "['news', 'tech']",
        },
      ],
      gotchas: [
        'filter(Boolean) also removes 0 and "" — if 0 is valid data, write filter(x => x != null) to strip only null and undefined.',
        'Forgetting to assign the result (arr.filter(x => x !== 2);) does nothing because filter() never mutates arr.',
      ],
    },
    {
      id: 'slice-drop',
      name: 'slice() (drop from ends)',
      syntax: 'arr.slice(n)       // drop first n\narr.slice(0, -n)   // drop last n',
      summary:
        'Drops elements from the beginning or end of an array WITHOUT mutating the original — the non-mutating alternative to shift() and pop().',
      returns: 'Returns a NEW Array. Original array is untouched.',
      tip: 'arr.slice(1) ≈ Python lst[1:].  arr.slice(0, -1) ≈ Python lst[:-1].',
      equivalent: { lang: 'python', id: 'slice-drop', label: 'lst[n:] / lst[:-n]' },
      args: [
        {
          name: 'start',
          type: 'integer',
          optional: true,
          default: '0',
          desc: 'Pass positive n to skip (drop) the first n items.',
          examples: [
            { code: '[10, 20, 30, 40].slice(1)', output: '[20, 30, 40]', note: 'Non-mutating shift()' },
            { code: '[10, 20, 30, 40].slice(2)', output: '[30, 40]', note: 'Drops first 2 items' },
            { code: '[10].slice(5)', output: '[]', note: 'Out-of-range returns [], never throws' },
          ],
        },
        {
          name: 'end',
          type: 'integer',
          optional: true,
          default: 'arr.length',
          desc: 'Pass negative -n with start = 0 to drop the last n items. Watch out: -0 equals 0, so slice(0, -0) returns []!',
          examples: [
            { code: '[10, 20, 30, 40].slice(0, -1)', output: '[10, 20, 30]', note: 'Non-mutating pop()' },
            { code: '[10, 20, 30, 40].slice(1, -1)', output: '[20, 30]', note: 'Drops first AND last item' },
            { code: 'const n = 0;\n[10, 20, 30].slice(0, -n)', output: '[]', note: '⚠ -0 === 0, so slice(0, 0) gives []!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Remove index i without mutating (pre-ES2023 pattern)',
          code: "const a = ['a', 'b', 'c', 'd'];\nconst i = 2;\n[...a.slice(0, i), ...a.slice(i + 1)];",
          output: "['a', 'b', 'd']",
        },
      ],
      gotchas: [
        'Dynamic arr.slice(0, -n) fails when n === 0 because -0 is 0 (returns [] instead of the full array!). Guard with n === 0 ? arr.slice() : arr.slice(0, -n).',
      ],
    },
    {
      id: 'rest-destructuring',
      name: '[first, ...rest] = arr',
      syntax: 'const [first, ...rest] = arr;\nconst [, ...withoutFirst] = arr;',
      summary:
        'Array destructuring with the rest syntax (...) peels off one or more leading elements AND collects the remaining items into a new array in a single expression.',
      returns: 'Creates a NEW Array in `rest`. Original array is untouched.',
      tip: 'const [head, ...tail] = arr ≈ Python head, *tail = lst (except JS only allows ...rest at the VERY END!).',
      equivalent: { lang: 'python', id: 'star-unpack-drop', label: 'first, *rest = lst' },
      args: [
        {
          name: '...rest',
          type: 'rest binding identifier',
          optional: false,
          desc: 'Must be the LAST item in the destructuring pattern. Receives a shallow copy of all remaining elements ([] if none left).',
          examples: [
            { code: 'const [first, ...rest] = [10, 20, 30];\n[first, rest];', output: '[10, [20, 30]]' },
            { code: 'const [, , ...afterTwo] = [1, 2, 3, 4];\nafterTwo;', output: '[3, 4]', note: 'Commas skip leading items' },
            { code: 'const [only, ...rest] = [42];\n[only, rest];', output: '[42, []]', note: 'No remaining items → []' },
            { code: 'const [first, ...rest] = [];\n[first, rest];', output: '[undefined, []]', note: 'Empty array is safe' },
          ],
        },
      ],
      examples: [
        {
          title: 'Separate CSV header row from data rows',
          code: "const rows = ['id,name', '1,Ada', '2,Linus'];\nconst [header, ...dataRows] = rows;\nconsole.log(header, dataRows);",
          output: "'id,name' ['1,Ada', '2,Linus']",
        },
      ],
      gotchas: [
        'const [...init, last] = arr is a SyntaxError in JS: rest element MUST be last. (Python allows *init, last = lst!)',
      ],
    },
    {
      id: 'clear',
      name: 'arr.length = 0 / arr = []',
      syntax: 'arr.length = 0;   // empties in place (all references see [])\narr.length = n;   // truncates to first n items\narr = [];         // reassigns variable to a new [] (let/var only)',
      summary:
        'JavaScript has no arr.clear() method. To empty an array in place (works with const and updates every shared reference), set arr.length = 0 (or arr.splice(0)). Assigning arr = [] creates a brand-new empty array instead.',
      returns:
        'arr.length = 0 MUTATES the existing array in place. arr = [] does NOT mutate the old array — it points the variable at a new empty Array.',
      tip: 'arr.length = 0 ≈ Python lst.clear() or lst[:] = [].  arr = [] ≈ Python lst = [].',
      equivalent: { lang: 'python', id: 'clear', label: 'clear() / lst = []' },
      args: [
        {
          name: 'arr.length = newLength',
          type: 'integer (0 … 2³²-1)',
          optional: false,
          desc: 'Setting length to 0 deletes all elements in place. Setting it to n < arr.length deletes everything from index n onward!',
          examples: [
            { code: 'const a = [1, 2, 3];\nconst alias = a;\na.length = 0;\n[a, alias];', output: '[[], []]', note: 'Both references see the emptied array; works on const!' },
            { code: 'const a = [10, 20, 30, 40, 50];\na.length = 2;\na;', output: '[10, 20]', note: 'Fastest way to truncate trailing elements in place' },
            { code: 'const a = [1, 2];\na.length = -1;', output: 'RangeError: Invalid array length' },
          ],
        },
        {
          name: 'arr = [] (reassignment)',
          type: 'empty array literal',
          optional: true,
          desc: 'Requires let (fails on const). Other variables still pointing to the old array keep all the old elements!',
          examples: [
            { code: 'let a = [1, 2, 3];\nconst alias = a;\na = [];\n[a, alias];', output: '[[], [1, 2, 3]]', note: 'alias still holds the old array!' },
            { code: 'const a = [1, 2];\na = [];', output: 'TypeError: Assignment to constant variable.' },
          ],
        },
      ],
      examples: [
        {
          title: 'Alternative in-place clear with splice(0)',
          code: 'const cache = [10, 20, 30];\nconst flushed = cache.splice(0);\nconsole.log(cache, flushed);',
          output: '[] [10, 20, 30]',
        },
      ],
      gotchas: [
        'Setting arr.length LARGER than the current length (e.g. [1, 2].length = 5) pads the array with empty holes ([1, 2, <3 empty items>]), not undefined.',
        'If another module or closure holds a reference to arr, arr = [] will NOT clear their reference — use arr.length = 0.',
      ],
    },
    {
      id: 'delete-operator',
      name: 'delete arr[i]  (⚠ anti-pattern)',
      syntax: 'delete arr[index]   // ⚠ DO NOT USE to remove array items',
      summary:
        'The object property operator `delete` removes the property at `index` and leaves an empty slot ("hole" / sparse array) WITHOUT shifting elements or shrinking `arr.length`!',
      returns:
        'MUTATES the array into a sparse array (leaves a hole) and returns `true`. `arr.length` DOES NOT CHANGE!',
      tip: 'TRAP for Python devs! Python `del lst[i]` cleanly removes & shifts items; JS `delete arr[i]` punches a hole! Use `arr.splice(i, 1)` instead.',
      equivalent: null,
      args: [
        {
          name: 'arr[index]',
          type: 'property access expression',
          optional: false,
          desc: 'Deletes the own property `"index"` from the array object, turning it into an empty slot while keeping length unchanged.',
          examples: [
            { code: 'const a = [10, 20, 30];\ndelete a[1];\na;', output: '[ 10, <1 empty item>, 30 ]', note: 'Leaves a hole!' },
            { code: 'const a = [10, 20, 30];\ndelete a[1];\na.length;', output: '3', note: '⚠ Length is STILL 3!' },
            { code: 'const a = [10, 20, 30];\ndelete a[1];\n[a[1], 1 in a];', output: '[undefined, false]', note: 'Reads as undefined, but key 1 is missing' },
          ],
        },
      ],
      examples: [
        {
          title: 'Why holes cause subtle bugs with iteration methods',
          code: 'const a = [1, 2, 3];\ndelete a[1];\nconsole.log(a.map(x => x * 10));\nconsole.log([...a]);',
          output: '[ 10, <1 empty item>, 30 ]\n[ 1, undefined, 3 ]',
        },
        {
          title: 'Correct fix: use splice(i, 1) or toSpliced(i, 1)',
          code: 'const a = [10, 20, 30];\na.splice(1, 1);\nconsole.log(a, a.length);',
          output: '[10, 30] 2',
        },
      ],
      gotchas: [
        'forEach(), map(), filter(), some(), and every() SKIP holes created by delete, while for...of, [...arr], and find() treat them as undefined!',
        'JSON.stringify([1, , 3]) serializes holes as null: "[1,null,3]". Always use splice() or filter() instead of delete.',
      ],
    },
  ],

  python: [
    {
      id: 'pop',
      name: 'pop()',
      syntax: 'lst.pop()\nlst.pop(i)',
      summary:
        'Removes AND returns the item at index `i` (by default `-1`, the last item). One method covers both JS `pop()` and JS `shift()`!',
      returns:
        'MUTATES the list in place and returns the removed item. Raises IndexError if the list is empty or `i` is out of range.',
      tip: 'lst.pop() ≈ JS arr.pop().  lst.pop(0) ≈ JS arr.shift(). Unlike JS, Python raises IndexError on [].pop()!',
      equivalent: { lang: 'js', id: 'pop', label: 'pop() / shift()' },
      args: [
        {
          name: 'i',
          type: 'int',
          optional: true,
          default: '-1',
          desc: 'Index of the item to remove and return. Supports negative indexes (-1 = last, -2 = second-last). Omitted → removes the last item in O(1) time.',
          examples: [
            { code: "a = ['x', 'y', 'z']\na.pop()", output: "'z'", note: "a is now ['x', 'y']" },
            { code: "a = ['x', 'y', 'z']\na.pop(0)\na", output: "['y', 'z']", note: "pop(0) removes 'x' from the front (like JS shift)" },
            { code: 'a = [10, 20, 30, 40]\na.pop(-2)', output: '30', note: 'a becomes [10, 20, 40]' },
            { code: '[].pop()', output: 'IndexError: pop from empty list', note: 'Raises error (JS returns undefined)' },
            { code: '[1, 2].pop(5)', output: 'IndexError: pop index out of range' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe pop with a fallback when list might be empty',
          code: 'stack = []\nlast = stack.pop() if stack else None\nlast',
          output: 'None',
        },
        {
          title: 'Fast O(1) front removal using collections.deque',
          code: 'from collections import deque\nq = deque([10, 20, 30])\nfirst = q.popleft()\n(first, list(q))',
          output: '(10, [20, 30])',
        },
      ],
      gotchas: [
        'lst.pop(0) is O(n) because all remaining elements shift left in memory. For real queues, use collections.deque and .popleft() which is O(1).',
        'Always check `if lst:` (or catch IndexError) before popping when the list might be empty.',
      ],
    },
    {
      id: 'remove',
      name: 'remove()',
      syntax: 'lst.remove(x)',
      summary:
        'Searches from left to right and removes the FIRST item whose value equals `x` (`==`). Does NOT remove subsequent duplicates.',
      returns:
        'MUTATES the list in place and returns `None`. Raises ValueError if `x` is not in the list.',
      tip: 'JS has NO built-in arr.remove(x)! In JS you write arr.filter(v => v !== x) (all matches, new array) or splice(indexOf(x), 1) (first match, in place).',
      equivalent: { lang: 'js', id: 'filter', label: 'filter() / splice(indexOf)' },
      args: [
        {
          name: 'x',
          type: 'any',
          optional: false,
          desc: 'The VALUE (not index!) to delete. Only the first matching element (by ==) is removed; raises ValueError if missing.',
          examples: [
            { code: "a = ['js', 'py', 'js', 'go']\na.remove('js')\na", output: "['py', 'js', 'go']", note: "Only the FIRST 'js' is removed" },
            { code: 'a = [10, 20]\nprint(a.remove(10))', output: 'None', note: 'Returns None, NOT the removed item' },
            { code: '[1, 2].remove(9)', output: 'ValueError: list.remove(x): x not in list' },
            { code: 'a = [0, 1, 2]\na.remove(False)\na', output: '[1, 2]', note: '⚠ False == 0 in Python, so 0 is removed!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Remove safely without risking ValueError',
          code: "tags = ['new', 'draft']\nif 'draft' in tags:\n    tags.remove('draft')\ntags",
          output: "['new']",
        },
      ],
      gotchas: [
        'remove(x) takes a VALUE, while pop(i) and del lst[i] take an INDEX: [10, 20, 30].remove(1) raises ValueError!',
        'remove(x) only deletes the FIRST match. To remove ALL occurrences of x, use a comprehension: [v for v in lst if v != x].',
        'NEVER call lst.remove(x) while iterating directly with `for x in lst:` — shifting elements causes the loop to skip the next item!',
      ],
    },
    {
      id: 'del',
      name: 'del lst[i] / del lst[a:b]',
      syntax: 'del lst[i]\ndel lst[start:stop]\ndel lst[start:stop:step]\ndel lst[:]     # clears all items',
      summary:
        'Python’s `del` statement deletes an item at an index, a contiguous slice, or even every n-th item IN PLACE, shifting remaining items so there are never any "holes".',
      returns:
        'Statement (no return value). MUTATES the list in place (`del lst` without brackets deletes the variable name itself!).',
      tip: 'del lst[i:j] ≈ JS arr.splice(i, j - i). Unlike JS `delete arr[i]`, Python `del lst[i]` actually shrinks len(lst)!',
      equivalent: { lang: 'js', id: 'splice', label: 'splice()' },
      args: [
        {
          name: 'i (single index)',
          type: 'int',
          optional: false,
          desc: 'Removes one element at index `i` (negative counts from the end). Raises IndexError if out of range.',
          examples: [
            { code: "a = ['a', 'b', 'c']\ndel a[1]\na", output: "['a', 'c']", note: 'len(a) shrinks to 2 (no holes!)' },
            { code: 'a = [10, 20, 30]\ndel a[-1]\na', output: '[10, 20]' },
            { code: 'a = [1, 2]\ndel a[5]', output: 'IndexError: list assignment index out of range' },
          ],
        },
        {
          name: 'start:stop[:step] (slice)',
          type: 'slice',
          optional: true,
          desc: 'Removes an entire slice in place — even stepped slices like `::2`! Out-of-bounds slice endpoints never raise IndexError.',
          examples: [
            { code: 'a = [10, 20, 30, 40, 50]\ndel a[1:4]\na', output: '[10, 50]', note: 'Deletes indexes 1, 2, 3' },
            { code: 'a = [0, 1, 2, 3, 4, 5]\ndel a[::2]\na', output: '[1, 3, 5]', note: 'Deletes every even index in place!' },
            { code: 'a = [1, 2, 3]\ndel a[:]\na', output: '[]', note: 'Same effect as a.clear()' },
          ],
        },
      ],
      examples: [
        {
          title: 'del lst[:] vs del lst',
          code: 'a = [1, 2, 3]\nalias = a\ndel a[:]   # empties the list object\n(a, alias)',
          output: '([], [])',
        },
      ],
      gotchas: [
        '`del lst` (no brackets!) unbinds the variable name `lst` instead of emptying the list — accessing `lst` afterwards raises NameError, while other references still see the old items.',
        'If you ALSO need the deleted value back, use `val = lst.pop(i)` instead of `del lst[i]`.',
      ],
    },
    {
      id: 'clear',
      name: 'clear()',
      syntax: 'lst.clear()',
      summary:
        'Removes all items from the list in place, leaving it with length 0. Every variable pointing to this list sees it become `[]`.',
      returns: 'MUTATES the list in place and returns `None`.',
      tip: 'lst.clear() ≈ JS arr.length = 0. (JS has no Array.prototype.clear() — only Set/Map have .clear() in JS!)',
      equivalent: { lang: 'js', id: 'clear', label: 'arr.length = 0' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'clear() takes no arguments. Equivalent to `del lst[:]` or `lst[:] = []`.',
          examples: [
            { code: 'a = [1, 2, 3]\nalias = a\na.clear()\n(a, alias)', output: '([], [])', note: 'Both references see []' },
            { code: 'a = [1, 2]\nprint(a.clear())', output: 'None', note: 'Returns None' },
            { code: '[].clear() or []', output: '[]', note: 'Safe on an already-empty list' },
          ],
        },
      ],
      examples: [
        {
          title: 'lst.clear() vs lst = [] when shared',
          code: 'shared = [1, 2, 3]\nholder = shared\nshared = []          # rebinds name only!\n(shared, holder)',
          output: '([], [1, 2, 3])',
        },
      ],
      gotchas: [
        '`lst = lst.clear()` sets `lst` to `None`! Call `lst.clear()` on its own line.',
        '`lst = []` creates a NEW empty list and leaves other references untouched; `lst.clear()` empties the existing list object.',
      ],
    },
    {
      id: 'slice-clear',
      name: 'lst[:] = [] / lst[a:b] = []',
      syntax: 'lst[:] = []        # clear all items in place\nlst[start:stop] = []   # remove a slice in place',
      summary:
        'Assigning an empty list `[]` to a slice removes those elements in place. `lst[:] = []` clears the entire list (classic Python idiom equivalent to `lst.clear()`).',
      returns: 'Statement (no return value). MUTATES the existing list in place.',
      tip: 'lst[a:b] = [] ≈ JS arr.splice(a, b - a).  lst[:] = [] ≈ JS arr.length = 0.',
      equivalent: { lang: 'js', id: 'clear', label: 'arr.length = 0 / splice()' },
      args: [
        {
          name: 'start:stop',
          type: 'slice',
          optional: true,
          desc: 'Contiguous slice to replace with nothing (`[]`). Omitting both bounds (`[:]`) empties the whole list while preserving object identity (`id(lst)`).',
          examples: [
            { code: 'a = [1, 2, 3]\nalias = a\na[:] = []\n(a, alias)', output: '([], [])', note: 'Mutates in place — alias updates too' },
            { code: 'a = [10, 20, 30, 40]\na[1:3] = []\na', output: '[10, 40]', note: 'Removes 20 and 30 in place' },
            { code: 'a = [10, 20, 30, 40]\na[2:] = []\na', output: '[10, 20]', note: 'Truncates from index 2 onward (like JS a.length = 2)' },
            { code: 'a = [1, 2, 3, 4]\na[::2] = []', output: 'ValueError: attempt to assign sequence of size 0 to extended slice of size 2', note: '⚠ Extended slices with step != 1 cannot shrink; use del a[::2]' },
          ],
        },
      ],
      examples: [
        {
          title: 'Truncate to at most N items in place',
          code: 'logs = [1, 2, 3, 4, 5]\nlogs[3:] = []\nlogs',
          output: '[1, 2, 3]',
        },
      ],
      gotchas: [
        'For stepped slices (`[::2]`), slice assignment requires exact same length — use `del lst[::2]` to delete stepped items.',
      ],
    },
    {
      id: 'comprehension-filter',
      name: '[x for x in lst if cond]',
      syntax: '[x for x in lst if x != val]\n[x for i, x in enumerate(lst) if i != idx]\nlist(filter(fn, lst))',
      summary:
        'List comprehension with an `if` filter is the most Pythonic way to remove ALL occurrences of a value, falsy items, or elements matching a condition — returning a fresh list.',
      returns: 'Returns a NEW list. NEVER mutates the original list (assign back `lst[:] = [...]` if you need in-place update).',
      tip: '[x for x in lst if x != 2] ≈ JS arr.filter(x => x !== 2). Safe way to "delete while looping"!',
      equivalent: { lang: 'js', id: 'filter', label: 'filter()' },
      args: [
        {
          name: 'if condition',
          type: 'boolean expression',
          optional: false,
          desc: 'Items where `condition` evaluates to True are KEPT; items where it is False are REMOVED.',
          examples: [
            { code: '[x for x in [1, 2, 3, 2, 4] if x != 2]', output: '[1, 3, 4]', note: 'Removes ALL 2s (unlike remove())' },
            { code: "[s for s in ['hi', '', None, 'ok'] if s]", output: "['hi', 'ok']", note: 'Removes falsy values (like JS filter(Boolean))' },
            { code: "[x for x in [0, 1, None, 2] if x is not None]", output: '[0, 1, 2]', note: 'Keeps 0, removes only None' },
            { code: "[x for i, x in enumerate(['a', 'b', 'c']) if i != 1]", output: "['a', 'c']", note: 'Remove by index without mutating' },
          ],
        },
      ],
      examples: [
        {
          title: 'Remove a set of banned values in O(n) time',
          code: "banned = {'spam', 'bot'}\nusers = ['ada', 'spam', 'grace', 'bot']\n[u for u in users if u not in banned]",
          output: "['ada', 'grace']",
        },
        {
          title: 'Combine with [:] to mutate existing references in place',
          code: 'nums = [1, -2, 3, -4]\nnums[:] = [n for n in nums if n > 0]\nnums',
          output: '[1, 3]',
        },
      ],
      gotchas: [
        'Use `x is not None` (not `x != None` or `if x`) when `0`, `False`, or `""` are valid items you want to keep.',
      ],
    },
    {
      id: 'slice-drop',
      name: 'lst[n:] / lst[:-n]',
      syntax: 'lst[n:]              # drop first n items\nlst[:-n]             # drop last n items\nlst[:i] + lst[i+1:]  # drop index i',
      summary:
        'Slicing builds a new list excluding items at the start, end, or around an index — leaving the original list completely untouched.',
      returns: 'Returns a NEW list (shallow copy). Original list is untouched.',
      tip: 'lst[1:] ≈ JS arr.slice(1).  lst[:i] + lst[i+n:] ≈ JS arr.toSpliced(i, n).',
      equivalent: { lang: 'js', id: 'slice-drop', label: 'slice() / toSpliced()' },
      args: [
        {
          name: 'start / stop',
          type: 'int | None',
          optional: true,
          desc: '`lst[n:]` skips the first `n` items; `lst[:-n]` drops the last `n` items; concatenating `lst[:i] + lst[i+count:]` omits a middle slice.',
          examples: [
            { code: '[10, 20, 30, 40][1:]', output: '[20, 30, 40]', note: 'Non-mutating pop(0)' },
            { code: '[10, 20, 30, 40][:-1]', output: '[10, 20, 30]', note: 'Non-mutating pop()' },
            { code: "a = ['a', 'b', 'c', 'd']\na[:1] + a[3:]", output: "['a', 'd']", note: 'Non-mutating removal of slice 1:3 (like JS toSpliced(1, 2))' },
            { code: 'n = 0\n[10, 20, 30][:-n]', output: '[]', note: '⚠ Same -0 == 0 trap as JS slice(0, -n)!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe dynamic drop-last-n helper',
          code: 'def drop_last(lst, n):\n    return lst[:] if n <= 0 else lst[:-n]\n\n(drop_last([1, 2, 3], 0), drop_last([1, 2, 3], 2))',
          output: '([1, 2, 3], [1])',
        },
      ],
      gotchas: [
        'Just like JS `arr.slice(0, -n)`, `lst[:-n]` when `n == 0` evaluates `lst[:0]` and returns `[]`! Guard `n == 0` explicitly.',
      ],
    },
    {
      id: 'star-unpack-drop',
      name: 'first, *rest = lst',
      syntax: 'first, *rest = lst\n*init, last = lst\nfirst, *middle, last = lst',
      summary:
        'Extended iterable unpacking (`*`) splits off leading and/or trailing items and packs everything else into a new list — more flexible than JS because `*` can appear anywhere on the left!',
      returns: 'Creates a NEW list in the `*` target variable. Original list is untouched.',
      tip: 'first, *rest = lst ≈ JS const [first, ...rest] = arr — PLUS Python allows *init, last = lst and first, *mid, last = lst!',
      equivalent: { lang: 'js', id: 'rest-destructuring', label: '[first, ...rest] = arr' },
      args: [
        {
          name: '*target',
          type: 'starred variable target',
          optional: false,
          desc: 'Collects zero or more remaining items into a `list` (even if the right-hand side was a tuple or range). At most ONE starred target is allowed per assignment.',
          examples: [
            { code: 'first, *rest = [10, 20, 30]\n(first, rest)', output: '(10, [20, 30])' },
            { code: '*init, last = [10, 20, 30]\n(init, last)', output: '([10, 20], 30)', note: 'Works at the start too! (SyntaxError in JS)' },
            { code: 'first, *middle, last = [1, 2, 3, 4]\nmiddle', output: '[2, 3]', note: 'Drops both ends at once' },
            { code: 'only, *rest = [42]\n(only, rest)', output: '(42, [])' },
            { code: 'first, *rest = []', output: 'ValueError: not enough values to unpack (expected at least 1, got 0)', note: 'Raises ValueError if fewer items than unstarred targets' },
          ],
        },
      ],
      examples: [
        {
          title: 'Discard first and last outlier scores with *_ / _',
          code: 'scores = [2, 85, 90, 88, 100]\n_, *trimmed, _ = sorted(scores)\ntrimmed',
          output: '[85, 88, 90]',
        },
      ],
      gotchas: [
        'Unlike JS `const [first, ...rest] = []` (which sets `first = undefined`), Python `first, *rest = []` raises `ValueError` when the list is empty.',
      ],
    },
  ],
};
