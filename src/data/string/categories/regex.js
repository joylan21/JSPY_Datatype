// Regular expressions — JS RegExp literal/constructor, match, matchAll, search, test, exec vs Python re module

export default {
  js: [
    {
      id: 'regexp-literal-constructor',
      name: '/pat/flags & new RegExp()',
      syntax: '/pattern/flags\nnew RegExp(pattern, flags)',
      summary:
        'Two ways to create a RegExp in JavaScript: /literal/ syntax (compiled at parse time, no double-escaping) or new RegExp(str, flags) (essential when building patterns dynamically from variables). Supports flags g, i, m, s, u, d, v (and y).',
      returns: 'A NEW RegExp object. Does NOT mutate strings; strings remain IMMUTABLE.',
      tip: 'new RegExp(pat, "i") ≈ Python re.compile(pat, re.IGNORECASE). Use /pat/ literal for static patterns and new RegExp() for dynamic strings!',
      equivalent: { lang: 'python', id: 're-compile', label: 're.compile(pattern, flags)' },
      args: [
        {
          name: 'pattern',
          type: 'regex literal or string',
          optional: false,
          desc: 'Regex pattern. In a /literal/, write \\d+ once; in new RegExp("\\\\d+"), backslashes MUST be doubled inside the string literal! Use RegExp.escape(str) (ES2025) or manual escaping for user input.',
          examples: [
            { code: '/^\\d{3}-\\d{4}$/.test("555-1234")', output: 'true', note: 'Literal syntax — single backslash' },
            { code: 'const word = "cat";\nnew RegExp(`\\\\b${word}\\\\b`, "i").test("The Cat")', output: 'true', note: 'Double \\\\ inside string template!' },
            { code: 'new RegExp("[a")', output: 'SyntaxError: Invalid regular expression: /[a/: Unterminated character class' },
          ],
        },
        {
          name: 'flags',
          type: 'string of flag letters (g, i, m, s, u, d, v)',
          optional: true,
          default: "''",
          desc: 'g (global: all matches), i (ignoreCase), m (multiline: ^/$ match lines), s (dotAll: . matches \\n), u (unicode: proper emoji/code points & \\p{}), d (hasIndices: adds .indices), v (unicodeSets ES2024: set ops like -- and &&, cannot combine with u).',
          examples: [
            { code: '"Hello\\nWORLD".match(/^world/im)[0]', output: "'WORLD'", note: 'i + m: case-insensitive & line start' },
            { code: '"a\\nb".match(/a.b/s)[0]', output: "'a\\nb'", note: 's (dotAll): . matches newline' },
            { code: '/\\p{Emoji}/u.test("🚀")', output: 'true', note: 'u enables Unicode property escapes' },
            { code: '/(?<w>\\w+)/d.exec("hi!").indices.groups', output: '{ w: [0, 2] }', note: 'd adds match start/end .indices' },
            { code: '/^[\\p{ASCII}--\\p{Decimal_Number}]+$/v.test("abc")', output: 'true', note: 'v (ES2024) enables set subtraction --' },
          ],
        },
      ],
      examples: [
        {
          title: 'Escape untrusted user text before passing to new RegExp()',
          code: 'const userInput = "price ($5.00)?";\nconst safe = userInput.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&");\nnew RegExp(safe).test("Your price ($5.00)?")',
          output: 'true',
        },
      ],
      gotchas: [
        'Forgetting to double backslashes in new RegExp("\\d+") creates /d+/ (matches the letter "d"!), NOT digits!',
        'Flags u and v are mutually exclusive — combining them ("uv") throws a SyntaxError.',
        'Without the u or v flag, regexes match UTF-16 code units, so /^.$/ .test("😀") is FALSE (use /^.$/u instead!).',
      ],
    },
    {
      id: 'str-match',
      name: 'str.match(regex)',
      syntax: 'str.match(regex)',
      summary:
        'Matches a regex against str — with a dramatic difference depending on the /g flag! Without /g, returns a detailed match array for the FIRST match (with capture groups & .index); WITH /g, returns a plain array of ALL matched substrings (no groups, no indexes).',
      returns: 'An Array of match info/substrings, or null if nothing matches. Strings are IMMUTABLE — str is never modified.',
      tip: 'str.match(/pat/g) ≈ Python re.findall(r"pat", s), EXCEPT Python returns capture groups when present while JS /g drops capture groups!',
      equivalent: { lang: 'python', id: 're-findall', label: 're.findall(pattern, s)' },
      args: [
        {
          name: 'regex',
          type: 'RegExp (or string, converted via new RegExp(regex))',
          optional: false,
          desc: 'Pattern to match. Returns null (NOT an empty array!) when there are zero matches.',
          examples: [
            { code: "'id=42'.match(/(\\w+)=(\\d+)/)", output: "['id=42', 'id', '42', index: 0, input: 'id=42', groups: undefined]", note: 'Without /g: returns capture groups & .index' },
            { code: "'a=1 b=2'.match(/(\\w+)=(\\d+)/g)", output: "['a=1', 'b=2']", note: 'WITH /g: drops capture groups!' },
            { code: "'hello'.match(/\\d+/g)", output: 'null', note: 'Returns null on no match — NOT []!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe fallback to [] when using /g',
          code: "const nums = 'no digits'.match(/\\d+/g) ?? [];\nnums",
          output: '[]',
        },
      ],
      gotchas: [
        'Because match() returns null (not []) when nothing matches, calling str.match(/\\d+/g).length crashes with TypeError! Always use `?? []` or optional chaining `?.length`.',
        'Need ALL matches AND their capture groups? Don’t use match(/.../g) — use str.matchAll(/.../g)!',
      ],
    },
    {
      id: 'str-match-all',
      name: 'str.matchAll(regex)',
      syntax: 'str.matchAll(regex)\n[...str.matchAll(regex)]',
      summary:
        'Fixes str.match(/.../g)’s limitation (ES2020): returns an iterator of FULL match objects for EVERY match, keeping capture groups, named groups, and match.index! Requires the /g flag.',
      returns: 'A NEW RegExpStringIterator yielding detailed match arrays. Strings are IMMUTABLE — neither str nor regex.lastIndex is mutated.',
      tip: 'str.matchAll(/pat/g) === Python re.finditer(r"pat", s). Both return lazy iterators of rich match objects!',
      equivalent: { lang: 'python', id: 're-finditer', label: 're.finditer(pattern, s)' },
      args: [
        {
          name: 'regex',
          type: 'RegExp (MUST have /g flag)',
          optional: false,
          desc: 'A RegExp with the global (g) flag set. Omitting /g throws a TypeError!',
          examples: [
            { code: "[...'a=1 b=2'.matchAll(/(\\w+)=(\\d+)/g)].map(m => [m[1], Number(m[2])])", output: "[['a', 1], ['b', 2]]" },
            { code: "[...'#js #py'.matchAll(/#(?<tag>\\w+)/g)].map(m => m.groups.tag)", output: "['js', 'py']", note: 'Named capture groups' },
            { code: "[...'abc'.matchAll(/\\d+/g)]", output: '[]', note: 'No matches safely yields empty [] when spread' },
            { code: "'abc'.matchAll(/\\w+/)", output: 'TypeError: String.prototype.matchAll called with a non-global RegExp argument' },
          ],
        },
      ],
      examples: [
        {
          title: 'Extract key-value pairs into an object',
          code: "Object.fromEntries([...'host=localhost port=8080'.matchAll(/(\\w+)=(\\S+)/g)].map(m => [m[1], m[2]]))",
          output: "{ host: 'localhost', port: '8080' }",
        },
      ],
      gotchas: [
        'Forgetting the `g` flag throws TypeError immediately — always write `/.../g`.',
        'Does NOT mutate the original `regex.lastIndex` (uses an internal clone), making it much safer than `regex.exec()` loops.',
      ],
    },
    {
      id: 'str-search',
      name: 'str.search(regex)',
      syntax: 'str.search(regex)',
      summary:
        'Finds the starting index (UTF-16 code unit offset) of the FIRST regex match anywhere in str, or -1 if not found. Like indexOf(), but accepts a regular expression instead of a fixed substring.',
      returns: 'An integer ≥ 0 (index of first match) or -1 if not found. Strings are IMMUTABLE — str is never modified.',
      tip: 'str.search(/pat/) ≈ Python re.search(r"pat", s).start() (except JS returns -1 on miss while Python returns None).',
      equivalent: { lang: 'python', id: 're-search', label: 're.search(pattern, s)' },
      args: [
        {
          name: 'regex',
          type: 'RegExp (or string)',
          optional: false,
          desc: 'Regex to search for. Always searches from index 0 and ignores the /g flag and regex.lastIndex.',
          examples: [
            { code: "'order #402 shipped'.search(/\\d+/)", output: '7' },
            { code: "'hello world'.search(/\\d+/)", output: '-1', note: 'Not found → -1' },
            { code: "'Hello'.search(/hello/i)", output: '0', note: 'Case-insensitive via /i' },
          ],
        },
      ],
      examples: [
        {
          title: 'Find where the first uppercase letter appears',
          code: "'camelCaseName'.search(/[A-Z]/)",
          output: '5',
        },
      ],
      gotchas: [
        'Never treat the return value as a boolean! Index 0 is falsy in JS (`if (str.search(/a/))` is FALSE when "a" is at index 0!). Always check `!== -1`.',
        'If you only need a plain substring search, `str.indexOf("abc")` is faster and avoids regex special-character escaping (`.` matches anything in regex!).',
      ],
    },
    {
      id: 'regex-test',
      name: 'regex.test(str)',
      syntax: 'regex.test(str)',
      summary:
        'Tests whether a regex matches anywhere inside str, returning true or false. Fast and readable for validation — JUST watch out for the infamous stateful lastIndex trap when /g is used!',
      returns: 'A boolean (true or false). Strings are IMMUTABLE (though a /g or /y RegExp object mutates its own .lastIndex!).',
      tip: 'regex.test(s) ≈ Python bool(re.search(r"pat", s)). Remember: NEVER put /g on a validation regex used with .test()!',
      equivalent: { lang: 'python', id: 're-search', label: 'bool(re.search(pattern, s))' },
      args: [
        {
          name: 'str',
          type: 'string',
          optional: false,
          desc: 'The string to test against the regex. Non-string arguments are coerced with String(str).',
          examples: [
            { code: '/^\\d+$/.test("12345")', output: 'true' },
            { code: '/\\d+/.test("abc123xyz")', output: 'true', note: 'Unanchored — matches anywhere in string!' },
            { code: 'const re = /a/g;\n[re.test("ab"), re.test("ab"), re.test("ab")]', output: '[true, false, true]', note: 'STATEFUL /g TRAP: lastIndex advances then resets!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Anchor with ^ and $ when validating the entire string',
          code: "const isHex = /^#[0-9a-fA-F]{6}$/;\n[isHex.test('#ff00aa'), isHex.test('color: #ff00aa')]",
          output: '[true, false]',
        },
      ],
      gotchas: [
        'CLASSIC BUG: Using `/g` with `.test()` mutates `regex.lastIndex`! Calling `re.test("ab")` twice on `/a/g` returns `true`, then `false`, then `true`!',
        'Just like Python `re.search`, `/\\d+/.test("abc123")` is `true` — always add `^...$` anchors when you mean "the whole string must match".',
      ],
    },
    {
      id: 'regex-exec',
      name: 'regex.exec(str)',
      syntax: 'regex.exec(str)',
      summary:
        'The low-level engine behind JS regex matching. Executes a search on str and returns a single detailed match array (full match, capture groups, .index, .groups) or null. When /g or /y is set, it advances regex.lastIndex so repeated calls step through every match.',
      returns: 'A match Array (with .index, .input, .groups) or null. Strings are IMMUTABLE (though /g or /y mutates regex.lastIndex).',
      tip: 'In modern JS, prefer `str.matchAll(/pat/g)` (like Python `re.finditer()`) instead of manual `while ((m = re.exec(s)) !== null)` loops.',
      equivalent: { lang: 'python', id: 're-finditer', label: 're.finditer(pattern, s)' },
      args: [
        {
          name: 'str',
          type: 'string',
          optional: false,
          desc: 'The string to search. With /g, starts searching at regex.lastIndex and updates lastIndex to the end of the match (or resets to 0 on null).',
          examples: [
            { code: 'const m = /(\\w+)=(\\d+)/.exec("id=42");\n[m[0], m[1], m[2], m.index]', output: "['id=42', 'id', '42', 0]" },
            { code: 'const re = /\\d+/g;\n[re.exec("x10 y20")?.[0], re.exec("x10 y20")?.[0], re.exec("x10 y20")]', output: "['10', '20', null]", note: 'Advances lastIndex each call' },
            { code: '/\\d+/.exec("abc")', output: 'null' },
          ],
        },
      ],
      examples: [
        {
          title: 'Classic while-exec loop (for older environments without matchAll)',
          code: 'const re = /\\b\\w{4}\\b/g, s = "this is a test line", out = [];\nlet m;\nwhile ((m = re.exec(s)) !== null) out.push(m[0]);\nout',
          output: "['this', 'test', 'line']",
        },
      ],
      gotchas: [
        'Infinite loop trap: if you forget the `/g` flag inside `while ((m = /\\d+/.exec(s)) !== null)`, `lastIndex` never advances and the loop runs FOREVER!',
        'Sticky zero-length matches (like `/a*/g`) require manually incrementing `re.lastIndex++` when `m[0].length === 0` if writing a custom loop — `matchAll()` handles this automatically.',
      ],
    },
  ],

  python: [
    {
      id: 're-search',
      name: 're.search()',
      syntax: 're.search(pattern, s, flags=0)',
      summary:
        'Scans anywhere through string s and returns a Match object for the FIRST location where pattern matches, or None if no match exists. Use m.group(), m.groups(), m.start(), and m.span() to inspect the match.',
      returns: 'A re.Match object or None. Strings are IMMUTABLE — s is never modified.',
      tip: 're.search(pat, s) ≈ JS str.search(/pat/) (or /pat/.exec(s)). Use bool(re.search(...)) for JS regex.test(s)!',
      equivalent: { lang: 'js', id: 'str-search', label: 'str.search(regex)' },
      args: [
        {
          name: 'pattern',
          type: 'str (use raw r"...") or re.Pattern',
          optional: false,
          desc: 'Regex pattern. Always prefer raw strings r"\\d+" so Python does not eat backslashes before re sees them.',
          examples: [
            { code: "import re\nm = re.search(r'\\d+', 'order #402 shipped')\n[m.group(), m.start(), m.span()]", output: "['402', 7, (7, 10)]" },
            { code: "import re\nm = re.search(r'(\\w+)=(\\d+)', 'x a=1 b=2')\n[m.group(0), m.groups()]", output: "['a=1', ('a', '1')]" },
            { code: "import re\nre.search(r'\\d+', 'no digits') is None", output: 'True' },
          ],
        },
        {
          name: 's',
          type: 'str',
          optional: false,
          desc: 'The target string to search anywhere within.',
          examples: [
            { code: "import re\nbool(re.search(r'cat', 'concatenate'))", output: 'True', note: 'Matches anywhere inside s' },
            { code: "import re\nre.search(r'cat', '') is None", output: 'True', note: 'Empty string returns None for non-empty pattern' },
          ],
        },
        {
          name: 'flags',
          type: 'int (re.IGNORECASE, re.MULTILINE, re.DOTALL, ...)',
          optional: true,
          default: '0',
          desc: 'Bitwise-OR combination of regex flags, e.g. re.IGNORECASE | re.MULTILINE (or short names re.I | re.M).',
          examples: [
            { code: "import re\nre.search(r'hello', 'Say HELLO', re.IGNORECASE).group()", output: "'HELLO'" },
            { code: "import re\nre.search(r'a.b', 'a\\nb', re.DOTALL).group()", output: "'a\\nb'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Walrus operator := (Python 3.8+) to check and unpack in one line',
          code: "import re\nif m := re.search(r'#(?P<id>\\d+)', 'Ticket #908 closed'):\n    result = m.group('id')\nresult",
          output: "'908'",
        },
      ],
      gotchas: [
        'Accessing `m.group()` when `re.search()` returned `None` raises `AttributeError: \'NoneType\' object has no attribute \'group\'` — always check `if m:` first!',
        'Unlike JS, Python has no `/.../flags` literal — always write raw strings `r"\\bword\\b"` so `\\b` isn’t interpreted as a backspace character!',
      ],
    },
    {
      id: 're-match-fullmatch',
      name: 're.match() vs re.fullmatch()',
      syntax: 're.match(pattern, s, flags=0)\nre.fullmatch(pattern, s, flags=0)',
      summary:
        'A HUGE beginner trap in Python: re.match() ONLY checks the START of the string (like ^pattern), so re.match(r"\\d+", "123abc") SUCCEEDS! Use re.fullmatch() whenever you want the ENTIRE string to match the pattern.',
      returns: 'A re.Match object or None. Strings are IMMUTABLE — s is never modified.',
      tip: 'No separate JS method — JS uses /^pat/.test(s) for re.match() and /^pat$/.test(s) for re.fullmatch()!',
      equivalent: null,
      args: [
        {
          name: 'pattern & s',
          type: 'str | re.Pattern, str',
          optional: false,
          desc: 're.match() anchors only at index 0 (even with re.MULTILINE!). re.fullmatch() requires the pattern to consume every single character from start to end.',
          examples: [
            { code: "import re\nre.match(r'\\d+', '123abc').group()", output: "'123'", note: 'TRAP: re.match ignores trailing "abc"!' },
            { code: "import re\nre.fullmatch(r'\\d+', '123abc') is None", output: 'True', note: 'fullmatch requires WHOLE string to match' },
            { code: "import re\nre.fullmatch(r'\\d+', '12345').group()", output: "'12345'" },
            { code: "import re\nre.match(r'abc', 'xabc') is None", output: 'True', note: 'Not at start → None (use re.search instead)' },
          ],
        },
        {
          name: 'flags',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Optional flags like re.IGNORECASE or re.ASCII.',
          examples: [
            { code: "import re\nbool(re.fullmatch(r'[a-z]+', 'Hello', re.IGNORECASE))", output: 'True' },
            { code: "import re\nbool(re.match(r'a.b', 'a\\nb', re.DOTALL))", output: 'True', note: 're.DOTALL lets . match newline' },
          ],
        },
      ],
      examples: [
        {
          title: 'Validate an entire email/slug cleanly with re.fullmatch()',
          code: "import re\nslug_re = re.compile(r'[a-z0-9-]+')\n[bool(slug_re.fullmatch('my-post-1')), bool(slug_re.fullmatch('my-post-1!'))]",
          output: '[True, False]',
        },
      ],
      gotchas: [
        'Newcomers often call `re.match(r"\\d+", user_input)` expecting full-string validation, allowing `"123abc"` to slip through! Always use `re.fullmatch()` for validation.',
        'Beware `$` in `re.match(r"\\d+$", "123\\n")`: `$` matches BEFORE a trailing newline `\\n`, whereas `re.fullmatch(r"\\d+", "123\\n")` properly returns `None`!',
      ],
    },
    {
      id: 're-findall',
      name: 're.findall()',
      syntax: 're.findall(pattern, s, flags=0)',
      summary:
        'Returns a list of ALL non-overlapping matches in s. WATCH OUT for its famous capture-group quirk: with 0 capture groups it returns full matched strings, with 1 group (...) it returns ONLY that group’s strings, and with 2+ groups it returns a list of tuples!',
      returns: 'A NEW list of strings (0 or 1 group) or tuples of strings (2+ groups); returns [] if nothing matches. Strings are IMMUTABLE.',
      tip: 're.findall(r"pat", s) ≈ JS s.match(/pat/g) — except JS returns null on miss and ignores capture groups, while Python returns [] and changes shape for capture groups!',
      equivalent: { lang: 'js', id: 'str-match', label: 'str.match(/.../g)' },
      args: [
        {
          name: 'pattern & s',
          type: 'str | re.Pattern, str',
          optional: false,
          desc: 'Pattern and target string. Use non-capturing groups (?:...) if you only need grouping for alternation/quantifiers without altering the return shape!',
          examples: [
            { code: "import re\nre.findall(r'\\d+', 'a1 b22 c333')", output: "['1', '22', '333']", note: '0 groups → list of full matches' },
            { code: "import re\nre.findall(r'(\\w+)=\\d+', 'a=1 b=2')", output: "['a', 'b']", note: 'QUIRK: 1 group → returns ONLY group 1!' },
            { code: "import re\nre.findall(r'(\\w+)=(\\d+)', 'a=1 b=2')", output: "[('a', '1'), ('b', '2')]", note: 'QUIRK: 2+ groups → list of tuples!' },
            { code: "import re\nre.findall(r'\\d+', 'no digits')", output: '[]', note: 'Empty list [] on no match (never None)' },
          ],
        },
        {
          name: 'flags',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Optional regex flags such as re.IGNORECASE or re.DOTALL.',
          examples: [
            { code: "import re\nre.findall(r'cat|dog', 'Cat and DOG', re.IGNORECASE)", output: "['Cat', 'DOG']" },
            { code: "import re\nre.findall(r'^\\w+', 'one\\ntwo', re.MULTILINE)", output: "['one', 'two']", note: 're.MULTILINE matches ^ at each line start' },
          ],
        },
      ],
      examples: [
        {
          title: 'Use non-capturing (?:...) to keep full matches in findall()',
          code: "import re\nre.findall(r'(?:cat|dog)s?', 'one cat, two dogs')",
          output: "['cat', 'dogs']",
        },
      ],
      gotchas: [
        'Adding parentheses `(a|b)` inside `re.findall()` suddenly drops the rest of the match from the returned list! Use `(?:a|b)` for non-capturing groups, or use `re.finditer()` when you want both full matches and groups.',
      ],
    },
    {
      id: 're-finditer',
      name: 're.finditer()',
      syntax: 're.finditer(pattern, s, flags=0)',
      summary:
        'Returns a lazy iterator yielding a full re.Match object for every non-overlapping match in s. Gives you the full match (.group(0)), all capture groups, named groups, and exact positions (.start(), .end()) without findall()’s tuple quirk or memory overhead.',
      returns: 'An iterator yielding re.Match objects. Strings are IMMUTABLE — s is never modified.',
      tip: 're.finditer(r"pat", s) === JS str.matchAll(/pat/g). Always reach for finditer() when you need both match text AND positions/groups!',
      equivalent: { lang: 'js', id: 'str-match-all', label: 'str.matchAll(/.../g)' },
      args: [
        {
          name: 'pattern & s',
          type: 'str | re.Pattern, str',
          optional: false,
          desc: 'Regex pattern and string to scan from left to right.',
          examples: [
            { code: "import re\n[(m.group(), m.start()) for m in re.finditer(r'\\d+', 'x=10 y=20')]", output: "[('10', 2), ('20', 7)]" },
            { code: "import re\n[m.groupdict() for m in re.finditer(r'(?P<k>\\w+)=(?P<v>\\d+)', 'a=1 b=2')]", output: "[{'k': 'a', 'v': '1'}, {'k': 'b', 'v': '2'}]", note: 'Named groups via .groupdict()' },
            { code: "import re\nlist(re.finditer(r'\\d+', 'abc'))", output: '[]' },
          ],
        },
        {
          name: 'flags',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Optional regex flags (e.g. re.IGNORECASE, re.MULTILINE).',
          examples: [
            { code: "import re\n[m.group() for m in re.finditer(r'^\\w+', 'one\\ntwo', re.MULTILINE)]", output: "['one', 'two']" },
            { code: "import re\n[m.group() for m in re.finditer(r'py', 'Py PY', re.IGNORECASE)]", output: "['Py', 'PY']" },
          ],
        },
      ],
      examples: [
        {
          title: 'Highlight every match with custom formatting',
          code: "import re\ntext = 'Errors: 404 and 500'\n[(m.group(), m.span()) for m in re.finditer(r'\\b\\d{3}\\b', text)]",
          output: "[('404', (8, 11)), ('500', (16, 19))]",
        },
      ],
      gotchas: [
        'finditer() returns a one-shot iterator — converting it with `list(...)` or looping over it consumes it.',
      ],
    },
    {
      id: 're-split',
      name: 're.split()',
      syntax: 're.split(pattern, s, maxsplit=0, flags=0)',
      summary:
        'Splits string s wherever pattern matches — much more flexible than s.split() when delimiters vary (like commas with optional spaces, or multiple punctuation characters).',
      returns: 'A NEW list of strings. Strings are IMMUTABLE — s is never modified.',
      tip: 're.split(r"pat", s) ≈ JS s.split(/pat/), and BOTH keep capturing groups inside the returned array! Watch out for Python maxsplit vs JS limit!',
      equivalent: null,
      args: [
        {
          name: 'pattern & s',
          type: 'str | re.Pattern, str',
          optional: false,
          desc: 'Delimiter pattern and target string. If pattern contains capturing parentheses (...), the matched delimiter text is ALSO included in the result list!',
          examples: [
            { code: "import re\nre.split(r'[,;]\\s*', 'a, b;c,  d')", output: "['a', 'b', 'c', 'd']" },
            { code: "import re\nre.split(r'(,)', 'a,b,c')", output: "['a', ',', 'b', ',', 'c']", note: 'Capture group keeps the delimiters!' },
            { code: "import re\nre.split(r',', ',a,')", output: "['', 'a', '']", note: 'Leading/trailing matches produce empty strings' },
          ],
        },
        {
          name: 'maxsplit',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Maximum number of splits to perform (0 means no limit). The remainder of the string stays intact as the final element.',
          examples: [
            { code: "import re\nre.split(r'\\s+', 'a  b   c', maxsplit=1)", output: "['a', 'b   c']", note: 'Keeps the rest in the last item!' },
            { code: "import re\nre.split(r'\\s+', 'a b c', maxsplit=0)", output: "['a', 'b', 'c']" },
          ],
        },
        {
          name: 'flags',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Optional regex flags (note: pass as keyword `flags=re.I` if skipping `maxsplit`, or pass `0, re.I`).',
          examples: [
            { code: "import re\nre.split(r'and', 'one AND two and three', flags=re.IGNORECASE)", output: "['one ', ' two ', ' three']" },
            { code: "import re\nre.split(r'^---$', 'a\\n---\\nb', flags=re.MULTILINE)", output: "['a\\n', '\\nb']" },
          ],
        },
      ],
      examples: [
        {
          title: 'Tokenize math expression while keeping operators',
          code: "import re\n[tok for tok in re.split(r'\\s*([+\\-*/])\\s*', '12 + 3*4') if tok]",
          output: "['12', '+', '3', '*', '4']",
        },
      ],
      gotchas: [
        'Forgetting keyword `flags=` in `re.split(r"x", s, re.I)` accidentally passes `re.I` (integer 2!) as `maxsplit=2`! Always write `flags=re.I`.',
        'Capture groups `(...)` in the split pattern insert the captured delimiters into the returned list — use `(?:...)` if you don’t want delimiters included.',
      ],
    },
    {
      id: 're-compile',
      name: 're.compile()',
      syntax: 're.compile(pattern, flags=0)',
      summary:
        'Pre-compiles a regex pattern and flags into a reusable re.Pattern object. Great for clarity, storing flags once, calling pattern.search(s, pos, endpos) on substrings, and avoiding repeated compilation in tight loops.',
      returns: 'A NEW re.Pattern object. Strings are IMMUTABLE — compiled patterns never mutate target strings.',
      tip: 're.compile(pat, re.I) ≈ JS new RegExp(pat, "i") (or /pat/i). Unlike JS /g RegExps, Python Pattern objects are stateless and thread-safe!',
      equivalent: { lang: 'js', id: 'regexp-literal-constructor', label: '/pat/flags / new RegExp()' },
      args: [
        {
          name: 'pattern',
          type: 'str (use raw r"...")',
          optional: false,
          desc: 'Regex pattern string. Raises re.error (PatternError) immediately at compile time if the syntax is invalid.',
          examples: [
            { code: "import re\nEMAIL = re.compile(r'^[\\w.+-]+@[\\w-]+\\.[a-z]{2,}$', re.IGNORECASE)\nbool(EMAIL.fullmatch('Ada@Example.COM'))", output: 'True' },
            { code: "import re\nre.compile(r'[a')", output: 're.error: unterminated character set at position 0' },
          ],
        },
        {
          name: 'flags',
          type: 'int (re.I, re.M, re.S, re.X, re.A)',
          optional: true,
          default: '0',
          desc: 'Combine flags with |: re.IGNORECASE (I), re.MULTILINE (M), re.DOTALL (S), re.VERBOSE (X: allows whitespace & # comments in regex!), re.ASCII (A: restricts \\w/\\d/\\s to ASCII).',
          examples: [
            { code: "import re\nPAT = re.compile(r'''\n  (\\d{3})  # area code\n  -        # hyphen\n  (\\d{4})  # line number\n''', re.VERBOSE)\nPAT.search('Call 555-1234').groups()", output: "('555', '1234')", note: 're.VERBOSE lets you comment complex regexes!' },
            { code: "import re\nre.compile(r'\\w+', re.ASCII).findall('café 123')", output: "['caf', '123']", note: 're.ASCII excludes é from \\w' },
          ],
        },
      ],
      examples: [
        {
          title: 'Slice-free substring search with pos and endpos on compiled Pattern',
          code: "import re\np = re.compile(r'\\d+')\np.search('a1 b22 c333', 3, 8).group()",
          output: "'22'",
        },
      ],
      gotchas: [
        'Do NOT pass `flags=` again when calling methods on a compiled pattern (`p.search(s, re.I)`) — that passes `re.I` as `pos=2`, skipping the first 2 characters!',
        'Note that in Python, `\\d` and `\\w` match Unicode digits/letters (like `"٢"` and `"é"`) by default unless you pass `re.ASCII`.',
      ],
    },
  ],
};
