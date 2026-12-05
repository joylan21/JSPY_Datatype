// Aggregate / reduce-to-one-value helpers (sum, min, max, count, average…)
// JS arrays have NO built-in sum/min/max, so the js list is empty and jsEmptyNote explains the workarounds.

export default {
  js: [],
  jsEmptyNote:
    'JavaScript arrays have NO built-in sum(), min(), max(), average() or count() methods. Use these idioms instead:\n' +
    '• Sum → arr.reduce((a, b) => a + b, 0)   (always pass the 0 starting value, otherwise [].reduce(...) throws TypeError: Reduce of empty array with no initial value)\n' +
    '• Min / Max → Math.min(...arr) / Math.max(...arr)   (an empty array gives Infinity / -Infinity, any non-number gives NaN, and spreading a HUGE array (~100k+ items) can throw RangeError: Maximum call stack size exceeded — use arr.reduce((a, b) => Math.max(a, b), -Infinity) for big arrays)\n' +
    '• Average → arr.reduce((a, b) => a + b, 0) / arr.length   (an empty array gives 0 / 0 = NaN, so check arr.length first)\n' +
    '• Count matching items → arr.filter(x => x > 2).length   (or arr.reduce((n, x) => n + (x > 2), 0) to avoid building a new array)\n' +
    '• Product → arr.reduce((a, b) => a * b, 1)\n' +
    '• Length → arr.length is a property, not a function (no parentheses).',
  python: [
    {
      id: 'sum',
      name: 'sum()',
      syntax: 'sum(iterable)\nsum(iterable, start)\nsum(iterable, start=0)',
      summary:
        'Adds up all the items of an iterable (list, tuple, generator…) and returns the total. An optional start value is added to the total and is also the result for an empty list.',
      returns: 'A NEW number (int, float, …). The original list is NOT changed.',
      tip: 'sum(lst) ≈ JS arr.reduce((a, b) => a + b, 0) — Python has it built in.',
      equivalent: null,
      args: [
        {
          name: 'iterable',
          type: 'iterable of numbers',
          optional: false,
          desc: 'The items to add. Usually numbers. Strings are refused (use str.join instead).',
          examples: [
            { code: 'sum([1, 2, 3])', output: '6' },
            { code: 'sum([])', output: '0', note: 'Empty → the start value (0)' },
            { code: 'sum([1.5, 2, 3])', output: '6.5', note: 'Mixing int and float gives a float' },
            { code: 'sum(x * x for x in range(4))', output: '14', note: 'Works with generators: 0 + 1 + 4 + 9' },
            { code: "sum([1, 'a'])", output: "TypeError: unsupported operand type(s) for +: 'int' and 'str'" },
          ],
        },
        {
          name: 'start',
          type: 'number (or other addable value)',
          optional: true,
          default: '0',
          desc: 'Value the total starts from. Can be passed positionally or as start= (Python 3.8+).',
          examples: [
            { code: 'sum([1, 2, 3], 10)', output: '16' },
            { code: 'sum([], start=5)', output: '5', note: 'Empty list → start' },
            { code: 'sum([[1], [2, 3]], [])', output: '[1, 2, 3]', note: 'Flattens lists (works, but slow for many lists)' },
            { code: "sum(['a', 'b'], '')", output: "TypeError: sum() can't sum strings [use ''.join(seq) instead]" },
          ],
        },
      ],
      examples: [
        { title: 'Total of a shopping cart', code: "prices = [4.99, 10.0, 2.5]\nprint(round(sum(prices), 2))", output: '17.49' },
        { title: 'Count items matching a condition', code: 'nums = [1, 5, 8, 2, 9]\nprint(sum(1 for n in nums if n > 4))', output: '3' },
        { title: 'Booleans count as 0/1', code: 'print(sum([True, False, True]))', output: '2' },
      ],
      gotchas: [
        'Floats are still floats: sum([0.1, 0.2]) → 0.30000000000000004. Since Python 3.12 sum() uses a more accurate algorithm, so sum([0.1] * 10) → 1.0, but use math.fsum() or decimal for money-critical code.',
        'Never name a variable `sum` — it hides the built-in function and sum(lst) then raises TypeError.',
        'For joining strings use "".join(lst), not sum().',
      ],
    },
    {
      id: 'min',
      name: 'min()',
      syntax: 'min(iterable)\nmin(iterable, *, key=None)\nmin(iterable, *, default, key=None)\nmin(arg1, arg2, *args, key=None)',
      summary:
        'Returns the smallest item. Pass a single iterable, or several separate values. A key function decides what to compare, and default is returned when the iterable is empty.',
      returns: 'One of the EXISTING items (not a copy). The list is NOT changed.',
      tip: 'min(lst) ≈ JS Math.min(...arr), but it also works on strings, tuples, and with key=.',
      equivalent: null,
      args: [
        {
          name: 'iterable / arg1, arg2, …',
          type: 'iterable, or 2+ positional values',
          optional: false,
          desc: 'Either ONE iterable, or two or more separate values. Items must be comparable to each other with <.',
          examples: [
            { code: 'min([5, 2, 8])', output: '2' },
            { code: 'min(5, 2, 8)', output: '2', note: 'Separate values work too' },
            { code: "min(['pear', 'apple', 'fig'])", output: "'apple'", note: 'Strings compare alphabetically' },
            { code: 'min([])', output: 'ValueError: min() iterable argument is empty', note: 'Python ≤ 3.12 message: "min() arg is an empty sequence"' },
            { code: "min([1, 'a'])", output: "TypeError: '<' not supported between instances of 'str' and 'int'" },
          ],
        },
        {
          name: 'key',
          type: 'function (one argument) | None',
          optional: true,
          default: 'None',
          desc: 'Keyword-only. Called on each item; the item with the smallest key result is returned (the item itself, not the key).',
          examples: [
            { code: "min(['pear', 'apple', 'fig'], key=len)", output: "'fig'", note: 'Shortest word' },
            { code: 'min([-7, 3, -1], key=abs)', output: '-1', note: 'Closest to zero' },
            { code: "people = [{'n': 'Al', 'age': 30}, {'n': 'Bo', 'age': 25}]\nmin(people, key=lambda p: p['age'])", output: "{'n': 'Bo', 'age': 25}" },
            { code: "min(['b', 'a', 'c'], key=None)", output: "'a'", note: 'None = compare items directly' },
          ],
        },
        {
          name: 'default',
          type: 'any',
          optional: true,
          desc: 'Keyword-only. Returned when the iterable is EMPTY instead of raising ValueError. Only allowed with the single-iterable form.',
          examples: [
            { code: 'min([], default=0)', output: '0' },
            { code: 'min([], default=None)', output: 'None', note: 'Prints nothing in the REPL' },
            { code: 'min([4, 2], default=0)', output: '2', note: 'Ignored when not empty' },
            { code: 'min(1, 2, default=0)', output: 'TypeError: Cannot specify a default for min() with multiple positional arguments' },
          ],
        },
      ],
      examples: [
        { title: 'Cheapest product', code: "items = [('pen', 1.5), ('book', 12), ('cup', 4)]\nprint(min(items, key=lambda t: t[1]))", output: "('pen', 1.5)" },
        { title: 'Tuples compare item by item', code: 'print(min([(2, "b"), (1, "z"), (1, "a")]))', output: "(1, 'a')" },
      ],
      gotchas: [
        'min("hello") works on the characters of a string → \'e\'. Passing ONE string is treated as an iterable.',
        'If several items tie, the FIRST one encountered is returned.',
        'Do not name a variable `min` — it hides the built-in.',
      ],
    },
    {
      id: 'max',
      name: 'max()',
      syntax: 'max(iterable)\nmax(iterable, *, key=None)\nmax(iterable, *, default, key=None)\nmax(arg1, arg2, *args, key=None)',
      summary:
        'Returns the largest item. Same rules as min(): one iterable or several values, an optional key function, and an optional default for empty iterables.',
      returns: 'One of the EXISTING items. The list is NOT changed.',
      tip: 'max(lst) ≈ JS Math.max(...arr). max([], default=0) avoids the error that JS hides as -Infinity.',
      equivalent: null,
      args: [
        {
          name: 'iterable / arg1, arg2, …',
          type: 'iterable, or 2+ positional values',
          optional: false,
          desc: 'Either ONE iterable, or two or more separate values. Items must be comparable to each other.',
          examples: [
            { code: 'max([5, 2, 8])', output: '8' },
            { code: 'max(5, 2, 8)', output: '8' },
            { code: 'max([3, 7.5, 7])', output: '7.5', note: 'int and float can be mixed' },
            { code: 'max([])', output: 'ValueError: max() iterable argument is empty', note: 'Python ≤ 3.12 message: "max() arg is an empty sequence"' },
            { code: "max([1, 'a'])", output: "TypeError: '>' not supported between instances of 'str' and 'int'" },
          ],
        },
        {
          name: 'key',
          type: 'function (one argument) | None',
          optional: true,
          default: 'None',
          desc: 'Keyword-only. Called on each item; the item with the largest key result is returned.',
          examples: [
            { code: "max(['pear', 'apple', 'fig'], key=len)", output: "'apple'", note: 'Longest word' },
            { code: 'max([-7, 3, -1], key=abs)', output: '-7', note: 'Furthest from zero' },
            { code: "scores = {'ann': 8, 'bob': 9}\nmax(scores, key=scores.get)", output: "'bob'", note: 'Dict key with the largest value' },
            { code: "max(['a', 'B'], key=str.lower)", output: "'B'", note: "Case-insensitive ('b' > 'a')" },
          ],
        },
        {
          name: 'default',
          type: 'any',
          optional: true,
          desc: 'Keyword-only. Returned when the iterable is empty instead of raising ValueError.',
          examples: [
            { code: 'max([], default=0)', output: '0' },
            { code: "max([], default='none')", output: "'none'" },
            { code: 'max([1, 9], default=0)', output: '9', note: 'Ignored when not empty' },
            { code: 'max(1, 2, default=0)', output: 'TypeError: Cannot specify a default for max() with multiple positional arguments' },
          ],
        },
      ],
      examples: [
        { title: 'Highest score per player', code: "games = [('ann', 12), ('bob', 30), ('cy', 18)]\nname, pts = max(games, key=lambda g: g[1])\nprint(name, pts)", output: 'bob 30' },
        { title: 'Index of the largest item', code: 'nums = [4, 9, 2]\nprint(nums.index(max(nums)))', output: '1' },
      ],
      gotchas: [
        'max([10, 9]) → 10 but max(["10", "9"]) → \'9\' — strings compare character by character, not numerically. Use key=int.',
        'If several items tie, the FIRST one encountered is returned.',
      ],
    },
    {
      id: 'len',
      name: 'len()',
      syntax: 'len(obj)',
      summary: 'Returns how many items are in the list (or any other container: str, tuple, dict, set…).',
      returns: 'A NEW int ≥ 0. The list is NOT changed.',
      tip: 'len(lst) ≈ JS arr.length — a function in Python, a property in JS.',
      equivalent: null,
      args: [
        {
          name: 'obj',
          type: 'sized container (list, str, tuple, dict, set, range…)',
          optional: false,
          desc: 'Any object that has a length. Generators and numbers have no length.',
          examples: [
            { code: 'len([1, 2, 3])', output: '3' },
            { code: 'len([])', output: '0' },
            { code: 'len([[1, 2], [3]])', output: '2', note: 'Nested lists count as ONE item each' },
            { code: 'len(5)', output: "TypeError: object of type 'int' has no len()" },
            { code: 'len(x for x in [1, 2])', output: "TypeError: object of type 'generator' has no len()" },
          ],
        },
      ],
      examples: [
        { title: 'Average using sum and len', code: 'nums = [3, 5, 10]\nprint(sum(nums) / len(nums))', output: '6.0' },
        { title: 'Last index', code: "lst = ['a', 'b', 'c']\nprint(len(lst) - 1)", output: '2' },
      ],
      gotchas: [
        'It is len(lst), NOT lst.len() or lst.length — those raise AttributeError.',
        'len() is O(1): the list stores its size, so calling it is cheap.',
      ],
    },
    {
      id: 'math-prod',
      name: 'math.prod()',
      syntax: 'import math\nmath.prod(iterable)\nmath.prod(iterable, *, start=1)',
      summary: 'Multiplies all items together (Python 3.8+). It is the multiplication version of sum().',
      returns: 'A NEW number. The list is NOT changed.',
      tip: 'math.prod(lst) ≈ JS arr.reduce((a, b) => a * b, 1).',
      equivalent: null,
      args: [
        {
          name: 'iterable',
          type: 'iterable of numbers',
          optional: false,
          desc: 'The values to multiply.',
          examples: [
            { code: 'math.prod([2, 3, 4])', output: '24' },
            { code: 'math.prod([])', output: '1', note: 'Empty → start (1)' },
            { code: 'math.prod([1.5, 2])', output: '3.0' },
            { code: 'math.prod([5, 0, 9])', output: '0' },
            { code: 'math.prod(range(1, 6))', output: '120', note: '5! (factorial)' },
          ],
        },
        {
          name: 'start',
          type: 'number',
          optional: true,
          default: '1',
          desc: 'Keyword-only starting value that everything is multiplied into.',
          examples: [
            { code: 'math.prod([2, 3], start=10)', output: '60' },
            { code: 'math.prod([], start=7)', output: '7' },
            { code: 'math.prod([2, 3], 10)', output: 'TypeError: prod() takes exactly 1 positional argument (2 given)', note: 'start MUST be a keyword' },
          ],
        },
      ],
      examples: [
        { title: 'Volume of a box', code: 'import math\ndims = [2, 3, 5]\nprint(math.prod(dims))', output: '30' },
      ],
      gotchas: [
        'You must import math first, otherwise NameError: name \'math\' is not defined.',
        'Python ints never overflow, so math.prod(range(1, 30)) gives an exact huge number (JS would lose precision).',
      ],
    },
    {
      id: 'math-fsum',
      name: 'math.fsum()',
      syntax: 'import math\nmath.fsum(iterable)',
      summary: 'Like sum() but tracks floating-point rounding errors, so the result is as accurate as possible.',
      returns: 'A NEW float (always float, even for ints). The list is NOT changed.',
      tip: 'No JS equivalent — JS reduce() sums suffer from float drift.',
      equivalent: null,
      args: [
        {
          name: 'iterable',
          type: 'iterable of numbers',
          optional: false,
          desc: 'The values to add.',
          examples: [
            { code: 'math.fsum([0.1, 0.2])', output: '0.30000000000000004', note: 'Exact sum of those two binary floats' },
            { code: 'math.fsum([1e100, 1.0, -1e100])', output: '1.0', note: 'sum() here gives 0.0 on older Pythons' },
            { code: 'math.fsum([1, 2, 3])', output: '6.0', note: 'Always returns a float' },
            { code: 'math.fsum([])', output: '0.0' },
          ],
        },
      ],
      examples: [
        { title: 'Many small floats', code: 'import math\nprint(math.fsum([0.1] * 10))', output: '1.0' },
      ],
      gotchas: ['fsum() has no start argument and always returns a float.'],
    },
    {
      id: 'mean',
      name: 'statistics.mean()',
      syntax: 'from statistics import mean\nmean(data)',
      summary: 'Returns the arithmetic average (sum ÷ count) of the data.',
      returns: 'A NEW number. Ints give an int if the result is whole, otherwise a float. The list is NOT changed.',
      tip: 'mean(lst) ≈ JS arr.reduce((a, b) => a + b, 0) / arr.length.',
      equivalent: null,
      args: [
        {
          name: 'data',
          type: 'iterable of numbers',
          optional: false,
          desc: 'At least one number. Empty data raises StatisticsError (a ValueError subclass).',
          examples: [
            { code: 'mean([1, 2, 3])', output: '2', note: 'Whole result from ints stays an int' },
            { code: 'mean([1, 2, 3, 4])', output: '2.5' },
            { code: 'mean([1.0, 2])', output: '1.5' },
            { code: 'mean([])', output: 'statistics.StatisticsError: mean requires at least one data point' },
          ],
        },
      ],
      examples: [
        { title: 'Average grade', code: 'from statistics import mean\ngrades = [90, 85, 77]\nprint(round(mean(grades), 1))', output: '84' },
        { title: 'Faster float-only version', code: 'from statistics import fmean\nprint(fmean([1, 2, 3]))', output: '2.0' },
      ],
      gotchas: [
        'Guard empty lists: mean(lst) if lst else 0.',
        'statistics.fmean() is faster and always returns a float.',
      ],
    },
    {
      id: 'median',
      name: 'statistics.median()',
      syntax: 'from statistics import median\nmedian(data)',
      summary: 'Returns the middle value after sorting. With an even count it averages the two middle values.',
      returns: 'A NEW number. The original list is NOT sorted or changed.',
      tip: 'No JS built-in: sort a copy with toSorted((a, b) => a - b) and pick the middle.',
      equivalent: null,
      args: [
        {
          name: 'data',
          type: 'iterable of numbers',
          optional: false,
          desc: 'Values in any order; median sorts a copy internally.',
          examples: [
            { code: 'median([3, 1, 2])', output: '2' },
            { code: 'median([1, 2, 3, 4])', output: '2.5', note: 'Even count → average of 2 and 3' },
            { code: 'median([7])', output: '7' },
            { code: 'median([])', output: 'statistics.StatisticsError: no median for empty data' },
          ],
        },
      ],
      examples: [
        { title: 'Median is robust to outliers', code: 'from statistics import mean, median\nsalaries = [30, 32, 35, 1000]\nprint(mean(salaries), median(salaries))', output: '274.25 33.5' },
        { title: 'Always return a real item', code: 'from statistics import median_low, median_high\nprint(median_low([1, 2, 3, 4]), median_high([1, 2, 3, 4]))', output: '2 3' },
      ],
      gotchas: ['The result might not be in the list (2.5 above). Use median_low / median_high if you need an actual item.'],
    },
    {
      id: 'mode',
      name: 'statistics.mode()',
      syntax: 'from statistics import mode, multimode\nmode(data)\nmultimode(data)',
      summary: 'mode() returns the most common value; multimode() returns a list of ALL values that tie for most common.',
      returns: 'mode → one existing item; multimode → a NEW list. The original is NOT changed.',
      tip: 'No JS built-in: count with a Map or reduce, then pick the highest count.',
      equivalent: null,
      args: [
        {
          name: 'data',
          type: 'iterable of hashable values',
          optional: false,
          desc: 'Works with numbers AND non-numbers like strings.',
          examples: [
            { code: 'mode([1, 1, 2, 3])', output: '1' },
            { code: "mode(['a', 'b', 'b'])", output: "'b'", note: 'Works with strings' },
            { code: 'mode([1, 2])', output: '1', note: 'Tie → the FIRST one seen' },
            { code: 'multimode([1, 1, 2, 2, 3])', output: '[1, 2]' },
            { code: 'mode([])', output: 'statistics.StatisticsError: no mode for empty data' },
          ],
        },
      ],
      examples: [
        { title: 'Most popular vote', code: "from statistics import mode\nvotes = ['red', 'blue', 'red', 'green']\nprint(mode(votes))", output: "'red'" },
        { title: 'Top-N with Counter', code: "from collections import Counter\nprint(Counter('abracadabra').most_common(2))", output: "[('a', 5), ('b', 2)]" },
      ],
      gotchas: [
        'multimode([]) returns [] instead of raising an error.',
        'Items must be hashable: mode([[1], [1]]) → TypeError: unhashable type: \'list\'.',
      ],
    },
  ],
};
