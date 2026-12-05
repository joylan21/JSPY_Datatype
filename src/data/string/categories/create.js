// JavaScript String vs Python str — creating strings, escaping, interpolation & conversion

export default {
  js: [
    {
      id: 'string-literal',
      name: "'...' / \"...\"",
      syntax: "'text'\n\"text\"\n'line1\\nline2'",
      summary:
        'Creates a primitive string directly using single or double quotes. Both quote styles work identically in JavaScript, and backslash escapes let you embed newlines, tabs, quotes, or Unicode characters.',
      returns: 'A new primitive string value. Strings in JavaScript are IMMUTABLE — once created, their characters can never be changed in place.',
      tip: "'hi' and \"hi\" work the same in both JS and Python; JS also supports \\u{1F600} braced Unicode escapes.",
      equivalent: { lang: 'python', id: 'string-literal', label: "'...' / \"...\"" },
      args: [
        {
          name: 'characters & escapes',
          type: 'text | escape sequence',
          optional: true,
          desc: 'Any characters inside matching quotes. Use \\n (newline), \\t (tab), \\\\ (backslash), \\\' or \\" (quotes), \\xHH (2-digit hex), \\uHHHH (4-digit UTF-16), or \\u{...} (any Unicode code point).',
          examples: [
            { code: "'hello'", output: "'hello'", note: 'Single quotes' },
            { code: '"It\'s fine"', output: '"It\'s fine"', note: 'Double quotes avoid escaping single apostrophes' },
            { code: "'Line 1\\nLine 2\\t!'", output: "'Line 1\\nLine 2\\t!'", note: 'Escape sequences for newline and tab' },
            { code: "'\\u{1F600}'", output: "'😀'", note: 'ES6+ braced Unicode code point escape' },
            { code: "'unterminated", output: 'SyntaxError: Invalid or unexpected token', note: 'Quotes must match and close on the same line' },
          ],
        },
      ],
      examples: [
        {
          title: 'Empty string and file paths',
          code: "const empty = '';\nconst path = 'C:\\\\Users\\\\ada';\n[empty.length, path]",
          output: "[0, 'C:\\\\Users\\\\ada']",
        },
        {
          title: 'Strings are immutable — index assignment fails silently',
          code: "let s = 'cat';\ns[0] = 'b';\ns",
          output: "'cat'",
        },
      ],
      gotchas: [
        'Single and double quotes cannot span raw newlines directly — use \\n or switch to a backtick template literal (`...`).',
        'Unlike Python, writing two string literals next to each other without + ("a" "b") is a SyntaxError in JavaScript.',
        'In strict mode ("use strict" or ES modules), trying to mutate a character like s[0] = "b" throws a TypeError instead of failing silently.',
      ],
    },
    {
      id: 'template-literal',
      name: '`...`',
      syntax: '`text`\n`hello ${expression}`\n`line 1\nline 2`',
      summary:
        'Backtick template literals support embedded ${...} JavaScript expressions, real multiline strings without \\n, and both single and double quotes inside without escaping.',
      returns: 'A new primitive string with all ${...} expressions evaluated and concatenated (unless tagged). Strings are IMMUTABLE.',
      tip: '`Hi ${name}` ≈ Python f"Hi {name}", and multiline `a\\nb` ≈ Python """a\\nb""".',
      equivalent: { lang: 'python', id: 'f-string', label: 'f"..."' },
      args: [
        {
          name: '${expression}',
          type: 'any',
          optional: true,
          desc: 'Any valid JavaScript expression inside ${...}. Its result is coerced to a string via String(result) and inserted at that position.',
          examples: [
            { code: "const name = 'Ada';\n`Hello, ${name}!`", output: "'Hello, Ada!'" },
            { code: 'const a = 3, b = 4;\n`${a} + ${b} = ${a + b}`', output: "'3 + 4 = 7'", note: 'Arbitrary expressions work inside ${...}' },
            { code: "`line 1\nline 2`", output: "'line 1\\nline 2'", note: 'Literal newlines are preserved' },
            { code: '`Use \\` and \\${x} literally`', output: "'Use ` and ${x} literally'", note: 'Escape backticks or ${ with a backslash' },
          ],
        },
      ],
      examples: [
        {
          title: 'Ternary expression inside interpolation',
          code: "const count = 1;\n`${count} ${count === 1 ? 'item' : 'items'}`",
          output: "'1 item'",
        },
        {
          title: 'Nested quotes without escaping',
          code: "`She said, \"It's ready!\"`",
          output: "'She said, \"It\\'s ready!\"'",
        },
      ],
      gotchas: [
        'Template literals use backticks (`), NOT single quotes (\') — writing \'Hi ${name}\' produces the literal text "${name}" without interpolation.',
        'Indentation inside multiline backtick strings becomes part of the string value (including leading spaces on every line).',
        'Objects without a custom toString() render as "[object Object]": `data: ${{ a: 1 }}` → "data: [object Object]". Use JSON.stringify().',
      ],
    },
    {
      id: 'string-fn',
      name: 'String(val)',
      syntax: 'String(value)',
      summary:
        'Converts any JavaScript value into a primitive string when called as a function WITHOUT `new`. It is the safest universal string converter because it handles null, undefined, and Symbols without throwing.',
      returns: 'A new primitive string representation of value. Strings are IMMUTABLE — original value is untouched.',
      tip: 'String(val) === Python str(val) — ALWAYS call String(val) without `new`.',
      equivalent: { lang: 'python', id: 'str-fn', label: 'str(val)' },
      args: [
        {
          name: 'value',
          type: 'any',
          optional: true,
          default: '""',
          desc: 'Any JavaScript value to convert to a primitive string. Calling String() with no arguments returns "".',
          examples: [
            { code: 'String(42)', output: "'42'" },
            { code: 'String(null)', output: "'null'", note: 'Safe! null.toString() would throw TypeError' },
            { code: 'String(undefined)', output: "'undefined'", note: 'Safe! undefined.toString() throws TypeError' },
            { code: "String(Symbol('id'))", output: "'Symbol(id)'", note: 'Safe! `${Symbol("id")}` throws TypeError' },
            { code: 'String([1, 2, 3])', output: "'1,2,3'", note: 'Calls Array.prototype.toString()' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe conversion in mixed arrays',
          code: '[10, true, null, undefined].map(String)',
          output: "['10', 'true', 'null', 'undefined']",
        },
        {
          title: 'typeof check confirms primitive string',
          code: 'typeof String(123)',
          output: "'string'",
        },
      ],
      gotchas: [
        'NEVER put `new` in front of String(): `new String(val)` creates an object wrapper instead of a primitive string!',
        'String({ a: 1 }) returns "[object Object]" — use JSON.stringify(obj) when you want serialized object fields.',
        'In template literals, `${Symbol("x")}` throws a TypeError, whereas `String(Symbol("x"))` succeeds.',
      ],
    },
    {
      id: 'new-string',
      name: 'new String(val)',
      syntax: 'new String(value)',
      summary:
        'Constructs a String wrapper OBJECT rather than a primitive string. Almost always an anti-pattern in modern JavaScript because wrapper objects break typeof checks, strict equality, and truthiness.',
      returns: 'A new String object wrapper (typeof is "object", NOT "string"). Strings are IMMUTABLE.',
      tip: 'Python has no wrapper trap: str("a") is always a plain str. In JS, always use String(val) without `new`.',
      equivalent: null,
      args: [
        {
          name: 'value',
          type: 'any',
          optional: true,
          default: '""',
          desc: 'Value converted to a string and wrapped inside a String object instance.',
          examples: [
            { code: "typeof new String('a')", output: "'object'", note: 'Trap! NOT "string"' },
            { code: "new String('a') === 'a'", output: 'false', note: 'Object !== primitive under strict equality' },
            { code: "new String('a') == 'a'", output: 'true', note: 'Loose == unboxes it, hiding bugs' },
            { code: "Boolean(new String(''))", output: 'true', note: 'Even an empty String object is TRUTHY!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Two String objects are never equal to each other',
          code: "new String('hi') === new String('hi')",
          output: 'false',
        },
        {
          title: 'Unwrapping back to a primitive with valueOf()',
          code: "const obj = new String('hi');\n[typeof obj, typeof obj.valueOf(), obj.valueOf() === 'hi']",
          output: "['object', 'string', true]",
        },
      ],
      gotchas: [
        'typeof new String("a") === "object" — any code checking `typeof x === "string"` will reject it!',
        'new String("") is TRUTHY in if-statements because ALL objects in JavaScript are truthy, even empty wrapper objects.',
        'new String("a") === "a" is false, and new String("a") === new String("a") is also false (different object references).',
      ],
    },
    {
      id: 'string-raw',
      name: 'String.raw',
      syntax: 'String.raw`template`\nString.raw(strings, ...substitutions)',
      summary:
        'A built-in template tag that keeps backslash escape sequences literal instead of interpreting \\n, \\t, or \\u as special characters. Ideal for Windows file paths and regular expression patterns.',
      returns: 'A new primitive raw string where backslashes are preserved as literal "\\". Still evaluates ${...} placeholders! Strings are IMMUTABLE.',
      tip: 'String.raw`C:\\new` ≈ Python r"C:\\new" — unlike Python, String.raw still interpolates ${expr}.',
      equivalent: { lang: 'python', id: 'raw-string', label: 'r"..."' },
      args: [
        {
          name: 'template',
          type: 'template literal',
          optional: false,
          desc: 'A backtick template literal tagged immediately by String.raw (with no parentheses needed). Backslashes remain literal, while ${expr} placeholders still evaluate.',
          examples: [
            { code: 'String.raw`C:\\new\\test.txt`', output: "'C:\\\\new\\\\test.txt'", note: '\\n and \\t are NOT turned into newline/tab' },
            { code: 'String.raw`\\d+\\s+\\w+`', output: "'\\\\d+\\\\s+\\\\w+'", note: 'Great for building RegExp patterns' },
            { code: 'const dir = "docs";\nString.raw`C:\\${dir}\\readme.md`', output: "'C:\\\\docs\\\\readme.md'", note: '${expr} STILL interpolates!' },
            { code: 'String.raw`bad\\`', output: 'SyntaxError: Unterminated template literal', note: 'Trailing \\ escapes the closing backtick!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Comparing normal template vs String.raw',
          code: '[`a\\nb`.length, String.raw`a\\nb`.length]',
          output: '[3, 4]',
        },
        {
          title: 'Building a dynamic RegExp cleanly',
          code: "const ext = 'js';\nnew RegExp(String.raw`\\.${ext}$`).test('app.js')",
          output: 'true',
        },
      ],
      gotchas: [
        'A raw template literal CANNOT end with an odd number of backslashes (e.g. String.raw`C:\\`), because the backslash escapes the closing backtick!',
        'Unlike Python raw strings, String.raw STILL evaluates ${...} — to keep a literal "${x}" inside String.raw, interpolate it via String.raw`${"${x}"}`.',
        'Do not call String.raw("a\\nb") like a normal function on a plain string — by then JS has already parsed the escapes.',
      ],
    },
    {
      id: 'from-char-code',
      name: 'String.fromCharCode()',
      syntax: 'String.fromCharCode(num1)\nString.fromCharCode(num1, num2, ...)',
      summary:
        'Creates a string from one or more 16-bit UTF-16 code units (0 to 65535). It works well for ASCII and Basic Multilingual Plane characters, but truncates code points above 0xFFFF — use String.fromCodePoint() for emojis.',
      returns: 'A new primitive string of the resulting UTF-16 code units. Strings are IMMUTABLE.',
      tip: 'Use String.fromCodePoint() instead for full Unicode (like Python chr()); fromCharCode() wraps modulo 65536.',
      equivalent: null,
      args: [
        {
          name: 'num1, num2, ...',
          type: 'integer (0–65535)',
          optional: true,
          desc: 'One or more numbers representing UTF-16 code units. Values outside 0–65535 are truncated to their lower 16 bits (num & 0xFFFF). Calling with no arguments returns "".',
          examples: [
            { code: 'String.fromCharCode(65, 66, 67)', output: "'ABC'" },
            { code: 'String.fromCharCode(0x2764)', output: "'❤'" },
            { code: 'String.fromCharCode(0xD83D, 0xDE00)', output: "'😀'", note: 'Needs two UTF-16 surrogates for emoji' },
            { code: 'String.fromCharCode(0x1F600)', output: "''", note: 'Trap! Truncated to 0xF600 instead of 😀' },
          ],
        },
      ],
      examples: [
        {
          title: 'Generating A–Z alphabet',
          code: 'Array.from({ length: 5 }, (_, i) => String.fromCharCode(65 + i)).join("")',
          output: "'ABCDE'",
        },
      ],
      gotchas: [
        'Passing an emoji code point like 0x1F600 to String.fromCharCode() silently corrupts it (truncates to 16 bits)! Always use String.fromCodePoint() for code points > 0xFFFF.',
        'String.fromCharCode() is a static method on String, NOT on string instances ("abc".fromCharCode is undefined).',
      ],
    },
    {
      id: 'from-code-point',
      name: 'String.fromCodePoint()',
      syntax: 'String.fromCodePoint(num1)\nString.fromCodePoint(num1, num2, ...)',
      summary:
        'Creates a string from one or more full Unicode code points (0 to 0x10FFFF), handling both ASCII and multi-byte emojis cleanly without surrogate math.',
      returns: 'A new primitive string built from the given Unicode code points. Strings are IMMUTABLE.',
      tip: 'String.fromCodePoint(n) === Python chr(n) — and JS lets you pass multiple code points in one call!',
      equivalent: { lang: 'python', id: 'chr-fn', label: 'chr()' },
      args: [
        {
          name: 'num1, num2, ...',
          type: 'integer (0–0x10FFFF)',
          optional: true,
          desc: 'One or more valid Unicode code point integers between 0 and 1,114,111 (0x10FFFF). Invalid numbers (negative, floats, > 0x10FFFF, NaN) throw a RangeError.',
          examples: [
            { code: 'String.fromCodePoint(65)', output: "'A'" },
            { code: 'String.fromCodePoint(0x1F600)', output: "'😀'", note: 'Handles full emoji code points directly' },
            { code: 'String.fromCodePoint(72, 105, 0x1F44B)', output: "'Hi👋'", note: 'Multiple code points in one call' },
            { code: 'String.fromCodePoint(0x110000)', output: 'RangeError: Invalid code point 1114112', note: 'Max is 0x10FFFF' },
            { code: 'String.fromCodePoint(-1)', output: 'RangeError: Invalid code point -1', note: 'Negatives throw RangeError' },
          ],
        },
      ],
      examples: [
        {
          title: 'Round-trip with codePointAt()',
          code: "const cp = '🚀'.codePointAt(0);\n[cp, String.fromCodePoint(cp)]",
          output: "[128640, '🚀']",
        },
      ],
      gotchas: [
        'Unlike fromCharCode() which silently wraps out-of-range numbers, fromCodePoint() throws a RangeError for negative numbers, floats (1.5), NaN, or anything > 0x10FFFF.',
        'String.fromCodePoint() accepts multiple arguments in JS, whereas Python chr() only takes a single integer.',
      ],
    },
  ],

  python: [
    {
      id: 'string-literal',
      name: "'...' / \"...\"",
      syntax: "'text'\n\"text\"\n'line1\\nline2'",
      summary:
        'Creates an immutable str using single or double quotes. Python treats both quote styles identically and supports backslash escapes for newlines, tabs, and Unicode code points.',
      returns: 'A new immutable str object. Strings in Python are IMMUTABLE — every operation returns a new str.',
      tip: "Same quote rules as JS; Python also lets you write \\N{NAME} for named Unicode characters and joins adjacent literals ('a' 'b' → 'ab').",
      equivalent: { lang: 'js', id: 'string-literal', label: "'...' / \"...\"" },
      args: [
        {
          name: 'characters & escapes',
          type: 'text | escape sequence',
          optional: true,
          desc: 'Text inside matching single or double quotes. Supports \\n, \\t, \\\\, \\\' , \\", \\xHH, \\uHHHH (4 hex digits), \\UHHHHHHHH (8 hex digits), and \\N{UNICODE NAME}.',
          examples: [
            { code: "'hello'", output: "'hello'" },
            { code: '"It\'s sunny"', output: '"It\'s sunny"', note: 'Double quotes avoid escaping apostrophe' },
            { code: "'\\U0001F600'", output: "'😀'", note: '8-digit \\U escape for code points > 0xFFFF' },
            { code: "'\\N{ROCKET}'", output: "'🚀'", note: 'Named Unicode escape' },
            { code: "'a' 'b'", output: "'ab'", note: 'Adjacent string literals concatenate automatically' },
          ],
        },
      ],
      examples: [
        {
          title: 'Splitting a long literal across lines in parentheses',
          code: "msg = (\n    'Hello, '\n    'world!'\n)\nmsg",
          output: "'Hello, world!'",
        },
        {
          title: 'Strings are immutable',
          code: "s = 'cat'\ns[0] = 'b'",
          output: "TypeError: 'str' object does not support item assignment",
        },
      ],
      gotchas: [
        'Implicit adjacent concatenation ("a" "b" → "ab") is a famous source of bugs inside lists when you forget a comma: ["a" "b"] becomes ["ab"] instead of ["a", "b"]!',
        'Note the case difference in Unicode escapes: \\u expects EXACTLY 4 hex digits (\\u0041), while \\U expects EXACTLY 8 (\\U0001F600) — Python does NOT have JS \\u{...} braces.',
      ],
    },
    {
      id: 'multiline-string',
      name: "'''...''' / \"\"\"...\"\"\"",
      syntax: "'''line 1\nline 2'''\n\"\"\"line 1\nline 2\"\"\"",
      summary:
        'Triple-quoted strings span multiple lines natively, preserving literal newlines and allowing both single and double quotes inside without escaping. Also used for Python docstrings.',
      returns: 'A new immutable str containing all characters and line breaks between the triple quotes.',
      tip: '"""...""" ≈ JS backtick `...` for multiline text (without ${...} interpolation unless prefixed with f).',
      equivalent: { lang: 'js', id: 'template-literal', label: '`...`' },
      args: [
        {
          name: 'multiline text',
          type: 'text',
          optional: true,
          desc: 'Any text spanning one or more lines. Escape sequences like \\n still work unless prefixed with r (r"""..."""). A trailing \\ prevents inserting a newline at that line break.',
          examples: [
            { code: '"""line 1\nline 2"""', output: "'line 1\\nline 2'" },
            { code: '"""\\\nno leading newline"""', output: "'no leading newline'", note: 'Backslash suppresses first newline' },
            { code: '\'\'\'She said "hi"\'\'\'', output: '\'She said "hi"\'', note: 'Inner quotes need no escaping' },
          ],
        },
      ],
      examples: [
        {
          title: 'Cleaning indentation with textwrap.dedent()',
          code: 'import textwrap\nsql = textwrap.dedent("""\\\n    SELECT *\n    FROM users\n""")\nsql',
          output: "'SELECT *\\nFROM users\\n'",
        },
      ],
      gotchas: [
        'Putting a newline right after """ includes a leading "\\n" in the string unless you escape it with """\\.',
        'Leading spaces on indented lines inside a function ARE kept as part of the string — use textwrap.dedent() to strip common indentation.',
        'A triple-quoted string cannot end directly with the same quote character unless escaped (e.g. """"hi"""" is a SyntaxError; write """"hi\\"""").',
      ],
    },
    {
      id: 'f-string',
      name: 'f"..."',
      syntax: 'f"hello {expr}"\nf"val={expr:.2f}"\nf"""multiline {expr}"""',
      summary:
        'Formatted string literals (f-strings) evaluate Python expressions inside {curly braces} at runtime. Prefix with f or F, and combine with triple quotes for multiline templates.',
      returns: 'A new immutable str with each {expr} evaluated and formatted. Never mutates referenced variables.',
      tip: 'f"Hi {name}" === JS `Hi ${name}` — note Python uses {expr} without a $ sign!',
      equivalent: { lang: 'js', id: 'template-literal', label: '`...`' },
      args: [
        {
          name: '{expression}',
          type: 'any Python expression',
          optional: true,
          desc: 'Any expression inside { }. Supports optional = debug specifier (f"{x=}"), !r/!s/!a conversions, and :format_spec (like :.2f or :>10). Double braces {{ }} produce literal { }.',
          examples: [
            { code: "name = 'Ada'\nf'Hello, {name}!'", output: "'Hello, Ada!'" },
            { code: 'x = 3.14159\nf"{x=:.2f}"', output: "'x=3.14'", note: '= prints name and value; :.2f rounds to 2 decimals' },
            { code: 'f"{{braces}} {1 + 2}"', output: "'{braces} 3'", note: 'Double braces escape literal { and }' },
            { code: 'items = ["a", "b"]\nf"first: {items[0]}"', output: "'first: a'", note: 'Python 3.12+ allows reusing same quotes inside {}' },
          ],
        },
      ],
      examples: [
        {
          title: 'Multiline f-string report',
          code: "user, score = 'Kai', 98\nf'''User: {user}\nScore: {score}/100'''",
          output: "'User: Kai\\nScore: 98/100'",
        },
        {
          title: 'Zero-padding numbers inline',
          code: "n = 7\nf'{n:04d}'",
          output: "'0007'",
        },
      ],
      gotchas: [
        'Forgetting the leading f ("Hello {name}") leaves "{name}" as plain literal text — just like using single quotes instead of backticks in JS.',
        'Literal curly braces in an f-string MUST be doubled ({{ and }}) or Python raises a SyntaxError / evaluates them as expressions.',
        'Prior to Python 3.12, reusing the outer quote style or backslashes inside { } raised a SyntaxError; Python 3.12+ lifted both restrictions.',
      ],
    },
    {
      id: 'raw-string',
      name: 'r"..."',
      syntax: 'r"C:\\new\\test"\nr\'regex\\d+\'\nrf"path\\{folder}"',
      summary:
        'Raw string literals treat backslashes (\\) as ordinary literal characters rather than escape starters. Essential for regular expressions and Windows file paths; can combine with f (rf"...") or triple quotes (r"""...""").',
      returns: 'A new immutable str preserving every backslash verbatim.',
      tip: 'r"..." ≈ JS String.raw`...` — and BOTH share the famous trailing-backslash SyntaxError trap!',
      equivalent: { lang: 'js', id: 'string-raw', label: 'String.raw' },
      args: [
        {
          name: 'raw text',
          type: 'text',
          optional: true,
          desc: 'Characters stored verbatim without processing \\n, \\t, or \\u escapes. Note that \\" or \\\' still escapes the quote during lexing while keeping the backslash in the result.',
          examples: [
            { code: "r'C:\\new\\test'", output: "'C:\\\\new\\\\test'", note: '\\n and \\t stay literal' },
            { code: "r'\\d+\\.\\d+'", output: "'\\\\d+\\\\.\\\\d+'", note: 'Clean regex patterns' },
            { code: "len(r'a\\nb')", output: '4', note: 'Four chars: a, \\, n, b' },
            { code: 'r"C:\\dir\\"', output: 'SyntaxError: unterminated string literal', note: 'Trailing \\ escapes closing quote!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Combining raw and f-string (rf"...")',
          code: "name = 'report'\nrf'C:\\docs\\{name}.txt'",
          output: "'C:\\\\docs\\\\report.txt'",
        },
        {
          title: 'Workaround for a trailing backslash',
          code: "r'C:\\dir' + '\\\\'",
          output: "'C:\\\\dir\\\\'",
        },
      ],
      gotchas: [
        'FAMOUS TRAP: A raw string CANNOT end with an odd number of backslashes! r"C:\\dir\\" is a SyntaxError because Python sees \\" as an escaped quote inside the string.',
        'Even when a quote is escaped inside a raw string (r"a\\"b"), Python keeps the backslash in the final string ("a\\\\\\"b") — use triple quotes if you just want unescaped inner quotes.',
      ],
    },
    {
      id: 'str-fn',
      name: 'str(val)',
      syntax: "str(object='')\nstr(object, encoding='utf-8', errors='strict')",
      summary:
        'Converts any Python object to its readable string representation (calling object.__str__()), or decodes a bytes-like object into str when an encoding is supplied.',
      returns: 'A new immutable str. Calling str() with no arguments returns "".',
      tip: 'str(val) === JS String(val) — both convert numbers, booleans, None/null, and collections without throwing.',
      equivalent: { lang: 'js', id: 'string-fn', label: 'String(val)' },
      args: [
        {
          name: 'object',
          type: 'any',
          optional: true,
          default: "''",
          desc: 'Any Python object to convert to str, or a bytes/bytearray object when encoding is provided.',
          examples: [
            { code: 'str(42)', output: "'42'" },
            { code: 'str(None)', output: "'None'" },
            { code: 'str([1, 2, 3])', output: "'[1, 2, 3]'" },
            { code: 'str()', output: "''", note: 'No arguments returns empty string' },
          ],
        },
        {
          name: 'encoding',
          type: 'str',
          optional: true,
          default: "'utf-8'",
          desc: 'Encoding used to decode a bytes-like object. Only valid when object is bytes/bytearray/memoryview (passing encoding with a non-bytes object raises TypeError).',
          examples: [
            { code: "str(b'hello', 'utf-8')", output: "'hello'", note: 'Decodes bytes to str' },
            { code: "str(b'caf\\xe9', 'latin-1')", output: "'café'" },
            { code: "str(123, 'utf-8')", output: 'TypeError: decoding to str: need a bytes-like object, int found', note: 'encoding requires bytes-like object' },
          ],
        },
        {
          name: 'errors',
          type: 'str',
          optional: true,
          default: "'strict'",
          desc: "Error handling scheme when decoding bytes ('strict', 'ignore', 'replace').",
          examples: [
            { code: "str(b'\\xff', 'utf-8', 'ignore')", output: "''", note: "'ignore' skips invalid bytes; 'replace' inserts U+FFFD" },
            { code: "str(b'\\xff', 'utf-8')", output: "UnicodeDecodeError: 'utf-8' codec can't decode byte 0xff in position 0: invalid start byte" },
          ],
        },
      ],
      examples: [
        {
          title: 'Converting numbers before + concatenation',
          code: "age = 30\n'Age: ' + str(age)",
          output: "'Age: 30'",
        },
      ],
      gotchas: [
        'Unlike JavaScript ("Age: " + 30), Python does NOT implicitly convert ints to str with + — "Age: " + 30 raises TypeError! Use f"Age: {30}" or str(30).',
        "Calling str(b'hi') WITHOUT encoding returns \"b'hi'\" (the literal repr of bytes), NOT 'hi'! Always pass encoding='utf-8' or call b'hi'.decode('utf-8').",
      ],
    },
    {
      id: 'repr-ascii',
      name: 'repr() / ascii()',
      syntax: 'repr(object)\nascii(object)',
      summary:
        'repr() returns an unambiguous, developer-focused string representation (often valid Python syntax with quotes and escapes visible). ascii() works like repr() but escapes every non-ASCII character using \\x, \\u, or \\U.',
      returns: 'A new immutable str showing the debug/source representation of object.',
      tip: 'str() is for end users (hides quotes); repr() is for debugging (shows quotes and \\n); JS has no exact built-in equivalent (JSON.stringify() is closest for strings).',
      equivalent: null,
      args: [
        {
          name: 'object',
          type: 'any',
          optional: false,
          desc: 'Any Python object. For strings, repr() wraps the value in quotes and reveals hidden whitespace/escapes; ascii() also escapes non-ASCII characters.',
          examples: [
            { code: "repr('hi\\n')", output: '"\'hi\\\\n\'"', note: 'Shows quotes and literal \\n' },
            { code: "repr('café')", output: '"\'café\'"', note: 'repr() keeps printable Unicode as-is' },
            { code: "ascii('café')", output: '"\'caf\\\\xe9\'"', note: 'ascii() escapes non-ASCII chars' },
            { code: "ascii('😀')", output: '"\'\\\\U0001f600\'"', note: 'Escapes emoji to \\U sequence' },
          ],
        },
      ],
      examples: [
        {
          title: 'Spotting invisible trailing whitespace with repr()',
          code: "s = 'hello \\t'\n[str(s), repr(s)]",
          output: "['hello \\t', \"'hello \\\\t'\"]",
        },
        {
          title: 'Using !r inside an f-string',
          code: "word = 'test'\nf'Got {word!r}'",
          output: "\"Got 'test'\"",
        },
      ],
      gotchas: [
        "repr('5') is \"'5'\" (with quotes inside the string!) while repr(5) is '5' — super helpful for telling strings and ints apart in logs.",
        'Interactive Python shells and print(list_of_strings) display elements using repr(), whereas print(s) directly displays str(s).',
      ],
    },
    {
      id: 'chr-fn',
      name: 'chr(code)',
      syntax: 'chr(i)',
      summary:
        'Returns the single-character string whose Unicode code point is the integer i (from 0 to 1,114,111 / 0x10FFFF). It is the inverse of ord().',
      returns: 'A new immutable 1-character str for that Unicode code point.',
      tip: 'chr(n) === JS String.fromCodePoint(n) — unlike JS, chr() only accepts one integer at a time.',
      equivalent: { lang: 'js', id: 'from-code-point', label: 'String.fromCodePoint()' },
      args: [
        {
          name: 'i',
          type: 'int (0–0x10FFFF)',
          optional: false,
          desc: 'Integer Unicode code point between 0 and 1,114,111 (0x10FFFF). Passing an out-of-range int raises ValueError; passing a non-int raises TypeError.',
          examples: [
            { code: 'chr(65)', output: "'A'" },
            { code: 'chr(0x1F600)', output: "'😀'", note: 'Works natively for emojis' },
            { code: 'chr(0x110000)', output: 'ValueError: chr() arg not in range(0x110000)' },
            { code: 'chr(-1)', output: 'ValueError: chr() arg not in range(0x110000)' },
            { code: "chr('65')", output: "TypeError: 'str' object cannot be interpreted as an integer" },
          ],
        },
      ],
      examples: [
        {
          title: 'Building A–E with chr() and comprehension',
          code: "''.join(chr(65 + i) for i in range(5))",
          output: "'ABCDE'",
        },
      ],
      gotchas: [
        'chr() only takes ONE integer argument — chr(65, 66) raises TypeError (unlike JS String.fromCodePoint(65, 66)).',
        'Out-of-range integers raise ValueError, whereas non-integers like floats or strings raise TypeError.',
      ],
    },
  ],
};
