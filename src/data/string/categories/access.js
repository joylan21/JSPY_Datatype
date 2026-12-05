// JavaScript String vs Python str — indexing, length, slicing & character codes

export default {
  js: [
    {
      id: 'bracket-index',
      name: 'str[i]',
      syntax: 'str[index]',
      summary:
        'Reads the UTF-16 code unit at a zero-based index using square brackets. Out-of-range or negative indexes quietly return undefined instead of throwing an error.',
      returns: 'A 1-code-unit string at index, or undefined if out of range. Strings are IMMUTABLE — assigning to str[i] never changes the string.',
      tip: 'str[0] === Python s[0], but JS does NOT support negative indexes like str[-1] (use str.at(-1)) and out-of-range gives undefined instead of IndexError.',
      equivalent: { lang: 'python', id: 'bracket-index', label: 's[i]' },
      args: [
        {
          name: 'index',
          type: 'integer ≥ 0',
          optional: false,
          desc: 'Zero-based UTF-16 code unit position (0 is the first code unit). Negative numbers look up a string property like "-1" and return undefined.',
          examples: [
            { code: "'hello'[0]", output: "'h'" },
            { code: "'hello'[4]", output: "'o'" },
            { code: "'hello'[99]", output: 'undefined', note: 'Out of range → undefined (no error)' },
            { code: "'hello'[-1]", output: 'undefined', note: 'Negative indexing does NOT work!' },
            { code: "'😀'[0]", output: "'\\ud83d'", note: 'Splits surrogate pair — lone half of 😀!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe iteration over full Unicode characters with for...of',
          code: "[...'A😀B']",
          output: "['A', '😀', 'B']",
        },
        {
          title: 'Last character via length - 1 (or use .at(-1))',
          code: "const s = 'code';\ns[s.length - 1]",
          output: "'e'",
        },
      ],
      gotchas: [
        'str[-1] returns undefined in JS, NOT the last character! Use str.at(-1) or str[str.length - 1].',
        'str[i] indexes 16-bit UTF-16 code units, so indexing into an emoji like "😀"[0] splits it into a broken lone surrogate ("\\ud83d"). Use [...str] or for...of for full characters.',
        'Assigning str[0] = "X" silently fails in sloppy mode and throws a TypeError in strict mode — strings are immutable.',
      ],
    },
    {
      id: 'at',
      name: 'at()',
      syntax: 'str.at(index)',
      summary:
        'Returns the UTF-16 code unit at the given index, supporting both positive indexes from the start and negative indexes counting back from the end (ES2022+).',
      returns: 'A 1-code-unit string at that position, or undefined if out of bounds. Strings are IMMUTABLE.',
      tip: 'str.at(-1) ≈ Python s[-1] — the cleanest way in modern JS to grab the last character of a string.',
      equivalent: { lang: 'python', id: 'negative-index', label: 's[-i]' },
      args: [
        {
          name: 'index',
          type: 'integer',
          optional: true,
          default: '0',
          desc: 'Zero-based index if ≥ 0, or counted from the end if < 0 (-1 is last code unit). Decimals truncate toward zero; out-of-range returns undefined.',
          examples: [
            { code: "'Python'.at(0)", output: "'P'" },
            { code: "'Python'.at(-1)", output: "'n'", note: 'Last character' },
            { code: "'Python'.at(-2)", output: "'o'", note: 'Second from end' },
            { code: "'hi'.at(10)", output: 'undefined', note: 'Out of range → undefined' },
            { code: "''.at(-1)", output: 'undefined', note: 'Empty string safely returns undefined' },
          ],
        },
      ],
      examples: [
        {
          title: 'Checking trailing punctuation without temp variables',
          code: "'Wait!'.at(-1) === '!'",
          output: 'true',
        },
        {
          title: 'Chained after trim()',
          code: "'  hello?  '.trim().at(-1)",
          output: "'?'",
        },
      ],
      gotchas: [
        'Like str[i], str.at() still counts UTF-16 code units, so "😀".at(-1) returns the low surrogate ("\\ude00"), NOT "😀"!',
        'Calling str.at() with no argument converts undefined to 0 and returns the first character str[0], not undefined.',
      ],
    },
    {
      id: 'char-at',
      name: 'charAt()',
      syntax: 'str.charAt(index)',
      summary:
        'Legacy method that returns the UTF-16 code unit at index, returning an empty string "" instead of undefined when the index is out of range or negative.',
      returns: 'A 1-code-unit string, or "" if index is out of range (< 0 or ≥ length). Strings are IMMUTABLE.',
      tip: 'Unlike Python s[i] (IndexError) or JS str[i] (undefined), charAt() silently returns "" for bad indexes.',
      equivalent: null,
      args: [
        {
          name: 'index',
          type: 'integer',
          optional: true,
          default: '0',
          desc: 'Zero-based index. Negative numbers, ≥ length, or non-numeric values like NaN (converted to 0) do not throw: out-of-range returns "" and NaN/undefined reads index 0.',
          examples: [
            { code: "'abc'.charAt(1)", output: "'b'" },
            { code: "'abc'.charAt(99)", output: "''", note: 'Out of range returns empty string ""' },
            { code: "'abc'.charAt(-1)", output: "''", note: 'Negative index returns "" (does NOT count from end)' },
            { code: "'abc'.charAt()", output: "'a'", note: 'Missing arg defaults to 0' },
          ],
        },
      ],
      examples: [
        {
          title: 'Why "".charAt(0).toUpperCase() is safe on empty strings',
          code: "''.charAt(0).toUpperCase() + ''.slice(1)",
          output: "''",
        },
      ],
      gotchas: [
        'Because charAt(-1) returns "" instead of counting from the end or throwing, negative-index bugs can hide silently.',
        'Prefer str[i] or str.at(i) in modern code unless you specifically want "" instead of undefined for empty/out-of-range strings.',
      ],
    },
    {
      id: 'length',
      name: 'length',
      syntax: 'str.length',
      summary:
        'A read-only property giving the number of 16-bit UTF-16 code units in the string. For ASCII text it matches character count, but emojis and rare symbols count as 2 (or more)!',
      returns: 'A non-negative integer (number of UTF-16 code units). Strings are IMMUTABLE — assigning str.length = 2 has no effect.',
      tip: 'JS str.length ≈ Python len(s), EXCEPT "😀".length === 2 in JS while len("😀") == 1 in Python!',
      equivalent: { lang: 'python', id: 'len', label: 'len(s)' },
      args: [
        {
          name: '(property)',
          type: 'read-only number',
          optional: false,
          desc: 'Accessed without parentheses as str.length. Counts UTF-16 code units: BMP characters (U+0000–U+FFFF) take 1 unit, supplementary characters like emojis (U+10000+) take 2.',
          examples: [
            { code: "'hello'.length", output: '5' },
            { code: "''.length", output: '0' },
            { code: "'😀'.length", output: '2', note: 'GOTCHA! 1 emoji = 2 UTF-16 code units' },
            { code: "'👨‍👩‍👧'.length", output: '8', note: 'ZWJ family emoji = 8 UTF-16 units!' },
            { code: "'abc'.length()", output: 'TypeError: "abc".length is not a function', note: 'Property, NOT a method' },
          ],
        },
      ],
      examples: [
        {
          title: 'Counting Unicode code points accurately with spread [...str]',
          code: "[...'😀'].length",
          output: '1',
        },
        {
          title: 'Counting user-perceived graphemes with Intl.Segmenter',
          code: "const seg = new Intl.Segmenter('en', { granularity: 'grapheme' });\n[...seg.segment('👨‍👩‍👧')].length",
          output: '1',
        },
      ],
      gotchas: [
        'FAMOUS TRAP: "😀".length is 2 in JavaScript (UTF-16 code units), whereas Python len("😀") is 1 (Unicode code points)!',
        'Writing str.length() throws TypeError — length is a property, not a method.',
        'Validating max tweet/username length with str.length can reject valid emoji text; use [...str].length for code points or Intl.Segmenter for grapheme clusters.',
      ],
    },
    {
      id: 'slice',
      name: 'slice()',
      syntax: 'str.slice(indexStart)\nstr.slice(indexStart, indexEnd)',
      summary:
        'Extracts a section of a string from indexStart up to (but NOT including) indexEnd. Supports negative indexes to count back from the end, making it the cleanest JS counterpart to Python slicing.',
      returns: 'A NEW primitive string containing the extracted characters. Strings are IMMUTABLE — original string is never modified.',
      tip: 'str.slice(a, b) ≈ Python s[a:b] — both support negative bounds and exclude the end index! (JS has no step argument.)',
      equivalent: { lang: 'python', id: 'slice', label: 's[start:stop:step]' },
      args: [
        {
          name: 'indexStart',
          type: 'integer',
          optional: false,
          desc: 'Zero-based start index (UTF-16). If negative, counts from str.length + indexStart. If ≥ str.length, returns "".',
          examples: [
            { code: "'JavaScript'.slice(4)", output: "'Script'", note: 'From index 4 to end' },
            { code: "'JavaScript'.slice(-6)", output: "'Script'", note: 'Last 6 characters' },
            { code: "'abc'.slice(10)", output: "''", note: 'Start past end → ""' },
          ],
        },
        {
          name: 'indexEnd',
          type: 'integer',
          optional: true,
          default: 'str.length',
          desc: 'Zero-based exclusive stop index. If omitted, slices to the end. If negative, counts from end. If resolved indexStart ≥ indexEnd, returns "".',
          examples: [
            { code: "'JavaScript'.slice(0, 4)", output: "'Java'", note: 'End index 4 is excluded' },
            { code: "'JavaScript'.slice(4, -3)", output: "'Scr'", note: 'Mix positive start and negative end' },
            { code: "'abcdef'.slice(4, 2)", output: "''", note: 'start > end returns "" (never swaps)' },
            { code: "'abcdef'.slice(-3, -1)", output: "'de'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Removing first and last character',
          code: "'[hello]'.slice(1, -1)",
          output: "'hello'",
        },
        {
          title: 'Reversing a string (no step arg in JS — use spread + reverse)',
          code: "[...'stressed'].reverse().join('')",
          output: "'desserts'",
        },
      ],
      gotchas: [
        'Always prefer slice() over substring() when using negative indexes — slice(-3) gives the last 3 chars, while substring(-3) treats -3 as 0 and returns the whole string!',
        'Slicing in the middle of an emoji splits its UTF-16 surrogate pair: "😀hi".slice(1) corrupts the emoji.',
      ],
    },
    {
      id: 'substring',
      name: 'substring()',
      syntax: 'str.substring(indexStart)\nstr.substring(indexStart, indexEnd)',
      summary:
        'Extracts characters between two indexes, EXCEPT it silently swaps indexStart and indexEnd if indexStart > indexEnd, and clamps any negative value or NaN to 0.',
      returns: 'A NEW primitive string between the clamped/swapped indexes. Strings are IMMUTABLE.',
      tip: 'Python s[4:2] returns "" (like JS slice(4, 2)), whereas JS substring(4, 2) swaps them to (2, 4)! Prefer slice().',
      equivalent: null,
      args: [
        {
          name: 'indexStart',
          type: 'integer ≥ 0',
          optional: false,
          desc: 'Start position. Negative values and NaN are treated as 0; values > str.length are clamped to str.length.',
          examples: [
            { code: "'abcdef'.substring(2)", output: "'cdef'" },
            { code: "'abcdef'.substring(-3)", output: "'abcdef'", note: 'Negative -3 becomes 0!' },
          ],
        },
        {
          name: 'indexEnd',
          type: 'integer ≥ 0',
          optional: true,
          default: 'str.length',
          desc: 'End position (exclusive). Negative values become 0, and if indexStart > indexEnd, the two arguments are silently swapped!',
          examples: [
            { code: "'abcdef'.substring(1, 4)", output: "'bcd'" },
            { code: "'abcdef'.substring(4, 2)", output: "'cd'", note: 'TRAP! Swaps 4 and 2 → substring(2, 4)' },
            { code: "'abcdef'.substring(-3, 2)", output: "'ab'", note: '-3 clamped to 0 → substring(0, 2)' },
          ],
        },
      ],
      examples: [
        {
          title: 'slice() vs substring() side-by-side trap',
          code: "const s = 'abcdef';\n[s.slice(4, 2), s.substring(4, 2), s.slice(-2), s.substring(-2)]",
          output: "['', 'cd', 'ef', 'abcdef']",
        },
      ],
      gotchas: [
        'substring(4, 2) silently swaps arguments to substring(2, 4) → "cd", whereas slice(4, 2) returns "".',
        'substring(-3) does NOT count from the end — negative numbers clamp to 0!',
        'Also avoid the deprecated String.prototype.substr(start, length) which takes a length instead of an end index.',
      ],
    },
    {
      id: 'char-code-at',
      name: 'charCodeAt()',
      syntax: 'str.charCodeAt(index)',
      summary:
        'Returns the 16-bit UTF-16 code unit (integer 0–65535) at the given index, or NaN if the index is out of bounds. Fails to return full code points for emojis > 0xFFFF — use codePointAt() instead.',
      returns: 'An integer from 0 to 65535, or NaN if index is out of range. Strings are IMMUTABLE.',
      tip: 'Use codePointAt(i) for full Unicode code points (like Python ord()); charCodeAt(i) only sees 16-bit UTF-16 halves.',
      equivalent: null,
      args: [
        {
          name: 'index',
          type: 'integer',
          optional: true,
          default: '0',
          desc: 'Zero-based UTF-16 index. Defaults to 0 if omitted. Out-of-range indexes (< 0 or ≥ length) return NaN.',
          examples: [
            { code: "'ABC'.charCodeAt(0)", output: '65' },
            { code: "'abc'.charCodeAt()", output: '97', note: 'Missing arg defaults to index 0' },
            { code: "'hi'.charCodeAt(10)", output: 'NaN', note: 'Out of range → NaN' },
            { code: "'😀'.charCodeAt(0)", output: '55357', note: 'TRAP! Returns 0xD83D high surrogate, NOT 128512' },
          ],
        },
      ],
      examples: [
        {
          title: 'Checking if an ASCII char is lowercase a–z',
          code: "const c = 'm'.charCodeAt(0);\nc >= 97 && c <= 122",
          output: 'true',
        },
      ],
      gotchas: [
        'charCodeAt(0) on "😀" returns 55357 (high surrogate), NOT 128512! Use codePointAt(0) for astral Unicode characters.',
        'Out-of-range returns NaN (not undefined, not -1, not an error).',
      ],
    },
    {
      id: 'code-point-at',
      name: 'codePointAt()',
      syntax: 'str.codePointAt(pos)',
      summary:
        'Returns the full non-negative integer Unicode code point (0 to 0x10FFFF) starting at pos. When pos points to the start of a surrogate pair like an emoji, it combines both UTF-16 units automatically.',
      returns: 'An integer Unicode code point (0–1,114,111), or undefined if pos is out of range. Strings are IMMUTABLE.',
      tip: 'str.codePointAt(0) ≈ Python ord(ch) — remember JS still takes a UTF-16 index pos and returns undefined if out of bounds.',
      equivalent: { lang: 'python', id: 'ord', label: 'ord(ch)' },
      args: [
        {
          name: 'pos',
          type: 'integer',
          optional: true,
          default: '0',
          desc: 'Zero-based UTF-16 index in str. Defaults to 0. Returns undefined if pos < 0 or pos ≥ str.length.',
          examples: [
            { code: "'A'.codePointAt(0)", output: '65' },
            { code: "'😀'.codePointAt(0)", output: '128512', note: '0x1F600 — combines both UTF-16 units!' },
            { code: "'😀'.codePointAt(1)", output: '56832', note: 'Index 1 hits the lone low surrogate (0xDE00)' },
            { code: "'hi'.codePointAt(5)", output: 'undefined', note: 'Out of range → undefined' },
          ],
        },
      ],
      examples: [
        {
          title: 'Getting code points for every true character in a string',
          code: "[...'A😀'].map(ch => ch.codePointAt(0).toString(16))",
          output: "['41', '1f600']",
        },
      ],
      gotchas: [
        'pos is still a UTF-16 index! Calling "😀x".codePointAt(1) returns the low surrogate 56832 instead of "x" (120, which is at index 2). Iterate with for...of or [...str] first.',
        'Out-of-range returns undefined (unlike charCodeAt() which returns NaN).',
      ],
    },
  ],

  python: [
    {
      id: 'bracket-index',
      name: 's[i]',
      syntax: 's[index]',
      summary:
        'Reads the single Unicode character (code point) at a zero-based index. Unlike JavaScript, Python indexes true Unicode code points directly and raises an IndexError if the index is out of bounds.',
      returns: 'A new 1-character str. Strings are IMMUTABLE — attempting s[0] = "x" raises TypeError.',
      tip: 's[0] === JS str[0] for ASCII, but Python raises IndexError out of range (JS gives undefined) and never splits emojis.',
      equivalent: { lang: 'js', id: 'bracket-index', label: 'str[i]' },
      args: [
        {
          name: 'index',
          type: 'int',
          optional: false,
          desc: 'Zero-based character (code point) position. Supports negative integers (see s[-i]). Passing an index ≥ len(s) or < -len(s) raises IndexError.',
          examples: [
            { code: "'hello'[0]", output: "'h'" },
            { code: "'hello'[4]", output: "'o'" },
            { code: "'😀'[0]", output: "'😀'", note: 'Returns the full emoji (true Unicode code point)!' },
            { code: "'hello'[99]", output: 'IndexError: string index out of range' },
            { code: "''[0]", output: 'IndexError: string index out of range' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe access without IndexError using slicing',
          code: "s = ''\ns[:1]",
          output: "''",
        },
        {
          title: 'Strings are immutable — cannot assign by index',
          code: "s = 'cat'\ns[0] = 'b'",
          output: "TypeError: 'str' object does not support item assignment",
        },
      ],
      gotchas: [
        'In Python, indexing a string returns another str of length 1 (Python has NO separate char type), so s[0][0][0] is valid!',
        'Out-of-range indexing raises IndexError — unlike JavaScript where "hi"[99] quietly gives undefined.',
      ],
    },
    {
      id: 'negative-index',
      name: 's[-i]',
      syntax: 's[-index]',
      summary:
        'Reads characters counting backward from the end of the string: s[-1] is the last character, s[-2] is second-to-last, and so on.',
      returns: 'A new 1-character str at position len(s) - index. Strings are IMMUTABLE.',
      tip: 's[-1] ≈ JS str.at(-1) — remember JS str[-1] does NOT work and returns undefined!',
      equivalent: { lang: 'js', id: 'at', label: 'at()' },
      args: [
        {
          name: '-index',
          type: 'negative int',
          optional: false,
          desc: 'Negative offset from the end (-1 through -len(s)). Any value < -len(s) raises IndexError.',
          examples: [
            { code: "'Python'[-1]", output: "'n'", note: 'Last character' },
            { code: "'Python'[-2]", output: "'o'", note: 'Second from end' },
            { code: "'hi'[-2]", output: "'h'", note: 'First character via negative index' },
            { code: "'hi'[-3]", output: 'IndexError: string index out of range' },
          ],
        },
      ],
      examples: [
        {
          title: 'Checking first and last character',
          code: "word = 'radar'\nword[0] == word[-1]",
          output: 'True',
        },
      ],
      gotchas: [
        'On an empty string "", even s[-1] raises IndexError (whereas JS "".at(-1) safely returns undefined).',
        'Do not confuse s[-1] (single char, raises IndexError on empty) with s[-1:] (slice, safely returns "" on empty).',
      ],
    },
    {
      id: 'len',
      name: 'len(s)',
      syntax: 'len(s)',
      summary:
        'Built-in function returning the number of Unicode code points in string s. Unlike JavaScript UTF-16 .length, emojis like "😀" have length 1 in Python.',
      returns: 'An int ≥ 0 representing the number of Unicode code points in s.',
      tip: 'len(s) ≈ JS str.length, EXCEPT Python counts Unicode code points: len("😀") == 1 while JS "😀".length === 2!',
      equivalent: { lang: 'js', id: 'length', label: 'length' },
      args: [
        {
          name: 's',
          type: 'str (or any Sized)',
          optional: false,
          desc: 'Any string (or sequence/collection). Note that multi-code-point grapheme clusters like ZWJ emojis or accented combining marks count each code point separately.',
          examples: [
            { code: "len('hello')", output: '5' },
            { code: "len('')", output: '0' },
            { code: "len('😀')", output: '1', note: 'True Unicode code point count (JS gives 2!)' },
            { code: "len('👨‍👩‍👧')", output: '5', note: '3 person emojis + 2 ZWJ joiners = 5 code points' },
            { code: "len(123)", output: "TypeError: object of type 'int' has no len()" },
          ],
        },
      ],
      examples: [
        {
          title: 'Checking if a string is non-empty (Pythonic truthiness)',
          code: "s = 'hi'\n[len(s) > 0, bool(s)]",
          output: '[True, True]',
        },
      ],
      gotchas: [
        'len() is a built-in FUNCTION len(s), NOT a method s.len() — calling "abc".len() raises AttributeError!',
        'len("e\\u0301") is 2 (base "e" + combining acute accent), even though it visually looks like 1 character "é".',
      ],
    },
    {
      id: 'slice',
      name: 's[start:stop:step]',
      syntax: 's[start:stop]\ns[start:stop:step]\ns[::-1]',
      summary:
        'Extracts a substring from start up to (excluding) stop, optionally jumping by step. Supports negative indexes, out-of-range bounds without raising IndexError, and negative steps like s[::-1] to reverse a string.',
      returns: 'A NEW immutable str containing the sliced characters.',
      tip: 's[a:b] === JS str.slice(a, b), plus Python adds a 3rd step argument so s[::-1] reverses a string in one expression!',
      equivalent: { lang: 'js', id: 'slice', label: 'slice()' },
      args: [
        {
          name: 'start',
          type: 'int | None',
          optional: true,
          default: '0 (or -1 if step < 0)',
          desc: 'Inclusive start index. Negative values count from the end; out-of-range values clamp cleanly without IndexError.',
          examples: [
            { code: "'Python'[2:]", output: "'thon'", note: 'From index 2 to end' },
            { code: "'Python'[-3:]", output: "'hon'", note: 'Last 3 characters' },
            { code: "'abc'[99:]", output: "''", note: 'Slicing out of range never raises IndexError' },
          ],
        },
        {
          name: 'stop',
          type: 'int | None',
          optional: true,
          default: 'len(s) (or before index 0 if step < 0)',
          desc: 'Exclusive stop index. Negative values count from the end; values past len(s) clamp to len(s).',
          examples: [
            { code: "'Python'[0:2]", output: "'Py'" },
            { code: "'Python'[1:-1]", output: "'ytho'", note: 'Strip first and last character' },
            { code: "'abcdef'[4:2]", output: "''", note: 'start >= stop with positive step → ""' },
          ],
        },
        {
          name: 'step',
          type: 'int | None',
          optional: true,
          default: '1',
          desc: 'Stride between characters. Negative step walks backward (e.g. -1 reverses). step=0 raises ValueError.',
          examples: [
            { code: "'abcdef'[::2]", output: "'ace'", note: 'Every 2nd character' },
            { code: "'stressed'[::-1]", output: "'desserts'", note: 'Idiomatic string reverse!' },
            { code: "'abc'[::0]", output: 'ValueError: slice step cannot be zero' },
          ],
        },
      ],
      examples: [
        {
          title: 'Reversing a word while keeping emojis intact',
          code: "'A😀B'[::-1]",
          output: "'B😀A'",
        },
        {
          title: 'Palindrome check in one line',
          code: "w = 'level'\nw == w[::-1]",
          output: 'True',
        },
      ],
      gotchas: [
        'Unlike s[99] which raises IndexError, s[99:105] silently returns "" — slicing ALWAYS clamps out-of-range bounds.',
        'When step is negative, start must be to the RIGHT of stop or you get "": "abcdef"[1:4:-1] is "" (write "abcdef"[4:1:-1] → "edc").',
      ],
    },
    {
      id: 'ord',
      name: 'ord(ch)',
      syntax: 'ord(c)',
      summary:
        'Returns the integer Unicode code point of a single-character string (the inverse of chr()). Works identically for ASCII and multi-byte emojis.',
      returns: 'An int Unicode code point between 0 and 1,114,111 (0x10FFFF).',
      tip: 'ord(ch) === JS ch.codePointAt(0) — Python requires a string of length 1, raising TypeError on "" or "ab".',
      equivalent: { lang: 'js', id: 'code-point-at', label: 'codePointAt()' },
      args: [
        {
          name: 'c',
          type: '1-char str',
          optional: false,
          desc: 'A string of exact length 1. Passing an empty string or a string with 2+ characters raises TypeError.',
          examples: [
            { code: "ord('A')", output: '65' },
            { code: "ord('😀')", output: '128512', note: '0x1F600 — full Unicode code point' },
            { code: "ord('')", output: 'TypeError: ord() expected a character, but string of length 0 found' },
            { code: "ord('ab')", output: 'TypeError: ord() expected a character, but string of length 2 found' },
          ],
        },
      ],
      examples: [
        {
          title: 'Shifting a letter (Caesar cipher step)',
          code: "chr(ord('A') + 3)",
          output: "'D'",
        },
      ],
      gotchas: [
        'ord() ONLY accepts a 1-character string — unlike JS codePointAt(i), it does not take an index into a longer string (pass s[i] to ord()).',
        'Combining characters like "e\\u0301" have len == 2, so ord("e\\u0301") raises TypeError.',
      ],
    },
  ],
};
