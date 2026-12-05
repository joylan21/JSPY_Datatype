// JavaScript String vs Python str — Converting strings to/from numbers, bytes, URLs, Base64 & JSON

export default {
  js: [
    {
      id: 'number',
      name: 'Number()',
      syntax: 'Number(str)',
      summary:
        'Strictly converts an entire string to a JavaScript number (integer or float). Unlike parseInt() and parseFloat(), it rejects trailing garbage like "12px" with NaN — though it converts empty/whitespace strings to 0.',
      returns:
        'A NEW number (or NaN if the whole string is not a valid number). Strings are IMMUTABLE — never modifies the input string.',
      tip: 'Number(s) ≈ Python float(s) in strictness on trailing chars ("12px" → NaN vs ValueError), except Number("") is 0 while Python float("") raises ValueError!',
      equivalent: { lang: 'python', id: 'float', label: 'float(s)' },
      args: [
        {
          name: 'str',
          type: 'string | any',
          optional: false,
          desc: 'The string (or value) to coerce into a number. Leading/trailing whitespace is ignored; supports decimals, scientific notation, "0x" hex, "0b" binary, "0o" octal, and "Infinity".',
          examples: [
            { code: "Number('42')", output: '42' },
            { code: "Number('  -3.14  ')", output: '-3.14', note: 'Whitespace is trimmed' },
            { code: "Number('12px')", output: 'NaN', note: 'Rejects trailing non-numeric text (unlike parseInt!)' },
            { code: "Number('')\nNumber('   ')", output: '0\n0', note: 'Trap: empty/whitespace strings become 0!' },
            { code: "Number('0xff')\nNumber('0b101')", output: '255\n5', note: 'Recognizes 0x, 0b, 0o prefixes' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safely validate user numeric input (avoiding the "" → 0 trap)',
          code: "const toStrictNum = s => (s.trim() === '' ? NaN : Number(s));\n[toStrictNum(''), toStrictNum('12px'), toStrictNum('3.5')]",
          output: '[NaN, NaN, 3.5]',
        },
      ],
      gotchas: [
        'Number("") and Number("   ") return 0, NOT NaN! Always check `s.trim() !== ""` when validating form inputs.',
        'Number(null) is 0, while Number(undefined) is NaN.',
        'Never use `Number.isNaN` confusion: use `Number.isNaN(n)` (not global `isNaN(s)` which coerces strings first).',
      ],
    },
    {
      id: 'parse-int',
      name: 'parseInt()',
      syntax: 'parseInt(str)\nparseInt(str, radix)',
      summary:
        'Parses leading integer digits from a string in the specified base (2–36) and stops at the first non-digit character. Always pass `10` as the second argument for decimal numbers to avoid hex auto-detection traps.',
      returns:
        'A NEW integer number, or NaN if the first non-whitespace character cannot be parsed. Strings are IMMUTABLE.',
      tip: 'parseInt(s, 10) ≈ Python int(s, 10), but JS silently accepts trailing chars ("12px" → 12) whereas Python raises ValueError!',
      equivalent: { lang: 'python', id: 'int', label: 'int(s, base=10)' },
      args: [
        {
          name: 'str',
          type: 'string',
          optional: false,
          desc: 'Input string to parse. Leading whitespace is skipped, an optional + or - is read, and parsing stops at the first invalid digit (including decimal points).',
          examples: [
            { code: "parseInt('42', 10)", output: '42' },
            { code: "parseInt('12px', 10)", output: '12', note: 'Stops at "p" instead of failing!' },
            { code: "parseInt('3.99', 10)", output: '3', note: 'Stops at "." — truncates, does NOT round' },
            { code: "parseInt('', 10)", output: 'NaN', note: 'Empty string → NaN (unlike Number(""))' },
          ],
        },
        {
          name: 'radix',
          type: 'integer (2–36)',
          optional: true,
          default: '10 (or 16 if "0x" prefix)',
          desc: 'Number base from 2 to 36. If omitted or 0, JS uses 16 when the string starts with "0x"/"0X" and 10 otherwise. Always specify 10 explicitly for decimal.',
          examples: [
            { code: "parseInt('101', 2)", output: '5', note: 'Binary → 5' },
            { code: "parseInt('ff', 16)", output: '255', note: 'Hexadecimal → 255' },
            { code: "parseInt('08')", output: '8', note: 'Modern ES5+ treats leading 0 as base 10 (not octal)' },
            { code: "parseInt('0x10')", output: '16', note: 'Without radix, "0x" triggers hex (base 16)' },
          ],
        },
      ],
      examples: [
        {
          title: 'The famous ["1", "2", "3"].map(parseInt) bug!',
          code: "['1', '2', '3'].map(parseInt) // passes (val, index) as (str, radix)!",
          output: '[1, NaN, NaN]',
        },
        {
          title: 'Safe array parsing with arrow wrapper',
          code: "['1', '2', '3'].map(s => parseInt(s, 10))",
          output: '[1, 2, 3]',
        },
      ],
      gotchas: [
        'Never pass `parseInt` directly to `.map(parseInt)` — `.map` passes `(element, index)` so index becomes the radix (`parseInt("2", 1)` → `NaN`, `parseInt("3", 2)` → `NaN`)!',
        'Silent truncation trap: `parseInt("12px", 10)` returns `12` and `parseInt("1e5", 10)` returns `1` (stops at `"e"`!). Use `Number()` if you want strict full-string parsing.',
      ],
    },
    {
      id: 'parse-float',
      name: 'parseFloat()',
      syntax: 'parseFloat(str)',
      summary:
        'Parses a floating-point number (including decimals and scientific notation like `1.5e3`) from the start of a string, stopping at the first character that cannot belong to a float.',
      returns:
        'A NEW floating-point number, or NaN if no valid number prefix exists. Strings are IMMUTABLE.',
      tip: 'parseFloat(s) ≈ Python float(s), except JS ignores trailing non-numeric text ("3.14m" → 3.14) while Python throws ValueError!',
      equivalent: { lang: 'python', id: 'float', label: 'float(s)' },
      args: [
        {
          name: 'str',
          type: 'string',
          optional: false,
          desc: 'String to parse in base 10. Accepts optional sign, decimal point, exponent (`e`/`E`), and `Infinity` / `-Infinity`. Does NOT accept `0x`/`0b` prefixes.',
          examples: [
            { code: "parseFloat('3.14')", output: '3.14' },
            { code: "parseFloat('  -0.5rem  ')", output: '-0.5', note: 'Trims leading whitespace and ignores trailing "rem"' },
            { code: "parseFloat('1.2e3')", output: '1200', note: 'Supports scientific notation' },
            { code: "parseFloat('0xff')", output: '0', note: 'Stops at "x" — parseFloat only reads base 10!' },
            { code: "parseFloat('')", output: 'NaN' },
          ],
        },
      ],
      examples: [
        {
          title: 'Extract numeric value from CSS units',
          code: "parseFloat('1.75rem') * 16",
          output: '28',
        },
      ],
      gotchas: [
        'Unlike `Number("0xff")` (255), `parseFloat("0xff")` returns `0` because it stops at `"x"`.',
        'Like `parseInt()`, `parseFloat("12abc")` silently returns `12` instead of `NaN` — use `Number()` when validating strict input.',
      ],
    },
    {
      id: 'string-to-string',
      name: 'String() / .toString()',
      syntax: 'String(value)\nvalue.toString()',
      summary:
        'Converts any JavaScript value into a primitive string. `String(val)` works safely on EVERY value (including `null` and `undefined`), while `val.toString()` throws a TypeError on `null` or `undefined` — though numbers accept an optional base in `.toString(radix)`.',
      returns:
        'A NEW primitive string. Strings are IMMUTABLE — calling String(s) on a string simply returns the same string value.',
      tip: 'String(val) ≈ Python str(val). In JS, always prefer String(val) over val.toString() unless you need number.toString(base) like (255).toString(16).',
      equivalent: { lang: 'python', id: 'str', label: 'str(val)' },
      args: [
        {
          name: 'value',
          type: 'any',
          optional: false,
          desc: 'Any JS value to convert to a string. Note that `num.toString(radix)` also accepts a base (2–36) to format numbers as binary/hex.',
          examples: [
            { code: 'String(42)', output: "'42'" },
            { code: 'String(null)\nString(undefined)', output: "'null'\n'undefined'", note: 'String() handles null & undefined safely' },
            { code: 'null.toString()', output: 'TypeError: Cannot read properties of null (reading \'toString\')', note: '.toString() crashes on null/undefined!' },
            { code: '(255).toString(16)', output: "'ff'", note: 'Number.prototype.toString(radix) formats in base 2–36' },
            { code: 'String([1, 2, 3])', output: "'1,2,3'", note: 'Arrays join with commas; plain objects become "[object Object]"' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safely inspect Symbols (unlike template literals!)',
          code: "const sym = Symbol('id');\nString(sym)",
          output: "'Symbol(id)'",
        },
      ],
      gotchas: [
        'Template literals `` `${sym}` `` throw a TypeError on Symbols, whereas `String(sym)` safely returns `"Symbol(id)"`.',
        '`String({ a: 1 })` returns `"[object Object]"` — use `JSON.stringify(obj)` if you want readable object contents.',
      ],
    },
    {
      id: 'text-encoder-decoder',
      name: 'TextEncoder / TextDecoder',
      syntax: 'new TextEncoder().encode(str)\nnew TextDecoder(encoding).decode(bytes)',
      summary:
        'Standard Web/Node API for converting between JavaScript UTF-16 strings and raw UTF-8 byte arrays (`Uint8Array`). Always uses UTF-8 for encoding, and supports UTF-8 and legacy encodings for decoding.',
      returns:
        '`encode()` returns a NEW `Uint8Array` of UTF-8 bytes; `decode()` returns a NEW string. Strings are IMMUTABLE.',
      tip: 'new TextEncoder().encode(s) ≈ Python s.encode("utf-8"), and new TextDecoder().decode(bytes) ≈ Python b.decode("utf-8").',
      equivalent: { lang: 'python', id: 'encode-decode', label: 's.encode() / b.decode()' },
      args: [
        {
          name: 'str / bytes',
          type: 'string | Uint8Array',
          optional: false,
          desc: '`TextEncoder.encode(str)` takes a string and returns UTF-8 bytes. `TextDecoder.decode(bytes)` takes a `Uint8Array` (or `ArrayBuffer`) and returns a string.',
          examples: [
            { code: "new TextEncoder().encode('Hi 😀')", output: 'Uint8Array(7) [72, 105, 32, 240, 159, 152, 128]', note: 'ASCII = 1 byte each, 😀 = 4 UTF-8 bytes' },
            { code: "new TextDecoder().decode(new Uint8Array([72, 105]))", output: "'Hi'" },
            { code: "new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array([0xff]))", output: 'TypeError: The encoded data was not valid.', note: 'fatal: true throws TypeError instead of inserting U+FFFD' },
          ],
        },
      ],
      examples: [
        {
          title: 'Get true UTF-8 byte length (different from .length!)',
          code: "const s = 'café 😀';\n[s.length, new TextEncoder().encode(s).byteLength]",
          output: '[7, 10]',
        },
      ],
      gotchas: [
        '`TextEncoder` ONLY supports UTF-8 — passing an encoding to `new TextEncoder("latin1")` is ignored!',
        'By default, `new TextDecoder()` silently replaces invalid UTF-8 bytes with `\\uFFFD` (`fatal: false`). Pass `{ fatal: true }` if you want strict Python-style errors.',
      ],
    },
    {
      id: 'encode-decode-uri',
      name: 'encodeURIComponent() / decodeURIComponent()',
      syntax: 'encodeURIComponent(str)\ndecodeURIComponent(encodedStr)',
      summary:
        'Percent-encodes or decodes a string for safe inclusion inside a URL query parameter or path segment. Unlike `encodeURI()`, it escapes special URL delimiters like `/`, `?`, `&`, `=`, and `#`.',
      returns:
        'A NEW percent-encoded (or decoded) string. Strings are IMMUTABLE — never modifies the original string.',
      tip: 'encodeURIComponent(s) ≈ Python urllib.parse.quote(s, safe="")! Note Python’s quote() leaves "/" unescaped by default unless you pass safe="".',
      equivalent: { lang: 'python', id: 'url-quote', label: 'urllib.parse.quote() / unquote()' },
      args: [
        {
          name: 'str / encodedStr',
          type: 'string',
          optional: false,
          desc: '`encodeURIComponent` encodes everything except `A-Z a-z 0-9 - _ . ! ~ * \' ( )`. `decodeURIComponent` reverses `%XX` UTF-8 sequences.',
          examples: [
            { code: "encodeURIComponent('hello world & more?')", output: "'hello%20world%20%26%20more%3F'" },
            { code: "encodeURI('https://ex.com/a b?q=1&2')", output: "'https://ex.com/a%20b?q=1&2'", note: 'encodeURI() preserves : / ? & = for full URLs' },
            { code: "decodeURIComponent('caf%C3%A9%20%26%20tea')", output: "'café & tea'" },
            { code: "decodeURIComponent('%E0%A4%A')", output: 'URIError: URI malformed', note: 'Invalid % sequence throws URIError' },
          ],
        },
      ],
      examples: [
        {
          title: 'Build a query string safely (or use URLSearchParams)',
          code: "const q = 'JS & Python 100%';\n`/search?q=${encodeURIComponent(q)}`",
          output: "'/search?q=JS%20%26%20Python%20100%25'",
        },
      ],
      gotchas: [
        'Using `encodeURI()` on a query value like `"a&b=1"` leaves `&` and `=` unescaped and corrupts your query string — use `encodeURIComponent()` (or `URLSearchParams`) for values, and `encodeURI()` only for whole URLs.',
        'Both `encodeURIComponent()` and `decodeURIComponent()` throw `URIError` on lone UTF-16 surrogates or malformed `%` escapes.',
        '`decodeURIComponent()` does NOT turn `+` into a space (that’s `application/x-www-form-urlencoded`, handled by `URLSearchParams`).',
      ],
    },
    {
      id: 'btoa-atob',
      name: 'btoa() / atob()',
      syntax: 'btoa(binaryString)\natob(base64String)',
      summary:
        'Classic browser/Node globals that convert between an ASCII/Latin-1 string and Base64 text. IMPORTANT: `btoa()` throws an error on any character above code point 255 (like emojis or accented non-Latin-1 text) unless you encode to UTF-8 bytes first!',
      returns:
        'A NEW Base64-encoded string (`btoa`) or decoded Latin-1 string (`atob`). Strings are IMMUTABLE.',
      tip: 'btoa/atob ≈ Python base64.b64encode() / b64decode(), except Python operates strictly on bytes (`b"..."`) so it never fools you into thinking Unicode strings work directly!',
      equivalent: { lang: 'python', id: 'base64', label: 'base64.b64encode() / b64decode()' },
      args: [
        {
          name: 'binaryString / base64String',
          type: 'string',
          optional: false,
          desc: '`btoa` requires every char code ≤ 255 (0xFF). `atob` expects valid Base64 characters (whitespace is ignored).',
          examples: [
            { code: "btoa('hello')", output: "'aGVsbG8='" },
            { code: "atob('aGVsbG8=')", output: "'hello'" },
            { code: "btoa('😀')", output: 'InvalidCharacterError: The string to be encoded contains characters outside of the Latin1 range.', note: 'Throws on Unicode > U+00FF!' },
            { code: "atob('not valid!')", output: 'InvalidCharacterError: The string to be decoded is not correctly encoded.' },
          ],
        },
      ],
      examples: [
        {
          title: 'Unicode-safe Base64 encode/decode via TextEncoder + TextDecoder',
          code: "const bytes = new TextEncoder().encode('Hi 😀');\nconst b64 = btoa(String.fromCodePoint(...bytes));\nconst back = new TextDecoder().decode(Uint8Array.from(atob(b64), c => c.charCodeAt(0)));\n[b64, back]",
          output: "['SGkg8J+YgA==', 'Hi 😀']",
        },
      ],
      gotchas: [
        'Passing emojis, CJK, or `"€"` directly to `btoa()` throws `DOMException: InvalidCharacterError`! Always convert to UTF-8 bytes with `TextEncoder` first (or use `Buffer.from(s).toString("base64")` in Node).',
        'Remember the names: `btoa` = Binary-to-ASCII (encode to Base64), `atob` = ASCII-to-Binary (decode from Base64).',
      ],
    },
    {
      id: 'json-parse-stringify',
      name: 'JSON.parse() / JSON.stringify()',
      syntax: 'JSON.parse(jsonStr)\nJSON.stringify(value)\nJSON.stringify(value, replacer, space)',
      summary:
        'Converts between JSON-formatted strings and JavaScript values (objects, arrays, strings, numbers, booleans, null). Strings in JSON MUST use double quotes (`"..."`).',
      returns:
        '`JSON.parse()` returns a NEW JS value; `JSON.stringify()` returns a NEW JSON string (or `undefined` for standalone functions/`undefined`). Strings are IMMUTABLE.',
      tip: 'JSON.parse(s) === Python json.loads(s), and JSON.stringify(x) === Python json.dumps(x) (note Python escapes non-ASCII by default while JS keeps UTF-8 characters like "😀" intact!).',
      equivalent: { lang: 'python', id: 'json', label: 'json.loads() / json.dumps()' },
      args: [
        {
          name: 'jsonStr / value',
          type: 'string | any',
          optional: false,
          desc: '`JSON.parse()` parses valid JSON text. `JSON.stringify()` serializes a JS value; optional `replacer` filters keys and `space` pretty-prints.',
          examples: [
            { code: 'JSON.parse(\'{"name":"Ada","age":36}\')', output: "{ name: 'Ada', age: 36 }" },
            { code: "JSON.stringify({ name: 'Ada', emoji: '😀' })", output: '\'{"name":"Ada","emoji":"😀"}\'' },
            { code: "JSON.stringify({ a: 1, b: 2 }, null, 2)", output: "'{\\n  \"a\": 1,\\n  \"b\": 2\\n}'", note: 'Pretty-print with 2-space indent' },
            { code: "JSON.parse(\"{'a': 1}\")", output: 'SyntaxError: Expected property name or \'}\' in JSON', note: 'Single quotes are invalid in JSON!' },
          ],
        },
      ],
      examples: [
        {
          title: 'JSON.stringify drops undefined object properties & converts NaN/Infinity to null',
          code: 'JSON.stringify({ a: 1, b: undefined, c: NaN, d: Infinity })',
          output: '\'{"a":1,"c":null,"d":null}\'',
        },
      ],
      gotchas: [
        'JSON is NOT JavaScript object syntax: trailing commas, comments, and single-quoted strings throw `SyntaxError` in `JSON.parse()`.',
        '`JSON.stringify()` silently omits `undefined`, function, and Symbol properties, turns `NaN`/`Infinity` into `null`, and throws `TypeError` on `BigInt` or circular references.',
      ],
    },
  ],
  python: [
    {
      id: 'int',
      name: 'int()',
      syntax: 'int(s)\nint(s, base=10)',
      summary:
        'Strictly converts a string (or number) to an integer. Unlike JS `parseInt()`, Python’s `int()` rejects trailing characters like `"12px"` AND decimal strings like `"3.14"` with a `ValueError`.',
      returns:
        'A NEW arbitrary-precision `int`. Strings are IMMUTABLE — never modifies the input string.',
      tip: 'int(s, 10) ≈ JS parseInt(s, 10), but Python is strict (raises ValueError on "12px" or "3.14") and has unlimited integer precision!',
      equivalent: { lang: 'js', id: 'parse-int', label: 'parseInt(s, radix)' },
      args: [
        {
          name: 's',
          type: 'str',
          optional: false,
          desc: 'String representing a whole number (with optional whitespace, `+`/`-`, and underscores like `"1_000"`). Passing a float-formatted string like `"3.14"` raises `ValueError`.',
          examples: [
            { code: "int('42')", output: '42' },
            { code: "int('  -1_000  ')", output: '-1000', note: 'Trims whitespace and allows _ separators' },
            { code: "int('12px')", output: "ValueError: invalid literal for int() with base 10: '12px'", note: 'Strict — rejects trailing text!' },
            { code: "int('3.14')", output: "ValueError: invalid literal for int() with base 10: '3.14'", note: 'Use int(float("3.14")) for decimal strings' },
          ],
        },
        {
          name: 'base',
          type: 'int (0 or 2–36)',
          optional: true,
          default: '10',
          desc: 'Number base from 2 to 36, or `0` to auto-detect `0b`/`0o`/`0x` prefixes from the string itself.',
          examples: [
            { code: "int('ff', 16)", output: '255' },
            { code: "int('101', 2)", output: '5' },
            { code: "int('0xff', 0)", output: '255', note: 'base=0 auto-detects 0x, 0b, 0o prefixes' },
            { code: "int('08')", output: '8', note: 'Leading zeros are valid in base 10' },
          ],
        },
      ],
      examples: [
        {
          title: 'Parse a decimal string to an int safely',
          code: "int(float('3.99'))",
          output: '3',
        },
      ],
      gotchas: [
        '`int("3.14")` raises `ValueError`, even though `int(3.14)` works and returns `3`! Convert via `int(float(s))` if the string contains a decimal point.',
        'Python `int` has NO 53-bit limit like JS `Number` — `int("9" * 50)` works with exact precision.',
      ],
    },
    {
      id: 'float',
      name: 'float()',
      syntax: 'float(s)',
      summary:
        'Strictly converts a string (or number) to an IEEE-754 floating-point number. Rejects any trailing non-numeric characters with `ValueError`, while accepting scientific notation, `"inf"`, and `"nan"`.',
      returns:
        'A NEW `float`. Strings are IMMUTABLE — never modifies the input string.',
      tip: 'float(s) ≈ JS parseFloat(s) / Number(s), except Python raises ValueError on BOTH "" and "3.14px" instead of returning 0 or 3.14.',
      equivalent: { lang: 'js', id: 'parse-float', label: 'parseFloat(s)' },
      args: [
        {
          name: 's',
          type: 'str',
          optional: false,
          desc: 'String containing a decimal or scientific-notation number, `"inf"`/`"-inf"`, or `"nan"` (case-insensitive). Leading/trailing whitespace and `_` digit separators are allowed.',
          examples: [
            { code: "float('3.14')", output: '3.14' },
            { code: "float('  1e-3  ')", output: '0.001' },
            { code: "float('inf')", output: 'inf' },
            { code: "float('3.14abc')", output: "ValueError: could not convert string to float: '3.14abc'", note: 'Rejects trailing chars!' },
            { code: "float('')", output: "ValueError: could not convert string to float: ''", note: 'Empty string raises ValueError (unlike JS Number(""))' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe float parsing helper without crashing',
          code: "def parse_float(s, default=None):\n    try:\n        return float(s)\n    except ValueError:\n        return default\n\n[parse_float('12.5'), parse_float('12px')]",
          output: '[12.5, None]',
        },
      ],
      gotchas: [
        '`float("nan")` creates a `nan` value where `float("nan") == float("nan")` is `False` — check with `math.isnan(x)`.',
        'Python 3.6+ allows underscores in numeric strings (`float("1_000.5")` → `1000.5`), whereas JS `Number("1_000")` returns `NaN`!',
      ],
    },
    {
      id: 'str',
      name: 'str()',
      syntax: 'str(obj)\nstr(bytes_obj, encoding=\'utf-8\', errors=\'strict\')',
      summary:
        'Converts any Python object into its human-readable string representation (via `__str__`). Unlike JS `String(bytes)`, passing a `bytes` object without `encoding` produces `"b\'...\'"` instead of decoding it!',
      returns:
        'A NEW `str`. Strings are IMMUTABLE — calling `str(s)` on a `str` returns it unchanged.',
      tip: 'str(val) === JS String(val), and handles None → "None" safely just like JS String(null) → "null".',
      equivalent: { lang: 'js', id: 'string-to-string', label: 'String(val)' },
      args: [
        {
          name: 'obj',
          type: 'any',
          optional: false,
          desc: 'Any Python object (int, float, bool, None, list, dict, custom object). If `bytes` is passed with `encoding`, it decodes those bytes.',
          examples: [
            { code: 'str(42)', output: "'42'" },
            { code: 'str(None)', output: "'None'" },
            { code: 'str([1, 2, 3])', output: "'[1, 2, 3]'", note: 'Lists keep brackets (unlike JS String([1,2,3]) → "1,2,3")' },
            { code: "str(b'hello')", output: '"b\'hello\'"', note: 'Trap: without encoding, str(bytes) includes b\'...\'!' },
            { code: "str(b'hello', 'utf-8')", output: "'hello'", note: 'With encoding, decodes bytes to str' },
          ],
        },
      ],
      examples: [
        {
          title: 'str() vs JS String() on booleans and dicts',
          code: "[str(True), str({'a': 1})]",
          output: "['True', \"{'a': 1}\"]",
        },
      ],
      gotchas: [
        'Classic Python 3 bug: calling `str(b"hi")` WITHOUT an encoding returns `"b\'hi\'"` (a 5-character string starting with `b`) instead of `"hi"`! Always use `b.decode("utf-8")` or `str(b, "utf-8")`.',
      ],
    },
    {
      id: 'repr',
      name: 'repr()',
      syntax: 'repr(obj)',
      summary:
        'Returns the official, unambiguous developer/debugging string representation of an object (via `__repr__`). For strings, `repr(s)` wraps the string in quotes and escapes invisible characters like `\\n`, `\\t`, and lone surrogates.',
      returns:
        'A NEW `str` showing how the value looks as Python code. Strings are IMMUTABLE.',
      tip: 'JS has no built-in repr(), though `JSON.stringify(s)` gives a similar quoted/escaped view for strings (and `f"{x!r}"` in Python calls `repr(x)`!).',
      equivalent: null,
      args: [
        {
          name: 'obj',
          type: 'any',
          optional: false,
          desc: 'Any Python object whose debug representation you want to inspect.',
          examples: [
            { code: "repr('hello\\nworld')", output: '"\'hello\\\\nworld\'"', note: 'Shows quotes and literal \\n instead of a newline' },
            { code: "repr(42) == repr('42')", output: 'False', note: '42 → "42", while \'42\' → "\'42\'" — distinguishes types!' },
            { code: "repr('café  ')", output: '"\'café  \'"', note: 'Makes trailing spaces immediately visible!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Spot hidden whitespace or tabs in f-strings with !r',
          code: "name = 'Ada\\t '\nf'got {name!r}'",
          output: '"got \'Ada\\\\t \'"',
        },
      ],
      gotchas: [
        'Do NOT confuse `repr(s)` with `JSON.stringify(s)`: `repr()` uses single quotes by default and Python syntax (`True`, `None`), which is NOT valid JSON!',
      ],
    },
    {
      id: 'encode-decode',
      name: 's.encode() / b.decode()',
      syntax: "s.encode(encoding='utf-8', errors='strict')\nb.decode(encoding='utf-8', errors='strict')",
      summary:
        'Converts between Python Unicode text (`str`) and raw binary byte sequences (`bytes`). In Python 3, `str` and `bytes` are strictly separate types — you cannot concatenate or compare them without encoding/decoding.',
      returns:
        '`s.encode()` returns a NEW `bytes` object; `b.decode()` returns a NEW `str`. Both types are IMMUTABLE.',
      tip: 's.encode("utf-8") ≈ JS new TextEncoder().encode(s), and b.decode("utf-8") ≈ JS new TextDecoder().decode(bytes).',
      equivalent: { lang: 'js', id: 'text-encoder-decoder', label: 'TextEncoder / TextDecoder' },
      args: [
        {
          name: 'encoding',
          type: 'str',
          optional: true,
          default: "'utf-8'",
          desc: 'Codec name such as `"utf-8"`, `"ascii"`, `"latin-1"`, `"utf-16"`. Unlike JS `TextEncoder`, Python supports dozens of encodings for both encode and decode.',
          examples: [
            { code: "'Hi 😀'.encode('utf-8')", output: "b'Hi \\xf0\\x9f\\x98\\x80'" },
            { code: "b'Hi \\xf0\\x9f\\x98\\x80'.decode('utf-8')", output: "'Hi 😀'" },
            { code: "'café'.encode('ascii')", output: "UnicodeEncodeError: 'ascii' codec can't encode character '\\xe9' in position 3", note: 'strict raises on unencodable chars' },
          ],
        },
        {
          name: 'errors',
          type: "'strict' | 'ignore' | 'replace' | 'backslashreplace'",
          optional: true,
          default: "'strict'",
          desc: 'Error handler when bytes or characters cannot be converted. `"strict"` raises an error; `"replace"` inserts `?` (encode) or `\\uFFFD` (decode).',
          examples: [
            { code: "'café'.encode('ascii', errors='replace')", output: "b'caf?'" },
            { code: "b'hi\\xff'.decode('utf-8', errors='replace')", output: "'hi\uFFFD'", note: 'Inserts U+FFFD replacement char' },
            { code: "'café'.encode('ascii', errors='ignore')", output: "b'caf'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Repair lone UTF-16 surrogates in Python',
          code: "broken = 'a\\ud800b'\nbroken.encode('utf-8', errors='replace').decode('utf-8')",
          output: "'a\uFFFDb'",
        },
      ],
      gotchas: [
        'Python `errors="strict"` is the default (throws `UnicodeDecodeError` on bad bytes), whereas JS `TextDecoder()` defaults to `fatal: false` (silently inserts `\\uFFFD`).',
        'Python `len("😀")` is `1` (code points), while `len("😀".encode("utf-8"))` is `4` (UTF-8 bytes), and JS `"😀".length` is `2` (UTF-16 code units)!',
      ],
    },
    {
      id: 'url-quote',
      name: 'urllib.parse.quote() / unquote()',
      syntax: "urllib.parse.quote(s, safe='/', encoding='utf-8')\nurllib.parse.unquote(s, encoding='utf-8')",
      summary:
        'Percent-encodes or decodes strings for URLs using the `urllib.parse` standard-library module. By default `quote()` leaves `/` unescaped (`safe="/"`); pass `safe=""` to match JS `encodeURIComponent()`.',
      returns:
        'A NEW percent-encoded or decoded `str`. Strings are IMMUTABLE.',
      tip: 'urllib.parse.quote(s, safe="") === JS encodeURIComponent(s)! Use quote_plus() / unquote_plus() when spaces should become "+".',
      equivalent: { lang: 'js', id: 'encode-decode-uri', label: 'encodeURIComponent() / decodeURIComponent()' },
      args: [
        {
          name: 's',
          type: 'str | bytes',
          optional: false,
          desc: 'String to percent-encode (`quote`) or percent-decode (`unquote`).',
          examples: [
            { code: "import urllib.parse\nurllib.parse.quote('hello world & more?')", output: "'hello%20world%20%26%20more%3F'" },
            { code: "urllib.parse.quote('a/b')", output: "'a/b'", note: 'Default safe="/" leaves slash unescaped!' },
            { code: "urllib.parse.quote('a/b', safe='')", output: "'a%2Fb'", note: 'safe="" escapes "/" just like encodeURIComponent()' },
            { code: "urllib.parse.unquote('caf%C3%A9%20%26%20tea')", output: "'café & tea'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Query string encoding with quote_plus() or urlencode()',
          code: "import urllib.parse\nurllib.parse.urlencode({'q': 'JS & Python', 'page': 1})",
          output: "'q=JS+%26+Python&page=1'",
        },
      ],
      gotchas: [
        'Forgetting `safe=""` in `urllib.parse.quote(val)` leaves `/` unescaped — dangerous if `val` is inserted as a single path segment or URL parameter!',
        'Unlike JS `decodeURIComponent("%E0%A4%A")` which throws `URIError`, Python `unquote()` silently replaces invalid UTF-8 sequences with `\\uFFFD` (`errors="replace"` by default).',
      ],
    },
    {
      id: 'base64',
      name: 'base64.b64encode() / b64decode()',
      syntax: 'base64.b64encode(s_bytes)\nbase64.b64decode(b64_bytes_or_str)',
      summary:
        'Encodes and decodes binary data (`bytes`) using Base64 from Python’s `base64` standard-library module. Because `b64encode()` requires `bytes`, you must `.encode("utf-8")` a `str` first — avoiding JS `btoa()`’s Unicode trap.',
      returns:
        'A NEW `bytes` object (call `.decode("ascii")` to get a `str` after encoding, or `.decode("utf-8")` after decoding text). Strings and bytes are IMMUTABLE.',
      tip: 'base64.b64encode(s.encode("utf-8")).decode("ascii") replaces JS’s btoa() + TextEncoder dance, and works cleanly on emojis out of the box!',
      equivalent: { lang: 'js', id: 'btoa-atob', label: 'btoa() / atob()' },
      args: [
        {
          name: 's_bytes / b64_bytes_or_str',
          type: 'bytes | str (decode only)',
          optional: false,
          desc: '`b64encode()` requires a bytes-like object (`TypeError` on `str`). `b64decode()` accepts `bytes` or an ASCII `str` and returns `bytes`.',
          examples: [
            { code: "import base64\nbase64.b64encode(b'hello')", output: "b'aGVsbG8='" },
            { code: "base64.b64decode('aGVsbG8=')", output: "b'hello'" },
            { code: "base64.b64encode('Hi 😀'.encode('utf-8')).decode('ascii')", output: "'SGkg8J+YgA=='", note: 'Cleanly encodes UTF-8 emojis' },
            { code: "base64.b64encode('hello')", output: "TypeError: a bytes-like object is required, not 'str'", note: 'Must encode str to bytes first!' },
          ],
        },
      ],
      examples: [
        {
          title: 'URL-safe Base64 (replaces + and / with - and _)',
          code: "import base64\nbase64.urlsafe_b64encode(b'>>??').decode('ascii')",
          output: "'Pj4_Pw=='",
        },
      ],
      gotchas: [
        'Passing a plain `str` to `base64.b64encode("hello")` raises `TypeError` — encode it to `bytes` first (`"hello".encode("utf-8")`).',
        '`b64decode()` returns `bytes`, NOT `str` — remember `.decode("utf-8")` if the payload is text.',
        'By default `b64decode()` silently ignores non-Base64 characters unless you pass `validate=True`!',
      ],
    },
    {
      id: 'json',
      name: 'json.loads() / json.dumps()',
      syntax: 'json.loads(s)\njson.dumps(obj, *, indent=None, ensure_ascii=True)',
      summary:
        'Parses a JSON string into Python objects (`loads` = "load string") or serializes Python objects into a JSON string (`dumps` = "dump string"). By default `json.dumps()` escapes non-ASCII characters like emojis as `\\uXXXX` unless `ensure_ascii=False`.',
      returns:
        '`json.loads()` returns a NEW Python object (`dict`, `list`, `str`, `int`, `float`, `bool`, `None`); `json.dumps()` returns a NEW JSON `str`. Strings are IMMUTABLE.',
      tip: 'json.loads(s) === JS JSON.parse(s), and json.dumps(obj, ensure_ascii=False) === JS JSON.stringify(obj).',
      equivalent: { lang: 'js', id: 'json-parse-stringify', label: 'JSON.parse() / JSON.stringify()' },
      args: [
        {
          name: 's / obj',
          type: 'str | any',
          optional: false,
          desc: '`json.loads(s)` parses valid JSON (`str` or `bytes`). `json.dumps(obj)` serializes `dict`, `list`, `tuple` (becomes JSON array), `str`, `int`, `float`, `bool`, `None`.',
          examples: [
            { code: 'import json\njson.loads(\'{"name": "Ada", "ok": true}\')', output: "{'name': 'Ada', 'ok': True}" },
            { code: "json.dumps({'name': 'Ada', 'emoji': '😀'})", output: '\'{"name": "Ada", "emoji": "\\\\ud83d\\\\ude00"}\'', note: 'Default ensure_ascii=True escapes non-ASCII!' },
            { code: "json.dumps({'name': 'Ada', 'emoji': '😀'}, ensure_ascii=False)", output: '\'{"name": "Ada", "emoji": "😀"}\'', note: 'Keep UTF-8 characters readable' },
            { code: "json.loads(\"{'a': 1}\")", output: 'json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes', note: 'Single quotes are invalid JSON' },
          ],
        },
      ],
      examples: [
        {
          title: 'Pretty-print JSON with sorted keys',
          code: "import json\nprint(json.dumps({'b': 2, 'a': 1}, indent=2, sort_keys=True))",
          output: '{\n  "a": 1,\n  "b": 2\n}',
        },
      ],
      gotchas: [
        'Remember the `"s"` in `loads()` / `dumps()` stands for **string** (vs `json.load(file)` / `json.dump(obj, file)` for file objects).',
        '`json.dumps()` defaults to `ensure_ascii=True`, turning `"café"` into `"caf\\u00e9"` — pass `ensure_ascii=False` for readable UTF-8 output.',
        'Python `json.dumps()` converts `tuple` to a JSON array and allows `NaN`/`Infinity` by default (non-standard JSON!) unless you pass `allow_nan=False`.',
      ],
    },
  ],
};
