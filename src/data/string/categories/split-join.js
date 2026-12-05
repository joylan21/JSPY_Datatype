// JavaScript String vs Python str — splitting, partitioning & joining strings

export default {
  js: [
    {
      id: 'split',
      name: 'split()',
      syntax: 'str.split()\nstr.split(separator)\nstr.split(separator, limit)',
      summary:
        'Divides a string into an array of substrings around a separator (string or RegExp). Watch out: calling split() with NO arguments does NOT split on whitespace — it wraps the whole string in a 1-item array!',
      returns: 'A new Array of strings. Does NOT mutate the original string (strings are immutable).',
      tip: 'Three huge differences from Python s.split(): (1) str.split() with no arg returns [str], NOT whitespace-split; (2) str.split("") breaks emojis; (3) limit DROPS the rest instead of keeping it!',
      equivalent: { lang: 'python', id: 'split', label: 's.split()' },
      args: [
        {
          name: 'separator',
          type: 'string | RegExp',
          optional: true,
          desc: 'Delimiter to split on. If omitted, returns [str]. Passing "" splits into UTF-16 code units (breaking emojis!). A RegExp with capturing groups keeps the matched separators in the array.',
          examples: [
            { code: "'a,b,c'.split(',')", output: "['a', 'b', 'c']" },
            { code: "'hello world'.split()", output: "['hello world']", note: 'No arg → 1-element array (NOT whitespace split!)' },
            { code: "'hello   world'.split(/\\s+/)", output: "['hello', 'world']", note: 'Use trim().split(/\\s+/) to match Python s.split()' },
            { code: "'👋🌍'.split('')", output: "['\\ud83d', '\\udc4b', '\\ud83c', '\\udf0d']", note: 'Broken UTF-16 surrogate halves! Use [...str] instead' },
            { code: "'a-b-c'.split(/(-)/)", output: "['a', '-', 'b', '-', 'c']", note: 'Capturing group includes separators' },
          ],
        },
        {
          name: 'limit',
          type: 'integer ≥ 0',
          optional: true,
          desc: 'Maximum number of elements in the returned array. Any leftover text past limit is DISCARDED (unlike Python maxsplit, which keeps the remainder in the last element).',
          examples: [
            { code: "'a-b-c-d'.split('-', 2)", output: "['a', 'b']", note: 'Drops "-c-d"!' },
            { code: "'a-b-c'.split('-', 0)", output: '[]', note: 'limit 0 returns empty array' },
            { code: "''.split('')", output: '[]', note: 'Empty string + "" → []' },
            { code: "''.split(',')", output: "['']", note: 'Empty string + non-empty sep → [""]!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Python-style whitespace split in JS',
          code: "const s = '  hello   world\\n  ';\ns.trim() === '' ? [] : s.trim().split(/\\s+/)",
          output: "['hello', 'world']",
        },
      ],
      gotchas: [
        "str.split() with no arguments returns [str], NOT words! Use str.trim().split(/\\s+/) for Python's s.split() behavior (and check for empty string first, since ''.trim().split(/\\s+/) gives ['']).",
        "str.split('') breaks 4-byte emojis into unpaired UTF-16 surrogate halves — always use [...str] or Array.from(str) to split into characters.",
        "str.split('-', 2) DISCARDS everything after the 2nd item, whereas Python 'a-b-c'.split('-', 2) keeps 'c' and maxsplit=1 gives ['a', 'b-c'].",
      ],
    },
    {
      id: 'spread-array-from',
      name: '[...str] / Array.from()',
      syntax: '[...str]\nArray.from(str)\nArray.from(str, mapFn)',
      summary:
        'Splits a string into an array of Unicode code points using the string iterator — safely preserving emojis and astral characters instead of slicing them into broken UTF-16 halves like str.split("") does.',
      returns: 'A new Array of single code-point strings. Does NOT mutate the original string (strings are immutable).',
      tip: '[...str] and Array.from(str) ≈ Python list(s) — both iterate by Unicode code point, safely handling emojis like "👋".',
      equivalent: { lang: 'python', id: 'list-str', label: 'list(s)' },
      args: [
        {
          name: 'str',
          type: 'string',
          optional: false,
          desc: 'Any string (iterated by Unicode code point via Symbol.iterator). Empty string "" yields [].',
          examples: [
            { code: "[...'hello']", output: "['h', 'e', 'l', 'l', 'o']" },
            { code: "[...'👋🌍']", output: "['👋', '🌍']", note: 'Keeps emojis intact (length 2, not 4!)' },
            { code: "Array.from('abc')", output: "['a', 'b', 'c']" },
            { code: "[...'']", output: '[]' },
          ],
        },
        {
          name: 'mapFn',
          type: '(char, index) => any',
          optional: true,
          desc: 'Optional mapping function on Array.from(str, mapFn) to transform each character in one pass without creating an intermediate array.',
          examples: [
            { code: "Array.from('123', Number)", output: '[1, 2, 3]' },
            { code: "Array.from('abc', c => c.toUpperCase())", output: "['A', 'B', 'C']" },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe emoji reversal',
          code: "[...'Hi 👋'].reverse().join('')",
          output: "'👋 iH'",
        },
        {
          title: 'True code-point count vs .length',
          code: "const s = '🚀✨';\n[s.length, [...s].length]",
          output: '[4, 2]',
        },
      ],
      gotchas: [
        "Even [...str] splits multi-codepoint grapheme clusters (like family emojis '👨‍👩‍👧' joined by ZWJ, or accented letters like 'e\\u0301'). Use Intl.Segmenter for true user-perceived characters.",
      ],
    },
    {
      id: 'array-join',
      name: 'arr.join()',
      syntax: 'arr.join()\narr.join(separator)',
      summary:
        'Lives on Array (NOT String!) and joins all array elements into one string separated by separator. Unlike Python, JS automatically converts numbers and turns null/undefined into empty strings.',
      returns: 'A new string combining all elements. Does NOT mutate the array or any strings inside it.',
      tip: "Method order is flipped between languages! JS: ['a', 'b'].join(', ') (on Array). Python: ', '.join(['a', 'b']) (on String).",
      equivalent: { lang: 'python', id: 'join', label: 'sep.join()' },
      args: [
        {
          name: 'separator',
          type: 'string',
          optional: true,
          default: "','",
          desc: 'String inserted between adjacent items. CRITICAL TRAP: omitting it defaults to a comma ",", NOT ""!',
          examples: [
            { code: "['a', 'b', 'c'].join('-')", output: "'a-b-c'" },
            { code: "['a', 'b', 'c'].join('')", output: "'abc'", note: "Must pass '' explicitly to join with no separator" },
            { code: "['a', 'b', 'c'].join()", output: "'a,b,c'", note: 'Default separator is ","!' },
            { code: "[1, null, undefined, true].join('-')", output: "'1---true'", note: 'null & undefined become "", numbers convert automatically' },
          ],
        },
      ],
      examples: [
        {
          title: 'Build a URL path or CSV line',
          code: "['users', 42, 'posts'].join('/')",
          output: "'users/42/posts'",
        },
        {
          title: 'Empty array produces empty string',
          code: "[].join(', ')",
          output: "''",
        },
      ],
      gotchas: [
        "Forgetting '' in arr.join() inserts commas: ['h', 'i'].join() → 'h,i', NOT 'hi'!",
        "null and undefined elements silently become '' instead of 'null'/'undefined' or raising an error like Python.",
      ],
    },
    {
      id: 'concat-plus',
      name: 'concat() / +',
      syntax: 'str.concat(str1, str2, ...)\nstr1 + str2',
      summary:
        'Combines strings directly without needing an array. Modern JS code almost always uses template literals (`${a}-${b}`) or + instead of str.concat().',
      returns: 'A new combined string. Does NOT mutate the original strings (strings are immutable).',
      tip: 'Use arr.join(sep) when combining a list of pieces, and + or template literals `${a}${b}` when combining 2-3 known variables.',
      equivalent: null,
      args: [
        {
          name: '...strings',
          type: 'string (any value is coerced)',
          optional: true,
          desc: 'Arguments to str.concat(), each converted via String() and appended.',
          examples: [
            { code: "'Py'.concat('thon', ' ', 3)", output: "'Python 3'" },
            { code: "'a'.concat('b', 'c')", output: "'abc'" },
          ],
        },
        {
          name: '+ operator',
          type: 'expression',
          optional: false,
          desc: 'Concatenates strings (and coerces non-string operands if either side is a string).',
          examples: [
            { code: "'Hello' + ' ' + 'JS'", output: "'Hello JS'" },
            { code: "'5' + 1", output: "'51'", note: 'Coerces 1 to "1"!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Template literal vs +',
          code: "const first = 'Ada', last = 'Lovelace';\n`${first} ${last}`",
          output: "'Ada Lovelace'",
        },
      ],
      gotchas: [
        "String + number triggers string concatenation ('5' + 1 → '51'), whereas Python raises TypeError.",
        'str.concat() is slower and less readable than template literals or arr.join().',
      ],
    },
  ],

  python: [
    {
      id: 'split',
      name: 's.split()',
      syntax: 's.split()\ns.split(sep=None, maxsplit=-1)',
      summary:
        'Splits a string into a list of substrings. With no arguments (sep=None), it splits on ANY run of whitespace and strips leading/trailing whitespace — completely different from passing sep=" "!',
      returns: 'A new list of str. Does NOT mutate the original string (strings are immutable).',
      tip: "Python s.split() (no args) handles multiple spaces & newlines automatically; in JS you have to write s.trim().split(/\\s+/). And Python maxsplit KEEPS the remainder, while JS limit DROPS it!",
      equivalent: { lang: 'js', id: 'split', label: 'str.split()' },
      args: [
        {
          name: 'sep',
          type: 'str | None',
          optional: true,
          default: 'None',
          desc: 'Separator substring. None (default) splits on any whitespace run and strips ends. Passing "" raises ValueError! Passing explicit " " keeps empty strings between consecutive spaces.',
          examples: [
            { code: "'  hello   world\\n '.split()", output: "['hello', 'world']", note: 'sep=None collapses whitespace & strips ends' },
            { code: "' a  b '.split(' ')", output: "['', 'a', '', 'b', '']", note: 'Explicit " " does NOT collapse or strip!' },
            { code: "''.split()", output: '[]', note: 'Empty string with sep=None → []' },
            { code: "''.split(',')", output: "['']", note: 'Empty string with explicit sep → [""]' },
            { code: "'abc'.split('')", output: 'ValueError: empty separator', note: 'Use list("abc") for characters!' },
          ],
        },
        {
          name: 'maxsplit',
          type: 'int',
          optional: true,
          default: '-1 (no limit)',
          desc: 'Maximum number of splits to perform from the left, producing at most maxsplit + 1 elements. The unsplit remainder stays intact in the last element.',
          examples: [
            { code: "'a-b-c-d'.split('-', 1)", output: "['a', 'b-c-d']", note: '1 split → 2 items, keeps remainder!' },
            { code: "'a-b-c'.split('-', 0)", output: "['a-b-c']" },
          ],
        },
      ],
      examples: [
        {
          title: 'Split key=value when value itself contains =',
          code: "'token=abc=def=='.split('=', 1)",
          output: "['token', 'abc=def==']",
        },
      ],
      gotchas: [
        "s.split('') raises ValueError: empty separator — use list(s) to split into characters.",
        "Huge difference between s.split() and s.split(' '): '  a  b  '.split() gives ['a', 'b'], while '  a  b  '.split(' ') gives ['', '', 'a', '', 'b', '', '']!",
        "maxsplit=1 returns 2 items (with the rest intact), whereas JS 'a-b-c'.split('-', 1) returns 1 item ['a'] and drops the rest.",
      ],
    },
    {
      id: 'rsplit',
      name: 's.rsplit()',
      syntax: 's.rsplit()\ns.rsplit(sep=None, maxsplit=-1)',
      summary:
        'Works just like s.split(), except when maxsplit is specified it splits starting from the RIGHT end instead of the left. Perfect for grabbing a file extension or last path segment.',
      returns: 'A new list of str (still ordered left-to-right!). Does NOT mutate the original string (strings are immutable).',
      tip: "JS has no rsplit() — in JS, splitting from the right with a limit requires str.split(sep).slice(-n) or lastIndexOf().",
      equivalent: null,
      args: [
        {
          name: 'sep',
          type: 'str | None',
          optional: true,
          default: 'None',
          desc: 'Delimiter string, or None to split on whitespace runs from the right. Empty string "" raises ValueError.',
          examples: [
            { code: "'a/b/c.py'.rsplit('/', 1)", output: "['a/b', 'c.py']", note: 'Splits only on the rightmost "/"' },
            { code: "'archive.tar.gz'.rsplit('.', 1)", output: "['archive.tar', 'gz']" },
          ],
        },
        {
          name: 'maxsplit',
          type: 'int',
          optional: true,
          default: '-1 (no limit)',
          desc: 'Maximum splits from the right. If negative or omitted, rsplit() produces the exact same list as split().',
          examples: [
            { code: "'1-2-3-4'.rsplit('-', 2)", output: "['1-2', '3', '4']" },
            { code: "'  a  b  c '.rsplit(None, 1)", output: "['  a  b', 'c']", note: 'Left side keeps its whitespace when maxsplit stops early' },
          ],
        },
      ],
      examples: [
        {
          title: 'Separate directory and filename cleanly',
          code: "folder, filename = 'src/data/string.py'.rsplit('/', 1)\n(folder, filename)",
          output: "('src/data', 'string.py')",
        },
      ],
      gotchas: [
        'Result items are still in normal left-to-right order (NOT reversed)!',
        "Without maxsplit, s.rsplit() and s.split() behave identically — rsplit() only matters when you limit the number of splits.",
      ],
    },
    {
      id: 'splitlines',
      name: 's.splitlines()',
      syntax: 's.splitlines()\ns.splitlines(keepends=False)',
      summary:
        'Splits a multi-line string at any universal line break (\\n, \\r\\n, \\r, etc.) — and unlike s.split("\\n"), it cleanly handles trailing newlines without adding a bogus empty string at the end.',
      returns: 'A new list of line strings. Does NOT mutate the original string (strings are immutable).',
      tip: 'In Python, prefer s.splitlines() over s.split("\\n") for reading files/text because it handles Windows \\r\\n AND avoids a trailing "" on final newlines.',
      equivalent: null,
      args: [
        {
          name: 'keepends',
          type: 'bool',
          optional: true,
          default: 'False',
          desc: 'If True, line-break characters are preserved at the end of each line string; if False (default), they are stripped.',
          examples: [
            { code: "'line1\\nline2\\r\\nline3\\n'.splitlines()", output: "['line1', 'line2', 'line3']", note: 'Trailing \\n does NOT add ""!' },
            { code: "'line1\\nline2\\n'.splitlines(True)", output: "['line1\\n', 'line2\\n']" },
            { code: "''.splitlines()", output: '[]', note: 'Empty string → [] (whereas "".split("\\n") gives [""])' },
            { code: "'\\n'.splitlines()", output: "['']", note: 'Single blank line → [""]' },
          ],
        },
      ],
      examples: [
        {
          title: 'Compare split("\\n") vs splitlines()',
          code: "text = 'a\\nb\\n'\n(text.split('\\n'), text.splitlines())",
          output: "(['a', 'b', ''], ['a', 'b'])",
        },
      ],
      gotchas: [
        "splitlines() splits on ALL Unicode line boundaries (including \\v, \\f, \\x1c-\\x1e, \\x85, \\u2028, \\u2029) — if your data fields contain vertical tabs or \\r inside quotes and you ONLY want \\n, use split('\\n').",
      ],
    },
    {
      id: 'partition',
      name: 's.partition() & s.rpartition()',
      syntax: 's.partition(sep)\ns.rpartition(sep)',
      summary:
        'Splits a string at the FIRST (partition) or LAST (rpartition) occurrence of sep and ALWAYS returns a 3-tuple: (before, sep, after). Safe to unpack into 3 variables even if sep is missing!',
      returns: 'A 3-tuple (head, sep, tail) of str. Does NOT mutate the original string (strings are immutable).',
      tip: 'Great Python idiom with no direct JS equivalent: key, sep, val = line.partition("=") never raises ValueError or IndexError, even if "=" is absent.',
      equivalent: null,
      args: [
        {
          name: 'sep',
          type: 'str',
          optional: false,
          desc: 'Non-empty separator string. Empty string "" raises ValueError. If sep is missing: partition returns (s, "", ""), while rpartition returns ("", "", s).',
          examples: [
            { code: "'key=a=b'.partition('=')", output: "('key', '=', 'a=b')", note: 'Splits on first "="' },
            { code: "'key=a=b'.rpartition('=')", output: "('key=a', '=', 'b')", note: 'Splits on last "="' },
            { code: "'hello'.partition('=')", output: "('hello', '', '')", note: 'Missing in partition → string stays on left' },
            { code: "'hello'.rpartition('=')", output: "('', '', 'hello')", note: 'Missing in rpartition → string stays on right!' },
            { code: "'hello'.partition('')", output: 'ValueError: empty separator' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe path extension split',
          code: "name, dot, ext = 'photo.png'.rpartition('.')\n(name, ext)",
          output: "('photo', 'png')",
        },
      ],
      gotchas: [
        "Notice where the string goes when sep is NOT found: partition puts it FIRST ('hello', '', ''), whereas rpartition puts it LAST ('', '', 'hello')!",
        'Passing "" raises ValueError: empty separator.',
      ],
    },
    {
      id: 'join',
      name: 'sep.join()',
      syntax: 'sep.join(iterable)',
      summary:
        'Joins an iterable of strings using sep as the glue between each item. Lives on the separator string (not on list!) and requires EVERY element in the iterable to already be a str.',
      returns: 'A new combined str. Does NOT mutate the iterable or strings (strings are immutable).',
      tip: "Flipped from JS! Python writes ', '.join(items) instead of items.join(', ') — and Python raises TypeError on ints, whereas JS [1, 2].join(', ') auto-converts them.",
      equivalent: { lang: 'js', id: 'array-join', label: 'arr.join()' },
      args: [
        {
          name: 'iterable',
          type: 'iterable of str',
          optional: false,
          desc: 'Any iterable (list, tuple, generator, set, or even another str!) whose elements are ALL str. Non-str items raise TypeError.',
          examples: [
            { code: "', '.join(['a', 'b', 'c'])", output: "'a, b, c'" },
            { code: "''.join(['a', 'b', 'c'])", output: "'abc'", note: "Empty string '' joins tightly" },
            { code: "'-'.join('abc')", output: "'a-b-c'", note: 'A str is itself an iterable of characters!' },
            { code: "', '.join([1, 2, 3])", output: 'TypeError: sequence item 0: expected str instance, int found', note: 'Must convert items with map(str, ...)' },
            { code: "', '.join([])", output: "''", note: 'Empty iterable → ""' },
          ],
        },
      ],
      examples: [
        {
          title: 'Join numbers safely with map(str, ...)',
          code: "nums = [10, 20, 30]\n' -> '.join(map(str, nums))",
          output: "'10 -> 20 -> 30'",
        },
        {
          title: 'Generator expression inside join()',
          code: "words = ['  hi ', ' THERE ']\n' '.join(w.strip().lower() for w in words)",
          output: "'hi there'",
        },
      ],
      gotchas: [
        "Calling ['a', 'b'].join(',') raises AttributeError: 'list' object has no attribute 'join' — the separator string always comes first.",
        'Every item MUST be a str (even None or int raises TypeError). Wrap with map(str, items) or a generator expression.',
        "Passing a single string by mistake ('-'.join('hello') → 'h-e-l-l-o') joins its individual characters because str is iterable!",
      ],
    },
    {
      id: 'list-str',
      name: 'list(s)',
      syntax: 'list(s)',
      summary:
        'Converts a string into a list of single-character strings. Because Python 3 strings are sequences of Unicode code points, emojis and international characters stay intact.',
      returns: 'A new list of 1-character str objects. Does NOT mutate the original string (strings are immutable).',
      tip: 'list(s) === JS [...str] / Array.from(str) — both cleanly split by Unicode code point without breaking emojis.',
      equivalent: { lang: 'js', id: 'spread-array-from', label: '[...str] / Array.from()' },
      args: [
        {
          name: 's',
          type: 'str',
          optional: false,
          desc: 'Any string (or iterable). Each Unicode code point becomes one item in the returned list.',
          examples: [
            { code: "list('hello')", output: "['h', 'e', 'l', 'l', 'o']" },
            { code: "list('👋🌍')", output: "['👋', '🌍']", note: 'Emojis stay intact (length 2)' },
            { code: "list('')", output: '[]' },
          ],
        },
      ],
      examples: [
        {
          title: 'Mutate characters via a list, then join back',
          code: "chars = list('hello')\nchars[0] = 'j'\n''.join(chars)",
          output: "'jello'",
        },
      ],
      gotchas: [
        "Don't confuse list(s) with [s]: list('abc') is ['a', 'b', 'c'], whereas ['abc'] is a 1-element list ['abc'].",
        "Like JS [...str], multi-codepoint grapheme clusters (such as 'e\\u0301' or ZWJ family emojis) still split into individual code points.",
      ],
    },
  ],
};
