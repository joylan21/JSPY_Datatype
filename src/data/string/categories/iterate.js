// Iterating & looping over strings — JS Unicode code points vs UTF-16 code units, Python char loops & comprehensions

export default {
  js: [
    {
      id: 'for-of',
      name: 'for (const ch of str)',
      syntax: 'for (const ch of str) {\n  ...\n}',
      summary:
        'The modern, recommended loop for strings. Uses the string’s iterator (Symbol.iterator) to yield one full Unicode code point at a time — so emojis and astral characters like "😀" stay intact instead of splitting into broken halves! Supports break and continue.',
      returns: 'Nothing (it is a statement). Strings are IMMUTABLE — reassigning ch (if declared with let) never modifies str.',
      tip: 'for (const ch of str) === Python for ch in s. Both iterate full Unicode code points safely!',
      equivalent: { lang: 'python', id: 'for-in', label: 'for ch in s' },
      args: [
        {
          name: 'variable & str',
          type: 'const ch of string',
          optional: false,
          desc: 'Declare ch with const (or let if reassigned inside the body). Iterates each Unicode code point from start to finish; supports break, continue, and early return.',
          examples: [
            { code: "const out = [];\nfor (const ch of 'abc') out.push(ch.toUpperCase());\nout", output: "['A', 'B', 'C']" },
            { code: "const parts = [];\nfor (const ch of 'hi😀!') parts.push(ch);\nparts", output: "['h', 'i', '😀', '!']", note: 'Emoji stays whole (4 items, not 5!)' },
            { code: "let found = '';\nfor (const ch of 'a1b2') { if (ch >= '0' && ch <= '9') { found = ch; break; } }\nfound", output: "'1'", note: 'Supports break & continue' },
          ],
        },
      ],
      examples: [
        {
          title: 'Count true Unicode code points (unlike str.length)',
          code: "let count = 0;\nfor (const _ of '🚀🎉') count++;\n[count, '🚀🎉'.length]",
          output: '[2, 4]',
        },
        {
          title: 'Combine with [...str].entries() when you also need the index',
          code: "const res = [];\nfor (const [i, ch] of [...'a😀b'].entries()) res.push(`${i}:${ch}`);\nres",
          output: "['0:a', '1:😀', '2:b']",
        },
      ],
      gotchas: [
        'Use for...of, NOT for...in! `for (const i in str)` loops over string indexes ("0", "1", "2") and breaks emojis into surrogate halves.',
        'Note that grapheme clusters like family emojis ("👨‍👩‍👧") or flag emojis ("🇮🇳") are multiple code points joined together, so for...of still yields their component code points — use Intl.Segmenter for user-perceived characters.',
      ],
    },
    {
      id: 'for-index',
      name: 'for (let i = 0; i < str.length; i++)',
      syntax: 'for (let i = 0; i < str.length; i++) {\n  const ch = str[i];\n}',
      summary:
        'Classic C-style index loop over UTF-16 code units. Fast and gives direct numeric indexes (including reverse loops), BUT str[i] and str.length split emojis and rare characters into broken UTF-16 surrogate halves!',
      returns: 'Nothing (it is a statement). Strings are IMMUTABLE — assigning str[i] = "X" fails silently (or throws TypeError in strict mode).',
      tip: 'Use for...of or [...str].entries() whenever emojis/Unicode might appear. In Python, for i, ch in enumerate(s) never splits emojis.',
      equivalent: { lang: 'python', id: 'enumerate', label: 'for i, ch in enumerate(s)' },
      args: [
        {
          name: 'i & str.length',
          type: 'integer index (0 … str.length - 1)',
          optional: false,
          desc: 'Loop counter indexing UTF-16 code units. Safe for ASCII text, risky for astral Unicode characters (U+10000 and above) which take 2 code units.',
          examples: [
            { code: "const s = 'cat', out = [];\nfor (let i = 0; i < s.length; i++) out.push(`${i}=${s[i]}`);\nout", output: "['0=c', '1=a', '2=t']" },
            { code: "const s = '😀';\nconst units = [];\nfor (let i = 0; i < s.length; i++) units.push(s.charCodeAt(i).toString(16));\nunits", output: "['d83d', 'de00']", note: 'GOTCHA: splits emoji into 2 UTF-16 surrogates!' },
            { code: "const s = 'abc';\nlet rev = '';\nfor (let i = s.length - 1; i >= 0; i--) rev += s[i];\nrev", output: "'cba'", note: 'Reverse loop (ASCII safe)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Compare adjacent ASCII characters',
          code: "const s = 'aabbcc', pairs = [];\nfor (let i = 0; i < s.length; i += 2) pairs.push(s.slice(i, i + 2));\npairs",
          output: "['aa', 'bb', 'cc']",
        },
      ],
      gotchas: [
        'UTF-16 trap: "😀".length is 2! Looping with `i < str.length` yields "\\ud83d" and "\\ude00" (garbled  replacement characters), NOT "😀".',
        'Strings are immutable: `str[0] = "Z"` does nothing in sloppy mode and throws TypeError in strict mode / ES modules.',
      ],
    },
    {
      id: 'spread-foreach',
      name: '[...str].forEach()',
      syntax: '[...str].forEach((ch, index, arr) => { ... })',
      summary:
        'Spreads the string into a new array of full Unicode code points using [...str], then calls a callback for every character with (ch, index). Cleaner and safer for Unicode than str.split(""), though you cannot break early.',
      returns: 'undefined (forEach() always returns undefined; use .map() to build a new array). Strings are IMMUTABLE — original str is never changed.',
      tip: 'Use [...str].map(fn).join("") ≈ Python "".join(fn(ch) for ch in s). Unlike for...of, forEach() cannot break or continue!',
      equivalent: { lang: 'python', id: 'list-comprehension', label: '[fn(ch) for ch in s]' },
      args: [
        {
          name: 'callback(ch, index, array)',
          type: 'function',
          optional: false,
          desc: 'Function invoked once per Unicode character. Receives the character ch, its 0-based code-point index, and the temporary [...str] array.',
          examples: [
            { code: "const out = [];\n[...'hi😀'].forEach((ch, i) => out.push(`${i}:${ch}`));\nout", output: "['0:h', '1:i', '2:😀']", note: 'Emojis stay intact!' },
            { code: "const vowels = [];\n[...'hello'].forEach(ch => { if ('aeiou'.includes(ch)) vowels.push(ch); });\nvowels", output: "['e', 'o']" },
            { code: "[...'abc'].forEach(ch => ch.toUpperCase())", output: 'undefined', note: 'forEach ALWAYS returns undefined!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Transform every character cleanly with [...str].map().join("")',
          code: "[...'hi😀'].map((ch, i) => `${i}:${ch}`).join(' ')",
          output: "'0:h 1:i 2:😀'",
        },
      ],
      gotchas: [
        'You CANNOT use break or continue inside forEach() — `return` inside the callback only acts like `continue` (skips to the next character). Use `for (const ch of str)` if you need to stop early.',
        'Do NOT replace `[...str]` with `str.split("")` — `split("")` splits emojis into broken surrogate pairs (`"😀".split("")` has length 2)!',
      ],
    },
    {
      id: 'entries-index',
      name: '[...str].entries() / Object.entries([...str])',
      syntax: 'for (const [i, ch] of [...str].entries()) { ... }\nObject.entries([...str])',
      summary:
        'Pairs every Unicode character with its zero-based position. [...str].entries() returns a lazy array iterator of [number, string] pairs; Object.entries([...str]) returns an array of [stringKey, string] pairs.',
      returns: '[...str].entries() returns an Array Iterator yielding [index, char] tuples; Object.entries([...str]) returns a NEW array of ["index", char] pairs. Strings are IMMUTABLE.',
      tip: 'for (const [i, ch] of [...str].entries()) ≈ Python for i, ch in enumerate(s) — both keep Unicode characters intact!',
      equivalent: { lang: 'python', id: 'enumerate', label: 'enumerate(s)' },
      args: [
        {
          name: 'str (inside [...str])',
          type: 'string',
          optional: false,
          desc: 'Spread into [...str] first so surrogate-pair emojis count as 1 character. Note: [...str].entries() gives numeric indices (0, 1, 2), while Object.entries([...str]) gives string keys ("0", "1", "2").',
          examples: [
            { code: "[...[...'a😀b'].entries()]", output: "[[0, 'a'], [1, '😀'], [2, 'b']]", note: 'Numeric indexes with .entries()' },
            { code: "Object.entries([...'a😀b'])", output: "[['0', 'a'], ['1', '😀'], ['2', 'b']]", note: 'Object.entries gives STRING keys!' },
            { code: "const hits = [];\nfor (const [i, ch] of [...'abca'].entries()) if (ch === 'a') hits.push(i);\nhits", output: '[0, 3]' },
          ],
        },
      ],
      examples: [
        {
          title: 'Build an index-to-character Map safely',
          code: "new Map([...'ok🚀'].entries())",
          output: "Map(3) { 0 => 'o', 1 => 'k', 2 => '🚀' }",
        },
      ],
      gotchas: [
        'Strings do NOT have a `.entries()` method directly (`"abc".entries()` throws TypeError) — you MUST spread `[...str].entries()` first.',
        'Object.entries([...str]) gives STRING indexes ("0", "1") instead of numbers, so `i + 1` becomes `"01"`! Prefer `[...str].entries()`.',
      ],
    },
    {
      id: 'match-all',
      name: 'str.matchAll(regex)',
      syntax: 'for (const match of str.matchAll(regex)) { ... }\n[...str.matchAll(regex)]',
      summary:
        'Lazily iterates over EVERY regex match in a string (ES2020), yielding rich match arrays that include capture groups, named groups, and match.index — without mutating regex.lastIndex!',
      returns: 'A NEW RegExpStringIterator yielding RegExpMatchArray objects. Strings are IMMUTABLE — neither str nor regex is mutated.',
      tip: 'str.matchAll(/pat/g) ≈ Python re.finditer(r"pat", s). Don’t forget the /g flag in JS!',
      equivalent: null,
      args: [
        {
          name: 'regex',
          type: 'RegExp (MUST have /g flag)',
          optional: false,
          desc: 'A regular expression with the global (g) flag set. Calling matchAll() with a non-global RegExp immediately throws a TypeError (strings passed directly are auto-wrapped with /g).',
          examples: [
            { code: "const out = [];\nfor (const m of 'a=1 b=2'.matchAll(/(\\w+)=(\\d+)/g)) {\n  out.push([m[1], m[2], m.index]);\n}\nout", output: "[['a', '1', 0], ['b', '2', 4]]" },
            { code: "[...'cat bat'.matchAll(/(?<c>.)at/g)].map(m => m.groups.c)", output: "['c', 'b']", note: 'Named capture groups' },
            { code: "'abc'.matchAll(/a/)", output: 'TypeError: String.prototype.matchAll called with a non-global RegExp argument', note: 'Missing /g flag throws!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Stream hashtags lazily with for...of (stop early with break)',
          code: "const tags = [];\nfor (const m of 'Love #js and #python #dev'.matchAll(/#(\\w+)/g)) {\n  tags.push(m[1]);\n  if (tags.length === 2) break;\n}\ntags",
          output: "['js', 'python']",
        },
      ],
      gotchas: [
        'Forgetting the `g` flag throws `TypeError: String.prototype.matchAll called with a non-global RegExp argument`.',
        'matchAll() returns a ONE-USE iterator: once consumed in a loop or [...], iterating it a second time yields nothing.',
      ],
    },
  ],

  python: [
    {
      id: 'for-in',
      name: 'for ch in s:',
      syntax: 'for ch in s:\n    ...',
      summary:
        'Loops directly over every Unicode character (code point) in a string, one by one. Python has no separate char type — each ch is simply a str of length 1.',
      returns: 'Nothing (it is a statement). Strings are IMMUTABLE — reassigning ch inside the loop never changes s.',
      tip: 'for ch in s === JS for (const ch of str). Python handles emojis cleanly right out of the box!',
      equivalent: { lang: 'js', id: 'for-of', label: 'for (const ch of str)' },
      args: [
        {
          name: 'ch & s',
          type: 'variable in str',
          optional: false,
          desc: 'Loop variable bound to each 1-character string in s from left to right. Supports break, continue, and optional for...else (runs if loop finishes without break).',
          examples: [
            { code: "out = []\nfor ch in 'abc':\n    out.append(ch.upper())\nout", output: "['A', 'B', 'C']" },
            { code: "list(ch for ch in 'hi😀!')", output: "['h', 'i', '😀', '!']", note: 'Emojis stay intact as single characters' },
            { code: "for ch in 'a1b2':\n    if ch.isdigit():\n        print(ch)\n        break", output: '1', note: 'Supports break & continue' },
          ],
        },
      ],
      examples: [
        {
          title: 'Count vowels in a string',
          code: "sum(1 for ch in 'Education'.lower() if ch in 'aeiou')",
          output: '5',
        },
      ],
      gotchas: [
        'Reassigning `ch = "X"` inside the loop only rebinds the local variable `ch`, leaving `s` completely unchanged.',
        'Like JS `for...of`, Python iterates Unicode code points, so multi-code-point emoji sequences (like "👨‍👩‍👧") yield multiple code points.',
      ],
    },
    {
      id: 'enumerate',
      name: 'enumerate(s, start=0)',
      syntax: 'for i, ch in enumerate(s):\n    ...\nfor i, ch in enumerate(s, start=1):\n    ...',
      summary:
        'Python’s idiomatic replacement for `for i in range(len(s))`. Wraps a string to yield (index, character) pairs cleanly and handles Unicode characters without splitting emojis.',
      returns: 'An enumerate iterator yielding (int, str) tuples. Strings are IMMUTABLE — s is never modified.',
      tip: 'for i, ch in enumerate(s) ≈ JS for (const [i, ch] of [...str].entries()). Prefer enumerate(s) over range(len(s))!',
      equivalent: { lang: 'js', id: 'entries-index', label: '[...str].entries()' },
      args: [
        {
          name: 's (iterable)',
          type: 'str',
          optional: false,
          desc: 'The string (or any iterable) to iterate with counters.',
          examples: [
            { code: "[(i, ch) for i, ch in enumerate('a😀b')]", output: "[(0, 'a'), (1, '😀'), (2, 'b')]" },
            { code: "[i for i, ch in enumerate('banana') if ch == 'a']", output: '[1, 3, 5]', note: 'Find all indexes of a character' },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Starting integer value for the counter (does NOT skip characters — it only offsets the reported index, e.g. start=1 for 1-based numbering).',
          examples: [
            { code: "list(enumerate('abc', start=1))", output: "[(1, 'a'), (2, 'b'), (3, 'c')]", note: '1-based numbering, still starts at first char!' },
            { code: "list(enumerate(''))", output: '[]', note: 'Empty string yields nothing' },
            { code: "list(enumerate('abc', start=0.5))", output: "TypeError: 'float' object cannot be interpreted as an integer" },
          ],
        },
      ],
      examples: [
        {
          title: 'Alternating uppercase/lowercase by index',
          code: "''.join(ch.upper() if i % 2 == 0 else ch.lower() for i, ch in enumerate('hello'))",
          output: "'HeLlO'",
        },
      ],
      gotchas: [
        'Setting `start=1` only changes the counter `i`, NOT where iteration starts in `s`! To skip characters, slice first: `enumerate(s[1:], start=1)`.',
        'enumerate() returns a lazy one-shot iterator, so calling `list(e)` twice gives `[]` the second time.',
      ],
    },
    {
      id: 'reversed',
      name: 'reversed(s)',
      syntax: 'for ch in reversed(s):\n    ...\n"".join(reversed(s))',
      summary:
        'Iterates through a string from the last character to the first lazily in O(1) extra memory, without building an entire reversed copy first (unlike slicing s[::-1]).',
      returns: 'A reversed iterator yielding 1-char strings in reverse order. Strings are IMMUTABLE — s is never modified.',
      tip: 'Use `for ch in reversed(s)` when looping backwards; use `s[::-1]` when you directly want a reversed string. In JS, use `[...str].reverse()`.',
      equivalent: null,
      args: [
        {
          name: 's',
          type: 'str (sequence)',
          optional: false,
          desc: 'Any sequence supporting __reversed__ or __len__ + __getitem__ (all Python strings do). Passing a non-sequence like an int or generator raises TypeError.',
          examples: [
            { code: "list(reversed('hi😀'))", output: "['😀', 'i', 'h']", note: 'Keeps emojis intact!' },
            { code: "''.join(reversed('Python'))", output: "'nohtyP'" },
            { code: "list(reversed(''))", output: '[]' },
            { code: 'reversed(123)', output: "TypeError: 'int' object is not reversible" },
          ],
        },
      ],
      examples: [
        {
          title: 'Find last digit without creating a reversed copy',
          code: "next((ch for ch in reversed('item42abc') if ch.isdigit()), None)",
          output: "'2'",
        },
      ],
      gotchas: [
        'str(reversed("abc")) does NOT give "cba" — it gives "<reversed object at 0x...>"! Use `"".join(reversed(s))` or `s[::-1]`.',
      ],
    },
    {
      id: 'list-comprehension',
      name: '[fn(ch) for ch in s]',
      syntax: '[expr for ch in s]\n[expr for ch in s if condition]\n"".join(expr for ch in s)',
      summary:
        'Concise Python expression that loops over every character in s to build a new list (or pass a generator expression to "".join(...) to build a new string). Replaces verbose loops and map()/filter() chains.',
      returns: 'A NEW list (with [...]) or a NEW str (with "".join(...)). Strings are IMMUTABLE — s is never modified.',
      tip: '[fn(ch) for ch in s] ≈ JS [...str].map(ch => fn(ch)). Wrap with "".join(...) to turn characters back into a string.',
      equivalent: { lang: 'js', id: 'spread-foreach', label: '[...str].forEach() / .map()' },
      args: [
        {
          name: 'expr & condition',
          type: 'expression [if predicate]',
          optional: false,
          desc: 'Transform expression evaluated for each character ch (and optional `if condition` filter). Put `if/else` BEFORE `for` to transform conditionally, and `if` AFTER `for` to filter characters out.',
          examples: [
            { code: "[ord(ch) for ch in 'ABC']", output: '[65, 66, 67]', note: 'Character codes' },
            { code: "[ch for ch in 'a1b2c3' if ch.isdigit()]", output: "['1', '2', '3']", note: 'Filter with trailing if' },
            { code: "''.join('*' if ch.isdigit() else ch for ch in 'pin: 42')", output: "'pin: **'", note: 'Ternary if/else before for' },
          ],
        },
      ],
      examples: [
        {
          title: 'Strip all punctuation while keeping letters & spaces',
          code: "s = 'Hello, world! 2026.'\n''.join(ch for ch in s if ch.isalpha() or ch.isspace())",
          output: "'Hello world '",
        },
      ],
      gotchas: [
        'Forgetting `"".join(...)` leaves you with a list of single-character strings `["a", "b"]` instead of `"ab"`.',
        'Calling `str([ch for ch in "abc"])` gives `"[\'a\', \'b\', \'c\']"` — always use `"".join(...)`!',
      ],
    },
    {
      id: 'zip',
      name: 'zip(s1, s2)',
      syntax: 'for c1, c2 in zip(s1, s2):\n    ...\nzip(s1, s2, strict=True)',
      summary:
        'Pairs characters from two or more strings side by side into tuples — super handy for comparing two strings character-by-character or computing Hamming distance. Stops at the shortest string unless strict=True (Python 3.10+).',
      returns: 'A zip iterator yielding tuples (c1, c2, ...). Strings are IMMUTABLE — input strings are never modified.',
      tip: 'No built-in zip() in JS (in JS, loop over indexes of [...s1] and read [...s2][i]).',
      equivalent: null,
      args: [
        {
          name: '*iterables (s1, s2, ...)',
          type: 'str (or any iterable)',
          optional: true,
          desc: 'Two or more strings (or iterables) to step through in lockstep. By default stops silently when the shortest string runs out.',
          examples: [
            { code: "list(zip('abc', '123'))", output: "[('a', '1'), ('b', '2'), ('c', '3')]" },
            { code: "list(zip('abcd', '12'))", output: "[('a', '1'), ('b', '2')]", note: 'Stops at shortest by default!' },
            { code: "sum(a != b for a, b in zip('karolin', 'kathrin'))", output: '3', note: 'Hamming distance in 1 line' },
          ],
        },
        {
          name: 'strict',
          type: 'bool (keyword-only, 3.10+)',
          optional: true,
          default: 'False',
          desc: 'If True, raises ValueError if the strings have different lengths instead of silently truncating.',
          examples: [
            { code: "list(zip('abcd', '12', strict=True))", output: 'ValueError: zip() argument 2 is shorter than argument 1' },
            { code: "list(zip('ab', '12', strict=True))", output: "[('a', '1'), ('b', '2')]" },
          ],
        },
      ],
      examples: [
        {
          title: 'Interleave two strings character by character',
          code: "''.join(a + b for a, b in zip('ACE', 'BDF'))",
          output: "'ABCDEF'",
        },
      ],
      gotchas: [
        'zip("abc", "12345") silently drops "4" and "5"! Use `strict=True` (Python 3.10+) or `itertools.zip_longest(s1, s2, fillvalue="")` when lengths might differ.',
      ],
    },
  ],
};
