// JavaScript String vs Python str — Equality, ordering, type checking & string immutability

export default {
  js: [
    {
      id: 'strict-vs-loose-equality',
      name: '=== vs ==',
      syntax: 'a === b\na !== b\na == b',
      summary:
        'Compares two strings for exact character-by-character equality. ALWAYS use strict equality (`===` / `!==`), because loose equality (`==` / `!=`) silently coerces strings to numbers (`"5" == 5` is `true`!).',
      returns:
        'A NEW boolean (`true` or `false`). Strings are IMMUTABLE — comparing never mutates anything.',
      tip: 'JS === matches Python == (strict type + value check). Never use == in JS unless you specifically want null == undefined!',
      equivalent: { lang: 'python', id: 'equality', label: '== / !=' },
      args: [
        {
          name: 'a, b',
          type: 'string | any',
          optional: false,
          desc: 'Left and right operands. With `===`, both type AND UTF-16 code units must match. With `==`, JS converts strings to numbers when compared against numbers or booleans.',
          examples: [
            { code: "'hello' === 'hello'", output: 'true' },
            { code: "'5' === 5", output: 'false', note: 'Strict: string !== number' },
            { code: "'5' == 5", output: 'true', note: 'TRAP: loose == converts "5" → 5!' },
            { code: "'' == 0\n'' == false", output: 'true\ntrue', note: 'TRAP: empty string coerces to 0!' },
            { code: "'\\u00e9' === 'e\\u0301'", output: 'false', note: 'Different Unicode forms — normalize("NFC") first!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Case-insensitive equality check',
          code: "const a = 'Admin', b = 'admin';\n[a === b, a.toLowerCase() === b.toLowerCase()]",
          output: '[false, true]',
        },
        {
          title: 'new String() wrapper objects break ===',
          code: "const objStr = new String('hi');\n[objStr === 'hi', objStr == 'hi']",
          output: '[false, true]',
        },
      ],
      gotchas: [
        'Classic JS trap: `"5" == 5` is `true`, `"" == 0` is `true`, and `"0" == false` is `true` — whereas Python `"5" == 5` is `False`! Always use `===` and `!==`.',
        'Visual lookalikes with different Unicode encodings (`"\\u00e9"` vs `"e\\u0301"`) return `false` under `===` unless you call `.normalize("NFC")` first.',
        'String equality in JS compares primitives by VALUE (character content), unlike arrays/objects which compare by reference.',
      ],
    },
    {
      id: 'relational-compare',
      name: '< / <= / > / >=',
      syntax: 'a < b\na <= b\na > b\na >= b',
      summary:
        'Compares two strings lexicographically (dictionary order by UTF-16 code unit numbers, character by character from left to right). Because uppercase ASCII letters (65–90) come before lowercase (97–122), `"B" < "a"` is `true`!',
      returns:
        'A NEW boolean (`true` or `false`). Strings are IMMUTABLE.',
      tip: 'Works just like Python < / > for BMP characters ("B" < "a", "10" < "2"), except JS uses UTF-16 code units while Python uses full Unicode code points!',
      equivalent: { lang: 'python', id: 'relational-compare', label: '< / <= / > / >=' },
      args: [
        {
          name: 'a, b',
          type: 'string',
          optional: false,
          desc: 'Two strings compared code-unit by code-unit. Shorter prefixes come before longer extensions (`"app" < "apple"`).',
          examples: [
            { code: "'apple' < 'banana'", output: 'true' },
            { code: "'B' < 'a'", output: 'true', note: 'UTF-16: "B" is 66, "a" is 97!' },
            { code: "'10' < '2'", output: 'true', note: 'Lexicographic: "1" (49) < "2" (50)!' },
            { code: "'app' < 'apple'", output: 'true', note: 'Prefix is smaller than longer string' },
            { code: "'😀' < '\\uFFFD'", output: 'true', note: 'UTF-16 trap: high surrogate 0xD83D < 0xFFFD (Python says False!)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Mixed string < number silently coerces to numbers!',
          code: "['10' < '2', '10' < 2]",
          output: '[true, false]',
        },
      ],
      gotchas: [
        'Uppercase ALWAYS sorts before lowercase in raw `<` / `>`: `"Zebra" < "apple"` is `true`! Use `a.localeCompare(b)` for human alphabetical order.',
        'Numeric strings sort alphabetically, not numerically (`"10" < "2"` is `true`), AND comparing a string to a number (`"10" < 2`) silently converts `"10"` to `10`!',
        'UTF-16 vs Unicode code point quirk: `"😀" < "\\uFFFD"` is `true` in JS (`0xD83D < 0xFFFD`), whereas in Python `"😀" < "\\uFFFD"` is `False` (`0x1F600 > 0xFFFD`).',
      ],
    },
    {
      id: 'typeof-string',
      name: "typeof s === 'string'",
      syntax: "typeof val === 'string'\nval instanceof String",
      summary:
        'Checks whether a value is a JavaScript string primitive. ALWAYS prefer `typeof val === "string"` — `instanceof String` returns `false` for normal string literals like `"hello"`!',
      returns:
        'A NEW boolean (`true` or `false`). Strings are IMMUTABLE.',
      tip: 'typeof s === "string" ≈ Python isinstance(s, str) — note that in JS, `instanceof String` only matches rare `new String(...)` wrapper objects!',
      equivalent: { lang: 'python', id: 'isinstance-str', label: 'isinstance(s, str)' },
      args: [
        {
          name: 'val',
          type: 'any',
          optional: false,
          desc: 'Any JS value to test. `typeof` never throws (even on `null` or `undefined`).',
          examples: [
            { code: "typeof 'hello' === 'string'", output: 'true' },
            { code: "typeof '' === 'string'", output: 'true', note: 'Empty string is still a string' },
            { code: "'hello' instanceof String", output: 'false', note: 'TRAP: primitives are NOT instanceof String!' },
            { code: "const s = new String('hello');\n[typeof s === 'string', s instanceof String]", output: '[false, true]', note: 'new String() creates an object wrapper!' },
            { code: "typeof 123 === 'string'", output: 'false' },
          ],
        },
      ],
      examples: [
        {
          title: 'Defensive helper accepting both primitive and rare String wrapper',
          code: "const isString = v => typeof v === 'string' || v instanceof String;\n[isString('abc'), isString(new String('abc')), isString(42)]",
          output: '[true, true, false]',
        },
      ],
      gotchas: [
        '`"hello" instanceof String` is `false`! Never use `instanceof String` for normal string checks — use `typeof val === "string"`.',
        'Avoid `new String("hello")`: `typeof new String("hi")` is `"object"`, `new String("hi") === "hi"` is `false`, and `Boolean(new String(""))` is `true` (truthy!).',
      ],
    },
    {
      id: 'immutability',
      name: "Immutability (s[0] = 'X')",
      syntax: "s[0] = 'X' // ❌ does NOT change s!",
      summary:
        'JavaScript strings are completely IMMUTABLE: once created, their characters can never be changed in place. Trying `s[0] = "X"` either fails silently (in sloppy mode) or throws a `TypeError` (in strict mode / ES modules) — build a new string instead.',
      returns:
        'In strict mode / ES modules: throws `TypeError`. In sloppy mode: evaluates to `"X"` while `s` stays unchanged. Always construct a NEW string instead.',
      tip: 'JS strings are immutable just like Python str, EXCEPT Python ALWAYS raises TypeError on s[0] = "X", whereas non-strict JS fails silently!',
      equivalent: { lang: 'python', id: 'immutability', label: "Immutability (s[0] = 'X')" },
      args: [
        {
          name: 'index assignment',
          type: 'string[index] = char',
          optional: false,
          desc: 'Attempting to assign to a character index on a string. All string methods (`toUpperCase`, `replace`, `slice`, `trim`) also return NEW strings without changing the original.',
          examples: [
            { code: "'use strict';\nlet s = 'cat';\ns[0] = 'b';", output: "TypeError: Cannot assign to read only property '0' of string 'cat'", note: 'Throws in strict mode & ES modules' },
            { code: "// Non-strict (sloppy) mode:\nlet s = 'cat';\ns[0] = 'b';\ns", output: "'cat'", note: 'Silent failure in sloppy mode — s is still "cat"!' },
            { code: "let s = 'cat';\ns.toUpperCase();\ns", output: "'cat'", note: 'Forgetting to reassign: s is unchanged!' },
          ],
        },
      ],
      examples: [
        {
          title: 'How to "modify" a character: build a new string with slice() or array join',
          code: "const s = 'cat';\nconst updated = 'b' + s.slice(1);\n[s, updated]",
          output: "['cat', 'bat']",
        },
      ],
      gotchas: [
        'Forgetting to save the return value (`s.trim();` or `s.replace("a", "b");`) is a classic beginner bug — strings are immutable, so you must write `s = s.trim()`.',
        'In older non-strict scripts, `s[0] = "X"` produces NO error at all and silently leaves `s` untouched!',
      ],
    },
    {
      id: 'locale-compare-ref',
      name: 'localeCompare() (quick ref)',
      syntax: 'a.localeCompare(b)\na.localeCompare(b, locales, options)',
      summary:
        'Quick reference for human-friendly string comparison and sorting (case-insensitive, accent-aware, or natural numbers like `"item2" < "item10"`). Returns a signed number (`< 0`, `0`, `> 0`) rather than a boolean — see Locale & Unicode for full options.',
      returns:
        'A negative number (`a` before `b`), `0` (equal), or a positive number (`a` after `b`). Strings are IMMUTABLE.',
      tip: 'Use `a.localeCompare(b)` instead of `<` / `>` whenever sorting text for humans; in Python, use `locale.strxfrm` or `s.casefold()`.',
      equivalent: null,
      args: [
        {
          name: 'b',
          type: 'string',
          optional: false,
          desc: 'String to compare against `a`, with optional `locales` and `options` (`numeric`, `sensitivity`).',
          examples: [
            { code: "'apple'.localeCompare('Banana', 'en', { sensitivity: 'base' })", output: '-1', note: 'Case-insensitive alphabetical order (unlike <)' },
            { code: "'file2'.localeCompare('file10', undefined, { numeric: true })", output: '-1', note: 'Natural number comparison: 2 < 10' },
            { code: "'café'.localeCompare('cafe', 'en', { sensitivity: 'base' })", output: '0', note: 'Treats café and cafe as equal' },
          ],
        },
      ],
      examples: [
        {
          title: 'Sort strings properly for UI display',
          code: "['zebra', 'Apple', 'éclair'].sort((a, b) => a.localeCompare(b, 'en'))",
          output: "['Apple', 'éclair', 'zebra']",
        },
      ],
      gotchas: [
        '`localeCompare()` returns a number (`-1`, `0`, `1`), NOT a boolean! Because `-1` is truthy in JS, `if (a.localeCompare(b))` is true whenever they are DIFFERENT — check `=== 0`, `< 0`, or `> 0`.',
      ],
    },
  ],
  python: [
    {
      id: 'equality',
      name: '== / !=',
      syntax: 'a == b\na != b',
      summary:
        'Strictly compares two strings by value (Unicode code point sequence). Unlike JavaScript’s loose `==`, Python NEVER implicitly converts strings to numbers — `"5" == 5` is always `False`!',
      returns:
        'A NEW `bool` (`True` or `False`). Strings are IMMUTABLE — comparing never mutates anything.',
      tip: 'Python == === JS === (always strict on types!). Never use `is` for string value comparison in Python.',
      equivalent: { lang: 'js', id: 'strict-vs-loose-equality', label: '=== vs ==' },
      args: [
        {
          name: 'a, b',
          type: 'str | any',
          optional: false,
          desc: 'Any two Python objects. Comparing `str` with `int`, `bytes`, or `None` using `==` safely returns `False` (never coerces and never throws).',
          examples: [
            { code: "'hello' == 'hello'", output: 'True' },
            { code: "'5' == 5", output: 'False', note: 'Strict: str is NEVER equal to int!' },
            { code: "'hi' == b'hi'", output: 'False', note: 'str and bytes are distinct types in Python 3' },
            { code: "'\\u00e9' == 'e\\u0301'", output: 'False', note: 'Normalize with unicodedata.normalize("NFC", s) first' },
          ],
        },
      ],
      examples: [
        {
          title: 'Case-insensitive Unicode comparison with casefold()',
          code: "'Straße'.casefold() == 'STRASSE'.casefold()",
          output: 'True',
        },
      ],
      gotchas: [
        'Use `s1.casefold() == s2.casefold()` instead of `.lower()` for case-insensitive matching — it handles German `ß` (`"ss"`), Greek sigmas, and other Unicode edge cases.',
        'Do NOT confuse `==` (value equality) with `is` (object identity) — always use `==` for comparing strings!',
      ],
    },
    {
      id: 'relational-compare',
      name: '< / <= / > / >=',
      syntax: 'a < b\na <= b\na > b\na >= b',
      summary:
        'Compares two strings lexicographically using Unicode code point integers (`ord(ch)`). Uppercase ASCII (`ord("B") == 66`) comes before lowercase (`ord("a") == 97`), and comparing a `str` to an `int` raises `TypeError`!',
      returns:
        'A NEW `bool` (`True` or `False`). Strings are IMMUTABLE.',
      tip: 'Python < / > behaves like JS < / >, EXCEPT Python uses true Unicode code points (not UTF-16 surrogates) and throws TypeError if you compare str < int!',
      equivalent: { lang: 'js', id: 'relational-compare', label: '< / <= / > / >=' },
      args: [
        {
          name: 'a, b',
          type: 'str',
          optional: false,
          desc: 'Both operands must be `str`; comparing `str` with `int` or `bytes` using `<` raises `TypeError` (unlike JS which coerces).',
          examples: [
            { code: "'apple' < 'banana'", output: 'True' },
            { code: "'B' < 'a'", output: 'True', note: 'ord("B") is 66 < ord("a") is 97' },
            { code: "'10' < '2'", output: 'True', note: 'Lexicographic: "1" (49) < "2" (50)' },
            { code: "'😀' < '\\uFFFD'", output: 'False', note: 'Unicode code points: 0x1F600 > 0xFFFD (JS says true!)' },
            { code: "'10' < 2", output: "TypeError: '<' not supported between instances of 'str' and 'int'", note: 'No silent coercion!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Case-insensitive sorting with key=str.casefold',
          code: "sorted(['zebra', 'Apple', 'banana'], key=str.casefold)",
          output: "['Apple', 'banana', 'zebra']",
        },
      ],
      gotchas: [
        'Uppercase sorts before lowercase (`"Zebra" < "apple"` is `True`) — pass `key=str.casefold` to `sorted()` for case-insensitive sorting, or `locale.strxfrm` for locale rules.',
        'Numeric strings sort alphabetically (`"10" < "2"` is `True`) — convert with `int` or `float` if you want numeric order.',
      ],
    },
    {
      id: 'is-identity',
      name: 's1 is s2 (interning trap)',
      syntax: 's1 is s2\ns1 is not s2',
      summary:
        'Checks whether two variables point to the exact same `str` object in memory — NOT whether they contain the same text! Python caches ("interns") some short identifier-like strings, fooling beginners into thinking `is` works like `==`, until longer or runtime strings suddenly return `False`.',
      returns:
        'A NEW `bool`. Strings are IMMUTABLE. Always use `==` / `!=` to compare string contents; reserve `is` strictly for `None` (`x is None`).',
      tip: 'JS has no string-interning trap on primitives because `===` always compares string values by content. In Python, NEVER use `is` to compare strings!',
      equivalent: null,
      args: [
        {
          name: 's1, s2',
          type: 'str',
          optional: false,
          desc: 'Two string objects whose memory addresses (`id()`) are compared by `is`. Python 3.8+ even prints a `SyntaxWarning` if you write `is` with a string literal.',
          examples: [
            { code: "a = 'hello'\nb = 'hello'\na is b", output: 'True', note: 'TRAP: CPython interned this short literal, masking the bug!' },
            { code: "a = ''.join(['he', 'llo'])\nb = 'hello'\n[a == b, a is b]", output: '[True, False]', note: 'Same characters, DIFFERENT objects in memory → is returns False!' },
            { code: "s = 'hello world!'\nt = ''.join(['hello', ' world!'])\n[s == t, s is t]", output: '[True, False]', note: 'Runtime strings fail `is` even when equal!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Right vs wrong way to check string equality',
          code: "user_role = ''.join(['ad', 'min'])\n[user_role == 'admin', user_role is 'admin']",
          output: '[True, False]',
        },
      ],
      gotchas: [
        'NEVER write `if name is "admin":` — Python 3.8+ emits `SyntaxWarning: "is" with \'str\' literal. Did you mean "=="?` and it silently fails on dynamically constructed strings!',
        'Only use `is` for singletons like `x is None`, `x is True`, or `x is False`.',
      ],
    },
    {
      id: 'isinstance-str',
      name: 'isinstance(s, str)',
      syntax: 'isinstance(val, str)\nisinstance(val, (str, bytes))',
      summary:
        'The idiomatic Python check for whether an object is a string (`str` or a subclass of `str`). Supports passing a tuple of types to check multiple types at once.',
      returns:
        'A NEW `bool` (`True` or `False`). Strings are IMMUTABLE.',
      tip: 'isinstance(s, str) === JS typeof s === "string", and also works cleanly for str subclasses!',
      equivalent: { lang: 'js', id: 'typeof-string', label: "typeof s === 'string'" },
      args: [
        {
          name: 'val',
          type: 'any',
          optional: false,
          desc: 'Any Python object to inspect. Second argument can be `str` or a tuple of classes like `(str, bytes)`.',
          examples: [
            { code: "isinstance('hello', str)", output: 'True' },
            { code: "isinstance('', str)", output: 'True' },
            { code: "isinstance(b'hello', str)", output: 'False', note: 'bytes is NOT a str in Python 3!' },
            { code: "isinstance(b'hello', (str, bytes))", output: 'True', note: 'Check multiple types with a tuple' },
            { code: 'isinstance(123, str)', output: 'False' },
          ],
        },
      ],
      examples: [
        {
          title: 'Guard against accidentally iterating over a str as if it were a list',
          code: "def to_list(x):\n    return [x] if isinstance(x, str) else list(x)\n\n[to_list('abc'), to_list(('a', 'b'))]",
          output: "[['abc'], ['a', 'b']]",
        },
      ],
      gotchas: [
        'Prefer `isinstance(s, str)` over `type(s) is str` because `isinstance()` respects subclasses (like `enum.StrEnum`), and can check `(str, bytes)` in one call.',
        'Remember `str` IS an iterable in Python — checking `isinstance(x, str)` first prevents treating `"abc"` like `["a", "b", "c"]`.',
      ],
    },
    {
      id: 'immutability',
      name: "Immutability (s[0] = 'X')",
      syntax: "s[0] = 'X' # ❌ always raises TypeError!",
      summary:
        'Python `str` objects are strictly IMMUTABLE: you can read characters with `s[0]`, but assigning to an index (`s[0] = "X"`) ALWAYS raises a `TypeError`. Build a new string with slicing, `.replace()`, or `"".join(...)` instead.',
      returns:
        'Always raises `TypeError: \'str\' object does not support item assignment`. Strings are IMMUTABLE.',
      tip: 'Both Python and JS strings are immutable — Python loudly raises TypeError every time, whereas JS only throws in strict mode (and fails silently in sloppy mode).',
      equivalent: { lang: 'js', id: 'immutability', label: "Immutability (s[0] = 'X')" },
      args: [
        {
          name: 'item assignment',
          type: 's[index] = char',
          optional: false,
          desc: 'Attempting to mutate a character in place via square brackets or `del s[0]`.',
          examples: [
            { code: "s = 'cat'\ns[0] = 'b'", output: "TypeError: 'str' object does not support item assignment" },
            { code: "s = 'cat'\ndel s[0]", output: "TypeError: 'str' object doesn't support item deletion" },
            { code: "s = 'cat'\ns.upper()\ns", output: "'cat'", note: 's.upper() returns a NEW string — original s is unchanged!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Build a modified copy via slicing or list + join()',
          code: "s = 'cat'\nupdated = 'b' + s[1:]\n[s, updated]",
          output: "['cat', 'bat']",
        },
        {
          title: 'Fast repeated edits: convert to list of chars, mutate, then join()',
          code: "chars = list('hello')\nchars[0] = 'H'\n''.join(chars)",
          output: "'Hello'",
        },
      ],
      gotchas: [
        'Repeatedly concatenating inside a loop (`out += ch`) creates a brand-new string every iteration (`O(n²)` worst case) — collect parts in a `list` and call `"".join(parts)` at the end.',
        'Forgetting to assign the result of `.strip()` or `.replace()` (`s.strip()` instead of `s = s.strip()`) leaves `s` unchanged.',
      ],
    },
  ],
};
