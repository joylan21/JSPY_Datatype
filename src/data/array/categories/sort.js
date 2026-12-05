// Array & List — Sorting and Reversing
// Shape matches src/data/array/js.js and python.js

export default {
  js: [
    {
      id: 'sort',
      name: 'sort()',
      syntax: 'arr.sort()\narr.sort(compareFn)',
      summary:
        'Sorts the elements of an array IN PLACE. Watch out: without a compareFn, items are converted to strings and sorted by UTF-16 code units, so 10 comes before 9!',
      returns: 'MUTATES the original array in place AND returns that same array reference.',
      tip: 'arr.sort((a, b) => a - b) ≈ Python lst.sort() — except JS returns the array while Python returns None!',
      equivalent: { lang: 'python', id: 'sort', label: 'lst.sort()' },
      args: [
        {
          name: 'compareFn',
          type: '(a, b) => number',
          optional: true,
          default: 'undefined (UTF-16 string order)',
          desc: 'Function defining sort order. Return < 0 to put a before b, > 0 to put b before a, or 0 to keep their original relative order (stable since ES2019). If omitted, every defined element is converted with String() and compared lexicographically.',
          examples: [
            { code: '[10, 9, 1, 20].sort()', output: '[1, 10, 20, 9]', note: '⚠ Default trap: sorted as strings ("10" < "9")!' },
            { code: '[10, 9, 1, 20].sort((a, b) => a - b)', output: '[1, 9, 10, 20]', note: 'Ascending numbers' },
            { code: '[10, 9, 1, 20].sort((a, b) => b - a)', output: '[20, 10, 9, 1]', note: 'Descending numbers' },
            { code: "['banana', 'apple', 'cherry'].sort()", output: "['apple', 'banana', 'cherry']", note: 'Lowercase ASCII strings' },
            { code: "[1, 2].sort('asc')", output: 'TypeError: The comparison function must be either a function or undefined: asc', note: 'Non-function throws TypeError' },
          ],
        },
      ],
      examples: [
        {
          title: 'Mutates original AND returns same reference',
          code: 'const a = [3, 1, 2];\nconst b = a.sort((x, y) => x - y);\nconsole.log(a, a === b);',
          output: '[1, 2, 3] true',
        },
        {
          title: 'Sort objects by numeric property',
          code: "const users = [{ name: 'Bo', age: 30 }, { name: 'Al', age: 25 }];\nusers.sort((a, b) => a.age - b.age);",
          output: "[{ name: 'Al', age: 25 }, { name: 'Bo', age: 30 }]",
        },
        {
          title: 'undefined and sparse holes always go to the end',
          code: '[3, undefined, 1, , 2].sort((a, b) => a - b)',
          output: '[1, 2, 3, undefined, <1 empty item>]',
        },
      ],
      gotchas: [
        '[10, 9, 1].sort() gives [1, 10, 9] because numbers are stringified first. Always pass (a, b) => a - b for numbers.',
        'Never return a boolean like (a, b) => a > b: true/false coerce to 1/0 (never negative!), producing broken sorts.',
        'sort() mutates in place — sorting React state/props directly causes bugs. Use toSorted() or [...arr].sort() instead.',
        'undefined elements are pushed to the end WITHOUT calling compareFn on them.',
      ],
    },
    {
      id: 'to-sorted',
      name: 'toSorted()',
      syntax: 'arr.toSorted()\narr.toSorted(compareFn)',
      summary:
        'The non-mutating twin of sort() (ES2023). Returns a NEW sorted array and leaves the original array completely untouched.',
      returns: 'A NEW sorted Array (shallow copy); original array is NOT mutated.',
      tip: 'arr.toSorted(fn) ≈ Python sorted(lst, key=...).',
      equivalent: { lang: 'python', id: 'sorted', label: 'sorted()' },
      args: [
        {
          name: 'compareFn',
          type: '(a, b) => number',
          optional: true,
          default: 'undefined (UTF-16 string order)',
          desc: 'Same comparison callback as sort(): negative → a first, positive → b first, 0 → keep relative order. Omitting it still sorts as UTF-16 strings.',
          examples: [
            { code: 'const a = [3, 1, 2];\nconst b = a.toSorted((x, y) => x - y);\n[a, b]', output: '[[3, 1, 2], [1, 2, 3]]', note: 'Original array untouched' },
            { code: '[10, 9, 1].toSorted()', output: '[1, 10, 9]', note: '⚠ Still defaults to string sort without compareFn!' },
            { code: "['bb', 'ccc', 'a'].toSorted((a, b) => a.length - b.length)", output: "['a', 'bb', 'ccc']", note: 'Sort by string length' },
            { code: '[3, , 1].toSorted((a, b) => a - b)', output: '[1, 3, undefined]', note: 'Sparse holes become real undefined values' },
          ],
        },
      ],
      examples: [
        {
          title: 'Top 2 leaderboard scores without mutating scores',
          code: 'const scores = [42, 99, 17, 88];\nconst top2 = scores.toSorted((a, b) => b - a).slice(0, 2);\nconsole.log(scores, top2);',
          output: '[42, 99, 17, 88] [99, 88]',
        },
      ],
      gotchas: [
        'toSorted() did NOT fix the default string-sort trap: [10, 2].toSorted() is still [10, 2]!',
        'Shallow copy only: mutating an object inside the returned array still mutates that object in the original array.',
        'Unlike sort(), sparse empty slots are converted into real undefined elements.',
      ],
    },
    {
      id: 'reverse',
      name: 'reverse()',
      syntax: 'arr.reverse()',
      summary:
        'Reverses the order of elements IN PLACE — the first item becomes the last and the last becomes the first.',
      returns: 'MUTATES the original array in place AND returns that same array reference.',
      tip: 'arr.reverse() ≈ Python lst.reverse() — but JS returns the array while Python returns None.',
      equivalent: { lang: 'python', id: 'reverse', label: 'lst.reverse()' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'reverse() takes zero arguments; any extra arguments passed are ignored.',
          examples: [
            { code: 'const a = [1, 2, 3];\na.reverse();\na', output: '[3, 2, 1]', note: 'Mutates in place' },
            { code: "['a', 'b', 'c'].reverse()", output: "['c', 'b', 'a']", note: 'Also returns the array' },
            { code: '[].reverse()', output: '[]', note: 'Empty array stays empty' },
            { code: '[1, , 3].reverse()', output: '[3, <1 empty item>, 1]', note: 'Sparse holes stay holes' },
          ],
        },
      ],
      examples: [
        {
          title: 'Shared reference surprise',
          code: 'const orig = [1, 2, 3];\nconst rev = orig.reverse();\nconsole.log(orig, orig === rev);',
          output: '[3, 2, 1] true',
        },
        {
          title: 'Reverse a string safely (handles emoji)',
          code: "[...'hi 👋'].reverse().join('')",
          output: "'👋 ih'",
        },
      ],
      gotchas: [
        'const rev = arr.reverse() mutates arr too! Use arr.toReversed() or [...arr].reverse() to keep arr intact.',
      ],
    },
    {
      id: 'to-reversed',
      name: 'toReversed()',
      syntax: 'arr.toReversed()',
      summary:
        'The non-mutating twin of reverse() (ES2023). Returns a NEW array with the elements in reverse order without changing the original.',
      returns: 'A NEW Array (shallow copy); original array is NOT mutated.',
      tip: 'arr.toReversed() ≈ Python lst[::-1] or list(reversed(lst)).',
      equivalent: { lang: 'python', id: 'slice-reverse', label: 'lst[::-1]' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Takes no arguments and builds a dense reversed shallow copy.',
          examples: [
            { code: 'const a = [1, 2, 3];\nconst b = a.toReversed();\n[a, b]', output: '[[1, 2, 3], [3, 2, 1]]', note: 'Original unchanged' },
            { code: "['first', 'last'].toReversed()", output: "['last', 'first']" },
            { code: '[].toReversed()', output: '[]' },
            { code: '[1, , 3].toReversed()', output: '[3, undefined, 1]', note: 'Empty slots become undefined' },
          ],
        },
      ],
      examples: [
        {
          title: 'Newest-first chat log display',
          code: "const log = ['joined', 'typed', 'sent'];\nlog.toReversed();",
          output: "['sent', 'typed', 'joined']",
        },
      ],
      gotchas: [
        'Like [...arr].reverse(), this is a shallow copy — inner objects/arrays are still shared with the original.',
      ],
    },
    {
      id: 'locale-compare',
      name: 'localeCompare() / Intl.Collator',
      syntax: 'arr.sort((a, b) => a.localeCompare(b))\narr.toSorted((a, b) => a.localeCompare(b, locales, options))\nconst collator = new Intl.Collator(locales, options);\narr.toSorted(collator.compare)',
      summary:
        'Compares strings using real human language rules instead of raw UTF-16 code points — handling uppercase/lowercase, accents, and embedded numbers ("file2" before "file10").',
      returns: 'localeCompare() returns a negative, 0, or positive number; sort() MUTATES while toSorted() returns a NEW Array.',
      tip: 'Richer built-in i18n than Python! Python uses key=str.casefold for case or locale.strxfrm / third-party natsort.',
      equivalent: null,
      args: [
        {
          name: 'compareString (b)',
          type: 'string',
          optional: false,
          desc: 'The string to compare against `a`. Returns < 0 if `a` sorts before `b`, > 0 if after, or 0 if equivalent.',
          examples: [
            { code: "['Banana', 'apple', 'Cherry'].toSorted((a, b) => a.localeCompare(b, 'en'))", output: "['apple', 'Banana', 'Cherry']", note: 'Default .sort() would put Banana & Cherry before apple!' },
            { code: "['éclair', 'ebony', 'élan'].toSorted((a, b) => a.localeCompare(b, 'fr'))", output: "['ebony', 'éclair', 'élan']", note: 'Accented letters sorted near e, not after z' },
            { code: '[10, 2].sort((a, b) => a.localeCompare(b))', output: 'TypeError: a.localeCompare is not a function', note: 'Strings only!' },
          ],
        },
        {
          name: 'locales',
          type: 'string | string[] | undefined',
          optional: true,
          default: 'undefined (runtime default locale)',
          desc: 'BCP 47 language tag (like "en", "de", "sv") or array of fallback tags. Pass undefined to use the user’s system locale while still passing options.',
          examples: [
            { code: "['ä', 'z'].toSorted((a, b) => a.localeCompare(b, 'de'))", output: "['ä', 'z']", note: 'German: ä sorts with a' },
            { code: "['ä', 'z'].toSorted((a, b) => a.localeCompare(b, 'sv'))", output: "['z', 'ä']", note: 'Swedish: ä is at the end of the alphabet' },
          ],
        },
        {
          name: 'options',
          type: '{ numeric?: boolean, sensitivity?: string, caseFirst?: string }',
          optional: true,
          desc: 'Key options: numeric: true sorts "2" before "10"; sensitivity: "base" ignores case & accents; caseFirst: "upper" | "lower" controls tie-breaking.',
          examples: [
            { code: "['file10.txt', 'file2.txt', 'file1.txt'].toSorted((a, b) =>\n  a.localeCompare(b, undefined, { numeric: true }))", output: "['file1.txt', 'file2.txt', 'file10.txt']", note: 'Natural numeric sort!' },
            { code: "['b', 'A', 'á'].toSorted((a, b) =>\n  a.localeCompare(b, 'en', { sensitivity: 'base' }))", output: "['A', 'á', 'b']", note: 'Case- & accent-insensitive' },
            { code: "['a', 'A'].toSorted((a, b) =>\n  a.localeCompare(b, 'en', { caseFirst: 'upper' }))", output: "['A', 'a']", note: 'Uppercase before lowercase' },
          ],
        },
      ],
      examples: [
        {
          title: 'Fast sorting for large lists with Intl.Collator',
          code: "const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });\n['v10', 'V2', 'v1'].toSorted(collator.compare);",
          output: "['v1', 'V2', 'v10']",
        },
      ],
      gotchas: [
        'Plain .sort() orders by UTF-16 code units where "Z" (90) < "a" (97), so ALL capitalised words jump ahead of lowercase ones.',
        'For thousands of strings, pre-create new Intl.Collator(locale, opts) once and pass collator.compare — calling localeCompare with options inside sort() re-initializes settings every step.',
      ],
    },
    {
      id: 'multi-key',
      name: 'Multi-key sort (|| chain)',
      syntax: 'arr.toSorted((a, b) => primaryCmp(a, b) || secondaryCmp(a, b))',
      summary:
        'Sorts by a primary field first and breaks ties with one or more secondary fields. Because 0 (a tie) is falsy in JavaScript, chaining comparators with || naturally falls through to the next tie-breaker!',
      returns: 'Returns a NEW Array with toSorted(), or MUTATES in place with sort().',
      tip: 'JS chains comparators with ||; Python returns a tuple key=lambda x: (x.a, x.b).',
      equivalent: { lang: 'python', id: 'multi-key', label: 'Tuple key / itemgetter()' },
      args: [
        {
          name: 'primaryCmp || secondaryCmp',
          type: '(a, b) => number',
          optional: false,
          desc: 'Each expression returns negative, 0, or positive. Whenever two items tie (0), || evaluates the next comparison in the chain.',
          examples: [
            {
              code: "const staff = [{ dept: 'eng', age: 30 }, { dept: 'eng', age: 25 }, { dept: 'art', age: 40 }];\nstaff.toSorted((a, b) => a.dept.localeCompare(b.dept) || a.age - b.age)",
              output: "[{ dept: 'art', age: 40 }, { dept: 'eng', age: 25 }, { dept: 'eng', age: 30 }]",
              note: 'dept ASC, then age ASC on ties',
            },
            {
              code: "const board = [{ pts: 10, name: 'Bo' }, { pts: 20, name: 'Cy' }, { pts: 20, name: 'Al' }];\nboard.toSorted((a, b) => b.pts - a.pts || a.name.localeCompare(b.name))",
              output: "[{ pts: 20, name: 'Al' }, { pts: 20, name: 'Cy' }, { pts: 10, name: 'Bo' }]",
              note: 'Mixed directions: pts DESC, then name ASC',
            },
            {
              code: "[[2, 'b'], [1, 'z'], [1, 'a']].toSorted((a, b) => a[0] - b[0] || a[1].localeCompare(b[1]))",
              output: "[[1, 'a'], [1, 'z'], [2, 'b']]",
              note: 'Sort 2D pairs element-by-element',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Pinned items first, then alphabetical',
          code: "const notes = [{ title: 'Buy milk', pinned: false }, { title: 'Taxes', pinned: true }, { title: 'Call mom', pinned: true }];\nnotes.toSorted((a, b) => Number(b.pinned) - Number(a.pinned) || a.title.localeCompare(b.title));",
          output: "[{ title: 'Call mom', pinned: true }, { title: 'Taxes', pinned: true }, { title: 'Buy milk', pinned: false }]",
        },
      ],
      gotchas: [
        'Unlike Python tuples, JS arrays CANNOT be compared with < or > cleanly: [10, 1] < [2, 9] evaluates "10,1" < "2,9" (true)! Always compare each field explicitly.',
        'Use || (not ??) to chain comparators — 0 is falsy for ||, whereas ?? only falls through on null/undefined.',
      ],
    },
  ],

  python: [
    {
      id: 'sort',
      name: 'lst.sort()',
      syntax: 'lst.sort(*, key=None, reverse=False)',
      summary:
        'Sorts a list IN PLACE using Timsort (fast and stable). Unlike JavaScript, numbers sort numerically out of the box — and lst.sort() returns None to remind you it mutated the list!',
      returns: 'MUTATES the list in place and ALWAYS returns None.',
      tip: 'lst.sort() ≈ JS arr.sort((a, b) => a - b) — but NEVER write x = lst.sort() because it returns None!',
      equivalent: { lang: 'js', id: 'sort', label: 'sort()' },
      args: [
        {
          name: 'key',
          type: 'callable | None (keyword-only)',
          optional: true,
          default: 'None',
          desc: 'A 1-argument function called once per item to extract a comparison key (e.g. len, str.lower, lambda x: x["age"]). None compares items directly.',
          examples: [
            { code: 'nums = [10, 9, 1, 20]\nnums.sort()\nnums', output: '[1, 9, 10, 20]', note: 'Real numeric sort by default!' },
            { code: "words = ['banana', 'pie', 'a']\nwords.sort(key=len)\nwords", output: "['a', 'pie', 'banana']", note: 'Sort by length' },
            { code: "names = ['bob', 'Alice', 'charlie']\nnames.sort(key=str.lower)\nnames", output: "['Alice', 'bob', 'charlie']", note: 'Case-insensitive sort' },
            { code: '[3, 1, 2].sort(len)', output: 'TypeError: sort() takes no positional arguments', note: 'Must write key=len' },
          ],
        },
        {
          name: 'reverse',
          type: 'bool (keyword-only)',
          optional: true,
          default: 'False',
          desc: 'If True, sorts in descending order (still stable: equal keys keep their original left-to-right order).',
          examples: [
            { code: 'nums = [1, 3, 2]\nnums.sort(reverse=True)\nnums', output: '[3, 2, 1]', note: 'Descending' },
            { code: "words = ['a', 'ccc', 'bb']\nwords.sort(key=len, reverse=True)\nwords", output: "['ccc', 'bb', 'a']", note: 'Combine key and reverse' },
            { code: "[1, 'a'].sort()", output: "TypeError: '<' not supported between instances of 'str' and 'int'", note: 'Mixed incomparable types fail loudly' },
          ],
        },
      ],
      examples: [
        {
          title: 'The classic None return trap',
          code: 'a = [3, 1, 2]\nresult = a.sort()\nprint(result, a)',
          output: 'None [1, 2, 3]',
        },
        {
          title: 'Sort list of dicts by field',
          code: "users = [{'name': 'Bo', 'age': 30}, {'name': 'Al', 'age': 25}]\nusers.sort(key=lambda u: u['age'])\nusers",
          output: "[{'name': 'Al', 'age': 25}, {'name': 'Bo', 'age': 30}]",
        },
      ],
      gotchas: [
        'lst = lst.sort() overwrites your list with None! Call lst.sort() on its own line, or use sorted(lst) when assigning.',
        'Python refuses to guess how to order mixed types like [1, "2"] or [1, None] — pass an explicit key (e.g. key=str or key=lambda x: (x is None, x)).',
        '.sort() is a list-only method. For tuples, sets, dicts, or strings, use sorted().',
      ],
    },
    {
      id: 'sorted',
      name: 'sorted()',
      syntax: 'sorted(iterable, /, *, key=None, reverse=False)',
      summary:
        'Built-in function that takes ANY iterable and returns a NEW sorted list, leaving the original untouched.',
      returns: 'A NEW sorted list; original iterable is NOT mutated.',
      tip: 'sorted(x) ≈ JS arr.toSorted() — and works on strings, sets, dicts, tuples, and generators too!',
      equivalent: { lang: 'js', id: 'to-sorted', label: 'toSorted()' },
      args: [
        {
          name: 'iterable',
          type: 'iterable (positional-only)',
          optional: false,
          desc: 'Any iterable object: list, tuple, str, set, dict (iterates keys), range, or generator.',
          examples: [
            { code: 'a = [3, 1, 2]\nb = sorted(a)\n(a, b)', output: '([3, 1, 2], [1, 2, 3])', note: 'Original list untouched' },
            { code: "sorted('cab')", output: "['a', 'b', 'c']", note: 'String → list of characters' },
            { code: 'sorted({30, 10, 20})', output: '[10, 20, 30]', note: 'Set → sorted list' },
            { code: "sorted({'b': 1, 'a': 2})", output: "['a', 'b']", note: 'Dict → sorted list of keys' },
          ],
        },
        {
          name: 'key',
          type: 'callable | None (keyword-only)',
          optional: true,
          default: 'None',
          desc: '1-argument function computing a comparison key once per element.',
          examples: [
            { code: "sorted(['bb', 'a', 'ccc'], key=len)", output: "['a', 'bb', 'ccc']" },
            { code: 'sorted([-10, 5, -2], key=abs)', output: '[-2, 5, -10]', note: 'Sort by absolute value' },
            { code: "sorted({'b': 20, 'a': 50}.items(), key=lambda kv: kv[1])", output: "[('b', 20), ('a', 50)]", note: 'Sort dict items by value' },
          ],
        },
        {
          name: 'reverse',
          type: 'bool (keyword-only)',
          optional: true,
          default: 'False',
          desc: 'True sorts from largest to smallest.',
          examples: [
            { code: 'sorted([1, 3, 2], reverse=True)', output: '[3, 2, 1]' },
            { code: "sorted(['a', 'ccc', 'bb'], key=len, reverse=True)", output: "['ccc', 'bb', 'a']" },
          ],
        },
      ],
      examples: [
        {
          title: 'Check if two words are anagrams',
          code: "sorted('listen') == sorted('silent')",
          output: 'True',
        },
        {
          title: 'Timsort stability keeps ties in original order',
          code: "sorted(['pear', 'plum', 'fig'], key=len)",
          output: "['fig', 'pear', 'plum']",
        },
      ],
      gotchas: [
        'sorted() ALWAYS returns a list — even sorted("cba") returns ["a", "b", "c"], so wrap with "".join(...) if you want a string back.',
        'key and reverse are keyword-only: sorted(lst, len) raises TypeError.',
      ],
    },
    {
      id: 'reverse',
      name: 'lst.reverse()',
      syntax: 'lst.reverse()',
      summary:
        'Reverses the elements of a list IN PLACE using O(1) extra memory.',
      returns: 'MUTATES the list in place and ALWAYS returns None.',
      tip: 'lst.reverse() ≈ JS arr.reverse() — except Python returns None instead of the list.',
      equivalent: { lang: 'js', id: 'reverse', label: 'reverse()' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Takes no arguments.',
          examples: [
            { code: 'a = [1, 2, 3]\na.reverse()\na', output: '[3, 2, 1]', note: 'Mutates in place' },
            { code: 'res = [1, 2].reverse()\nprint(res)', output: 'None', note: 'Returns None!' },
            { code: 'a = []\na.reverse()\na', output: '[]' },
          ],
        },
      ],
      examples: [
        {
          title: 'Swap ends of a large buffer without copying',
          code: 'buf = [10, 20, 30, 40]\nbuf.reverse()\nbuf',
          output: '[40, 30, 20, 10]',
        },
      ],
      gotchas: [
        'Never write rev = lst.reverse() — rev will be None and lst will be mutated! Use lst[::-1] or list(reversed(lst)) for a copy.',
        'Strings and tuples are immutable and have no .reverse() method.',
      ],
    },
    {
      id: 'reversed',
      name: 'reversed()',
      syntax: 'reversed(seq)\nlist(reversed(seq))',
      summary:
        'Built-in that returns a lazy reverse iterator over a sequence without copying it. Wrap in list() when you want an actual reversed list.',
      returns: 'A lazy reverse iterator (NOT a list until wrapped in list()); original is NOT mutated.',
      tip: 'list(reversed(lst)) ≈ JS arr.toReversed(). Great for `for x in reversed(lst):` with zero memory overhead!',
      equivalent: { lang: 'js', id: 'to-reversed', label: 'toReversed()' },
      args: [
        {
          name: 'seq',
          type: 'sequence | object implementing __reversed__',
          optional: false,
          desc: 'Works on lists, tuples, strings, range(), and dicts/dict views (Python 3.8+). Does NOT work on sets or generators.',
          examples: [
            { code: 'reversed([1, 2, 3])', output: '<list_reverseiterator object at 0x...>', note: 'Lazy iterator, O(1) memory' },
            { code: 'list(reversed([1, 2, 3]))', output: '[3, 2, 1]', note: 'Materialize into a new list' },
            { code: "''.join(reversed('abc'))", output: "'cba'", note: 'Reverse a string' },
            { code: 'list(reversed(range(4)))', output: '[3, 2, 1, 0]' },
            { code: 'reversed({1, 2})', output: "TypeError: 'set' object is not reversible", note: 'Sets & generators are not reversible' },
          ],
        },
      ],
      examples: [
        {
          title: 'Loop backwards cleanly without copying',
          code: '[x * 10 for x in reversed([1, 2, 3])]',
          output: '[30, 20, 10]',
        },
        {
          title: 'Iterator is exhausted after one pass',
          code: 'it = reversed([1, 2])\n(list(it), list(it))',
          output: '([2, 1], [])',
        },
      ],
      gotchas: [
        'Printing reversed([1, 2, 3]) shows <list_reverseiterator ...>, not [3, 2, 1] — wrap with list() when you need a list.',
        'Like map() and filter(), the iterator is single-use and becomes empty once consumed.',
      ],
    },
    {
      id: 'slice-reverse',
      name: 'lst[::-1]',
      syntax: 'lst[::-1]',
      summary:
        'Slicing with a step of -1 creates a NEW reversed shallow copy of a list (or string/tuple) in one tiny expression.',
      returns: 'A NEW reversed list (shallow copy); original list is NOT mutated.',
      tip: 'lst[::-1] ≈ JS arr.toReversed().',
      equivalent: { lang: 'js', id: 'to-reversed', label: 'toReversed()' },
      args: [
        {
          name: 'step = -1',
          type: 'slice [start:stop:step]',
          optional: false,
          desc: 'Omitting start and stop with a negative step walks from the end of the list to the beginning, producing a new list.',
          examples: [
            { code: 'a = [1, 2, 3]\nb = a[::-1]\n(a, b)', output: '([1, 2, 3], [3, 2, 1])', note: 'Original untouched' },
            { code: "'hello'[::-1]", output: "'olleh'", note: 'Preserves sequence type (str → str, tuple → tuple)' },
            { code: '[0, 1, 2, 3, 4][::-2]', output: '[4, 2, 0]', note: 'Every 2nd item from the end' },
            { code: '[1, 2, 3][::0]', output: 'ValueError: slice step cannot be zero' },
          ],
        },
      ],
      examples: [
        {
          title: 'Quick palindrome check',
          code: "word = 'racecar'\nword == word[::-1]",
          output: 'True',
        },
        {
          title: 'Reverse only indices 1..3',
          code: '[10, 20, 30, 40, 50][3:0:-1]',
          output: '[40, 30, 20]',
        },
      ],
      gotchas: [
        'lst[::-1] allocates a full copy in memory; inside a for-loop, prefer `for x in reversed(lst):` to avoid copying.',
      ],
    },
    {
      id: 'multi-key',
      name: 'Tuple key / itemgetter()',
      syntax: 'sorted(lst, key=lambda x: (x.k1, x.k2))\nfrom operator import itemgetter, attrgetter\nsorted(lst, key=itemgetter(k1, k2))\nsorted(lst, key=attrgetter(attr1, attr2))',
      summary:
        'Python compares tuples element-by-element from left to right (moving to the next item only on a tie), making multi-criteria sorting effortless with a tuple key or operator.itemgetter.',
      returns: 'Returns a NEW list with sorted(), or MUTATES and returns None with lst.sort().',
      tip: 'Python key=lambda x: (x.a, x.b) ≈ JS (x, y) => cmpA(x, y) || cmpB(x, y).',
      equivalent: { lang: 'js', id: 'multi-key', label: 'Multi-key || comparator' },
      args: [
        {
          name: 'tuple key',
          type: 'callable returning tuple',
          optional: false,
          desc: 'Return (primary, secondary, ...). Negate numeric fields (-x) to flip their direction while keeping others ascending.',
          examples: [
            {
              code: "staff = [('eng', 30), ('eng', 25), ('art', 40)]\nsorted(staff, key=lambda u: (u[0], u[1]))",
              output: "[('art', 40), ('eng', 25), ('eng', 30)]",
              note: 'dept ASC, then age ASC on ties',
            },
            {
              code: "board = [('Bo', 10), ('Cy', 20), ('Al', 20)]\nsorted(board, key=lambda s: (-s[1], s[0]))",
              output: "[('Al', 20), ('Cy', 20), ('Bo', 10)]",
              note: 'Negate numbers (-s[1]) for mixed DESC + ASC!',
            },
            {
              code: "sorted(['pear', 'Apple', 'apricot'], key=lambda s: (s.lower(), s))",
              output: "['Apple', 'apricot', 'pear']",
              note: 'Case-insensitive with deterministic tie-breaker',
            },
          ],
        },
        {
          name: 'itemgetter / attrgetter',
          type: 'operator.itemgetter(*keys) | operator.attrgetter(*attrs)',
          optional: true,
          desc: 'Standard-library helpers implemented in C that build a tuple key for dict keys / sequence indices (itemgetter) or object attributes (attrgetter, supports dotted paths like "addr.city").',
          examples: [
            {
              code: "from operator import itemgetter\nrows = [{'dept': 'eng', 'age': 30}, {'dept': 'eng', 'age': 25}]\nsorted(rows, key=itemgetter('dept', 'age'))",
              output: "[{'dept': 'eng', 'age': 25}, {'dept': 'eng', 'age': 30}]",
              note: 'Fast & clean multi-field dict sort',
            },
            {
              code: "from operator import itemgetter\nsorted([(2, 'b'), (1, 'z'), (1, 'a')], key=itemgetter(0, 1))",
              output: "[(1, 'a'), (1, 'z'), (2, 'b')]",
            },
            {
              code: "from operator import itemgetter\nsorted([{'a': 1}], key=itemgetter('missing'))",
              output: "KeyError: 'missing'",
              note: 'Missing key raises KeyError',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Mixed ASC/DESC on strings via multi-pass Timsort stability',
          code: "rows = [('eng', 'Bo'), ('art', 'Al'), ('eng', 'Cy')]\ns = sorted(rows, key=lambda r: r[1])              # 1. secondary ASC\ns = sorted(s, key=lambda r: r[0], reverse=True)  # 2. primary DESC\ns",
          output: "[('eng', 'Bo'), ('eng', 'Cy'), ('art', 'Al')]",
        },
        {
          title: 'Push None values safely to the end',
          code: 'sorted([3, None, 1, None, 2], key=lambda x: (x is None, x))',
          output: '[1, 2, 3, None, None]',
        },
      ],
      gotchas: [
        'You cannot negate strings (-s.name raises TypeError). For mixed ASC/DESC strings, sort by the secondary key first, then sort by the primary key (Timsort stability preserves the first sort on ties).',
        'In (x is None, x), False < True puts real values (False) before None (True) without ever comparing None < int!',
      ],
    },
    {
      id: 'cmp-to-key',
      name: 'functools.cmp_to_key()',
      syntax: 'from functools import cmp_to_key\nsorted(iterable, key=cmp_to_key(cmp_fn))\nlst.sort(key=cmp_to_key(cmp_fn))',
      summary:
        'Adapts a JS-style 2-argument comparison function cmp(a, b) (returning negative, 0, or positive) into a Python key= function.',
      returns: 'Returns a key wrapper class; sorted() returns a NEW list while lst.sort() MUTATES and returns None.',
      tip: 'Direct bridge from JS arr.sort((a, b) => ...) when a rule depends on comparing pairs directly.',
      equivalent: { lang: 'js', id: 'sort', label: 'sort(compareFn)' },
      args: [
        {
          name: 'cmp_fn',
          type: '(a, b) => int | float',
          optional: false,
          desc: 'Function taking two elements and returning < 0 if a < b, 0 if equal, or > 0 if a > b.',
          examples: [
            {
              code: 'from functools import cmp_to_key\nsorted([10, 9, 1], key=cmp_to_key(lambda a, b: a - b))',
              output: '[1, 9, 10]',
              note: 'JS-style subtraction comparator in Python',
            },
            {
              code: "from functools import cmp_to_key\npieces = ['3', '30', '34', '5', '9']\nsorted(pieces, key=cmp_to_key(lambda a, b: -1 if a + b > b + a else (1 if a + b < b + a else 0)))",
              output: "['9', '5', '34', '3', '30']",
              note: 'Largest concatenated number ("9534330")',
            },
            {
              code: "from functools import cmp_to_key\nsorted([1, 2], key=cmp_to_key('bad'))",
              output: "TypeError: 'str' object is not callable",
              note: 'Fails as soon as two items are compared',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Locale-aware sort with locale.strcoll',
          code: "import locale\nfrom functools import cmp_to_key\n# Equivalent to key=locale.strxfrm\nsorted(['b', 'a', 'c'], key=cmp_to_key(locale.strcoll))",
          output: "['a', 'b', 'c']",
        },
      ],
      gotchas: [
        'Prefer a normal key= function whenever possible: key= runs O(n) times, whereas cmp_to_key runs cmp_fn O(n log n) times and wraps every item in a helper object.',
      ],
    },
  ],
};
