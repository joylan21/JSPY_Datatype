// JavaScript String vs Python str — trimming, prefix/suffix removal, padding & repetition

export default {
  js: [
    {
      id: 'trim',
      name: 'trim()',
      syntax: 'str.trim()',
      summary:
        'Removes whitespace characters (spaces, tabs, newlines, non-breaking spaces) from BOTH ends of the string. Unlike Python s.strip(chars), JS trim() does not accept a custom character list.',
      returns: 'A NEW primitive string with leading and trailing whitespace removed. Strings are IMMUTABLE — original string is untouched.',
      tip: 'str.trim() === Python s.strip() for whitespace; if you want to strip custom characters in JS, use regex like s.replace(/^x+|x+$/g, "").',
      equivalent: { lang: 'python', id: 'strip', label: 's.strip()' },
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Passing an argument is silently ignored — it still strips whitespace only.',
          examples: [
            { code: "'  hello world  '.trim()", output: "'hello world'" },
            { code: "'\\t\\n hi \\r\\n'.trim()", output: "'hi'", note: 'Strips tabs, newlines, CR, and spaces' },
            { code: "'\\u00A0hi\\u2003'.trim()", output: "'hi'", note: 'Strips Unicode whitespace (NBSP, em-space)' },
            { code: "'a  b'.trim()", output: "'a  b'", note: 'Inner whitespace is never touched' },
          ],
        },
      ],
      examples: [
        {
          title: 'Checking if input is blank after trimming',
          code: "const input = '   \\n  ';\ninput.trim() === ''",
          output: 'true',
        },
        {
          title: 'Passing an argument does NOT strip that character (common mistake)',
          code: "'xxhelloxx'.trim('x')",
          output: "'xxhelloxx'",
        },
      ],
      gotchas: [
        'JS trim() takes NO arguments — writing "xxhelloxx".trim("x") silently ignores "x" and returns "xxhelloxx"! (Unlike Python "xxhelloxx".strip("x") → "hello".)',
        'trim() only removes whitespace at the start and end; spaces in the middle of the string remain.',
      ],
    },
    {
      id: 'trim-start',
      name: 'trimStart()',
      syntax: 'str.trimStart()\nstr.trimLeft()',
      summary:
        'Removes whitespace only from the beginning (left/start) of the string, leaving any trailing whitespace intact. trimLeft() is an older alias for the exact same method.',
      returns: 'A NEW primitive string with leading whitespace removed. Strings are IMMUTABLE.',
      tip: 'str.trimStart() === Python s.lstrip() (for whitespace). Prefer trimStart() over the legacy alias trimLeft().',
      equivalent: { lang: 'python', id: 'lstrip', label: 's.lstrip()' },
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Strips all leading whitespace characters (spaces, tabs, newlines, Unicode whitespace).',
          examples: [
            { code: "'   hello   '.trimStart()", output: "'hello   '", note: 'Trailing spaces remain' },
            { code: "'\\n\\ttext'.trimStart()", output: "'text'" },
            { code: "'   '.trimStart()", output: "''" },
            { code: "'  hi  '.trimLeft()", output: "'hi  '", note: 'trimLeft() is an alias for trimStart()' },
          ],
        },
      ],
      examples: [
        {
          title: 'Keeping right-side padding while cleaning left indent',
          code: "'   item: '.trimStart()",
          output: "'item: '",
        },
      ],
      gotchas: [
        'Like trim(), trimStart() takes no character argument — to remove an exact prefix like "https://", check startsWith() + slice() or use replace().',
        'Prefer trimStart() over trimLeft() in modern code so it pairs consistently with padStart().',
      ],
    },
    {
      id: 'trim-end',
      name: 'trimEnd()',
      syntax: 'str.trimEnd()\nstr.trimRight()',
      summary:
        'Removes whitespace only from the end (right/trailing side) of the string, leaving leading indentation untouched. trimRight() is a legacy alias for the same method.',
      returns: 'A NEW primitive string with trailing whitespace removed. Strings are IMMUTABLE.',
      tip: 'str.trimEnd() === Python s.rstrip() (for whitespace). Prefer trimEnd() over trimRight().',
      equivalent: { lang: 'python', id: 'rstrip', label: 's.rstrip()' },
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Strips all trailing whitespace characters.',
          examples: [
            { code: "'   hello   '.trimEnd()", output: "'   hello'", note: 'Leading spaces remain' },
            { code: "'line\\n\\n'.trimEnd()", output: "'line'" },
            { code: "'  hi  '.trimRight()", output: "'  hi'", note: 'trimRight() is an alias for trimEnd()' },
          ],
        },
      ],
      examples: [
        {
          title: 'Cleaning trailing spaces on each line while keeping indentation',
          code: "'  indented   '.trimEnd()",
          output: "'  indented'",
        },
      ],
      gotchas: [
        'Does NOT accept a character argument (unlike Python rstrip("\\n") or rstrip("/")).',
        'Prefer trimEnd() over trimRight() for consistency with padEnd().',
      ],
    },
    {
      id: 'pad-start',
      name: 'padStart()',
      syntax: 'str.padStart(targetLength)\nstr.padStart(targetLength, padString)',
      summary:
        'Pads the beginning of the string with padString (repeated or truncated as needed) until the result reaches targetLength. If the string is already ≥ targetLength, it returns the string unchanged.',
      returns: 'A NEW primitive string of at least targetLength UTF-16 code units. Strings are IMMUTABLE.',
      tip: 'str.padStart(w, ch) ≈ Python s.rjust(w, ch) — JS allows multi-char padString (Python requires 1 char), and JS padStart does NOT keep +/- signs in front like Python zfill()!',
      equivalent: { lang: 'python', id: 'rjust', label: 's.rjust()' },
      args: [
        {
          name: 'targetLength',
          type: 'integer',
          optional: false,
          desc: 'Desired final length (in UTF-16 code units). If ≤ str.length (or negative), the original string is returned unchanged.',
          examples: [
            { code: "'5'.padStart(3, '0')", output: "'005'" },
            { code: "'hello'.padStart(2, '0')", output: "'hello'", note: 'Never truncates original string!' },
            { code: "'hi'.padStart(-1, '0')", output: "'hi'", note: 'Negative targetLength returns original' },
          ],
        },
        {
          name: 'padString',
          type: 'string',
          optional: true,
          default: "' '",
          desc: 'String used to pad the start. Defaults to a single space " ". Repeated and truncated if needed; passing "" returns str unchanged.',
          examples: [
            { code: "'42'.padStart(5)", output: "'   42'", note: 'Default padString is space' },
            { code: "'x'.padStart(4, 'abc')", output: "'abcx'", note: 'Multi-char padString works!' },
            { code: "'x'.padStart(3, 'abc')", output: "'abx'", note: 'Truncates padString from the right to fit' },
            { code: "'hi'.padStart(5, '')", output: "'hi'", note: 'Empty padString cannot pad → returns original' },
          ],
        },
      ],
      examples: [
        {
          title: 'Formatting zero-padded dates/times',
          code: "const m = String(4).padStart(2, '0'), d = String(9).padStart(2, '0');\n`2026-${m}-${d}`",
          output: "'2026-04-09'",
        },
        {
          title: 'Masking all but the last 4 digits of a card',
          code: "'4111111111114242'.slice(-4).padStart(16, '*')",
          output: "'************4242'",
        },
      ],
      gotchas: [
        'SIGN TRAP: "-5".padStart(4, "0") produces "00-5" (NOT "-005" like Python "-5".zfill(4))!',
        'targetLength counts UTF-16 code units, so padding strings containing emojis ("😀".length === 2) can produce visually shorter output than expected.',
      ],
    },
    {
      id: 'pad-end',
      name: 'padEnd()',
      syntax: 'str.padEnd(targetLength)\nstr.padEnd(targetLength, padString)',
      summary:
        'Pads the end of the string with padString (repeated or truncated if needed) until the result reaches targetLength. Ideal for aligning text columns on the left.',
      returns: 'A NEW primitive string of at least targetLength UTF-16 code units. Strings are IMMUTABLE.',
      tip: 'str.padEnd(w, ch) ≈ Python s.ljust(w, ch) — JS allows multi-character padString whereas Python ljust() restricts fillchar to length 1.',
      equivalent: { lang: 'python', id: 'ljust', label: 's.ljust()' },
      args: [
        {
          name: 'targetLength',
          type: 'integer',
          optional: false,
          desc: 'Desired minimum length of the resulting string. If ≤ str.length, returns str as-is.',
          examples: [
            { code: "'hi'.padEnd(5, '.')", output: "'hi...'" },
            { code: "'hello'.padEnd(3, '.')", output: "'hello'", note: 'Original string is never shortened' },
          ],
        },
        {
          name: 'padString',
          type: 'string',
          optional: true,
          default: "' '",
          desc: 'String to append repeatedly until targetLength is reached. Defaults to " ".',
          examples: [
            { code: "'Name'.padEnd(8)", output: "'Name    '", note: 'Default is space' },
            { code: "'hi'.padEnd(5, '.-')", output: "'hi.-.'", note: 'Truncates multi-char padString to exact length' },
            { code: "'hi'.padEnd(5, '')", output: "'hi'", note: 'Empty padString does nothing' },
          ],
        },
      ],
      examples: [
        {
          title: 'Aligning console labels',
          code: "['CPU'.padEnd(6) + '40%', 'RAM'.padEnd(6) + '75%'].join('\\n')",
          output: "'CPU   40%\\nRAM   75%'",
        },
      ],
      gotchas: [
        'Forgetting that targetLength is the TOTAL final length (not the number of pad characters to add!) — "hi".padEnd(5, ".") adds 3 dots, not 5.',
      ],
    },
    {
      id: 'repeat',
      name: 'repeat()',
      syntax: 'str.repeat(count)',
      summary:
        'Builds a new string by repeating str count times back-to-back. Throws a RangeError if count is negative or Infinity.',
      returns: 'A NEW primitive string containing count copies of str. Strings are IMMUTABLE.',
      tip: 'str.repeat(n) === Python s * n — except JS throws RangeError for negative n while Python "ab" * -1 quietly returns ""!',
      equivalent: { lang: 'python', id: 'repeat-mul', label: 's * n' },
      args: [
        {
          name: 'count',
          type: 'integer ≥ 0',
          optional: false,
          desc: 'Number of repetitions (0 to Infinity exclusive). Non-integers are truncated toward zero (2.9 → 2); count = 0 returns ""; negative or Infinity throws RangeError.',
          examples: [
            { code: "'ha'.repeat(3)", output: "'hahaha'" },
            { code: "'ha'.repeat(0)", output: "''" },
            { code: "'ha'.repeat(2.9)", output: "'haha'", note: 'Floats truncate toward 0!' },
            { code: "'ha'.repeat(-1)", output: 'RangeError: Invalid count value: -1', note: 'Negative count throws!' },
            { code: "'ha'.repeat(Infinity)", output: 'RangeError: Invalid count value: Infinity' },
          ],
        },
      ],
      examples: [
        {
          title: 'Drawing a divider line',
          code: "'-'.repeat(10)",
          output: "'----------'",
        },
      ],
      gotchas: [
        'Unlike Python ("ha" * 3), multiplying a string by a number in JS ("ha" * 3) evaluates to NaN — always use .repeat()!',
        'Negative count throws RangeError in JS (even -0.5 truncates to 0, while -1 throws), whereas Python s * -1 silently returns "".',
      ],
    },
  ],

  python: [
    {
      id: 'strip',
      name: 's.strip()',
      syntax: 's.strip()\ns.strip(chars)',
      summary:
        'Removes leading and trailing characters from BOTH ends. With no argument, it strips whitespace; with chars, it removes ANY character found in that set from both ends until hitting a non-matching character.',
      returns: 'A NEW immutable str with matching outer characters removed. Original s is never modified.',
      tip: 's.strip() === JS str.trim(), EXCEPT Python accepts a chars set! Watch out: s.strip("ab") strips "a" and "b" in ANY order, NOT the substring "ab".',
      equivalent: { lang: 'js', id: 'trim', label: 'trim()' },
      args: [
        {
          name: 'chars',
          type: 'str | None',
          optional: true,
          default: 'None',
          desc: 'If None or omitted, removes all whitespace. If a string is given, Python treats it as a SET of individual characters to strip from both ends (NOT a prefix/suffix substring!).',
          examples: [
            { code: "'  hello \\t\\n'.strip()", output: "'hello'" },
            { code: "'xxhelloxx'.strip('x')", output: "'hello'" },
            { code: "'www.example.com'.strip('cmowz.')", output: "'example'", note: 'Strips ANY char in "cmowz." from both ends!' },
            { code: "'mississippi'.strip('mip')", output: "'ssiss'", note: 'Stops at first char not in {m, i, p}' },
          ],
        },
      ],
      examples: [
        {
          title: 'The classic strip("xyz") vs substring trap',
          code: "'abac_hi_cba'.strip('abc')",
          output: "'_hi_'",
        },
      ],
      gotchas: [
        'FAMOUS TRAP: s.strip(chars) treats chars as a CHARACTER SET, NOT an exact substring! "hello.html".strip(".html") strips "l" from "hello" too → "heo"!',
        'For removing an exact prefix or suffix (like ".html"), ALWAYS use s.removesuffix(".html") or s.removeprefix("...") (Python 3.9+).',
      ],
    },
    {
      id: 'lstrip',
      name: 's.lstrip()',
      syntax: 's.lstrip()\ns.lstrip(chars)',
      summary:
        'Removes leading (left-side) whitespace, or any leading characters contained in the chars set, stopping at the first character not in chars.',
      returns: 'A NEW immutable str with leading matching characters removed.',
      tip: 's.lstrip() === JS str.trimStart() for whitespace; use s.removeprefix(prefix) when you want to remove an exact prefix string.',
      equivalent: { lang: 'js', id: 'trim-start', label: 'trimStart()' },
      args: [
        {
          name: 'chars',
          type: 'str | None',
          optional: true,
          default: 'None',
          desc: 'Optional set of characters to strip from the left end. Defaults to whitespace.',
          examples: [
            { code: "'   hello   '.lstrip()", output: "'hello   '" },
            { code: "'000420'.lstrip('0')", output: "'420'", note: 'Trailing 0 is preserved' },
            { code: "'https://site.com'.lstrip('htps:/')", output: "'ite.com'", note: 'TRAP! Also ate the "s" in "site"!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Cleaning leading slashes from a URL path',
          code: "'///api/users/'.lstrip('/')",
          output: "'api/users/'",
        },
      ],
      gotchas: [
        'NEVER use lstrip() to strip a prefix like "https://" or "Test" — lstrip("https://") will keep eating "h", "t", "p", "s", ":", "/" characters from the start of your domain! Use removeprefix().',
      ],
    },
    {
      id: 'rstrip',
      name: 's.rstrip()',
      syntax: 's.rstrip()\ns.rstrip(chars)',
      summary:
        'Removes trailing (right-side) whitespace, or any trailing characters contained in the chars set, stopping at the first non-matching character from the right.',
      returns: 'A NEW immutable str with trailing matching characters removed.',
      tip: 's.rstrip() === JS str.trimEnd() for whitespace; use s.removesuffix(suffix) when removing file extensions or exact suffixes.',
      equivalent: { lang: 'js', id: 'trim-end', label: 'trimEnd()' },
      args: [
        {
          name: 'chars',
          type: 'str | None',
          optional: true,
          default: 'None',
          desc: 'Optional set of characters to strip from the right end. Defaults to whitespace.',
          examples: [
            { code: "'  hello\\n'.rstrip()", output: "'  hello'", note: 'Great for stripping line endings' },
            { code: "'line\\r\\n'.rstrip('\\r\\n')", output: "'line'", note: 'Keeps trailing spaces before newline!' },
            { code: "'readme.md'.rstrip('.md')", output: "'rea'", note: 'TRAP! Ate "d", "m", "." from "readme" too!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Removing only trailing newline without touching trailing spaces',
          code: "'code  \\n'.rstrip('\\n')",
          output: "'code  '",
        },
      ],
      gotchas: [
        'NEVER use rstrip(".py") or rstrip(".md") to strip a file extension — "app.py".rstrip(".py") removes "p" from "app" too ("a")! Use removesuffix(".py") instead.',
      ],
    },
    {
      id: 'removeprefix',
      name: 's.removeprefix()',
      syntax: 's.removeprefix(prefix)',
      summary:
        'Added in Python 3.9: removes the exact prefix substring from the start of s ONLY if s starts with it; otherwise returns a copy of s unchanged.',
      returns: 'A NEW immutable str without the exact prefix (or unchanged copy if prefix is not present).',
      tip: 'No single built-in in JS (use s.startsWith(p) ? s.slice(p.length) : s). In Python 3.9+, ALWAYS prefer removeprefix() over lstrip() for prefixes!',
      equivalent: null,
      args: [
        {
          name: 'prefix',
          type: 'str',
          optional: false,
          desc: 'Exact prefix string to remove (must be a single str — unlike startswith(), does NOT accept a tuple of prefixes).',
          examples: [
            { code: "'TestHook'.removeprefix('Test')", output: "'Hook'" },
            { code: "'BaseTest'.removeprefix('Test')", output: "'BaseTest'", note: 'Not at start → unchanged' },
            { code: "'https://site.com'.removeprefix('https://')", output: "'site.com'", note: 'Safe! Never eats "s" in "site"' },
            { code: "'abc'.removeprefix(('a', 'b'))", output: 'TypeError: removeprefix() argument must be str, not tuple' },
          ],
        },
      ],
      examples: [
        {
          title: 'Removing "v" only if present at start',
          code: "['v2.1'.removeprefix('v'), '2.1'.removeprefix('v')]",
          output: "['2.1', '2.1']",
        },
      ],
      gotchas: [
        'Requires Python 3.9+ (older Python versions raise AttributeError).',
        'Only removes ONE occurrence of prefix: "TestTest".removeprefix("Test") → "Test".',
      ],
    },
    {
      id: 'removesuffix',
      name: 's.removesuffix()',
      syntax: 's.removesuffix(suffix)',
      summary:
        'Added in Python 3.9: removes the exact suffix substring from the end of s ONLY if s ends with it; otherwise returns s unchanged. The safe replacement for rstrip() when stripping extensions.',
      returns: 'A NEW immutable str without the exact suffix (or unchanged copy if not present).',
      tip: 'No single built-in in JS (use s.endsWith(x) ? s.slice(0, -x.length) : s). In Python 3.9+, use removesuffix() instead of rstrip() for extensions!',
      equivalent: null,
      args: [
        {
          name: 'suffix',
          type: 'str',
          optional: false,
          desc: 'Exact suffix string to remove (must be a str, not a tuple). Passing "" returns a copy of s unchanged.',
          examples: [
            { code: "'file.tar.gz'.removesuffix('.gz')", output: "'file.tar'" },
            { code: "'readme.md'.removesuffix('.md')", output: "'readme'", note: 'Safe! Unlike rstrip(".md") → "rea"' },
            { code: "'script.js'.removesuffix('.py')", output: "'script.js'", note: 'Not present → unchanged' },
            { code: "'test'.removesuffix('')", output: "'test'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Comparing rstrip() trap vs removesuffix()',
          code: "['app.py'.rstrip('.py'), 'app.py'.removesuffix('.py')]",
          output: "['a', 'app']",
        },
      ],
      gotchas: [
        'Requires Python 3.9+.',
        'Passing an empty string "" returns the whole string (whereas JS s.slice(0, -0) would return "" if you naively wrote s.slice(0, -suffix.length)!).',
      ],
    },
    {
      id: 'rjust',
      name: 's.rjust()',
      syntax: "s.rjust(width)\ns.rjust(width, fillchar=' ')",
      summary:
        'Right-justifies the string in a field of length width by padding on the LEFT with fillchar (default space). If len(s) >= width, returns s unchanged.',
      returns: 'A NEW immutable str of length at least width.',
      tip: 's.rjust(w, ch) ≈ JS str.padStart(w, ch) — EXCEPT Python fillchar must be EXACTLY 1 character!',
      equivalent: { lang: 'js', id: 'pad-start', label: 'padStart()' },
      args: [
        {
          name: 'width',
          type: 'int',
          optional: false,
          desc: 'Minimum total width of the returned string. If ≤ len(s), the original string is returned unchanged.',
          examples: [
            { code: "'42'.rjust(5)", output: "'   42'" },
            { code: "'hello'.rjust(2, '*')", output: "'hello'", note: 'Never truncates s' },
          ],
        },
        {
          name: 'fillchar',
          type: '1-char str',
          optional: true,
          default: "' '",
          desc: 'Single character used for padding. Defaults to space " ". Passing 0 or 2+ characters raises TypeError!',
          examples: [
            { code: "'7'.rjust(4, '0')", output: "'0007'" },
            { code: "'hi'.rjust(5, 'ab')", output: 'TypeError: The fill character must be exactly one character long' },
            { code: "'hi'.rjust(5, '')", output: 'TypeError: The fill character must be exactly one character long' },
          ],
        },
      ],
      examples: [
        {
          title: 'Right-aligning prices in a receipt',
          code: "'$9.50'.rjust(10)",
          output: "'     $9.50'",
        },
      ],
      gotchas: [
        'Unlike JS padStart(), fillchar MUST be exactly 1 character long — "" or "ab" raises TypeError.',
        'For negative numbers like "-42", "-42".rjust(5, "0") gives "00-42" — use "-42".zfill(5) to get "-0042".',
      ],
    },
    {
      id: 'ljust',
      name: 's.ljust()',
      syntax: "s.ljust(width)\ns.ljust(width, fillchar=' ')",
      summary:
        'Left-justifies the string in a field of length width by padding on the RIGHT with fillchar (default space).',
      returns: 'A NEW immutable str of length at least width.',
      tip: 's.ljust(w, ch) ≈ JS str.padEnd(w, ch) — remember Python fillchar must be exactly 1 character.',
      equivalent: { lang: 'js', id: 'pad-end', label: 'padEnd()' },
      args: [
        {
          name: 'width',
          type: 'int',
          optional: false,
          desc: 'Minimum total width of the resulting string.',
          examples: [
            { code: "'hi'.ljust(5)", output: "'hi   '" },
            { code: "'hello'.ljust(3, '.')", output: "'hello'" },
          ],
        },
        {
          name: 'fillchar',
          type: '1-char str',
          optional: true,
          default: "' '",
          desc: 'Single padding character. Defaults to " ". Must have len == 1.',
          examples: [
            { code: "'Name'.ljust(8, '.')", output: "'Name....'" },
            { code: "'Name'.ljust(8, '.-')", output: 'TypeError: The fill character must be exactly one character long' },
          ],
        },
      ],
      examples: [
        {
          title: 'Formatting table columns',
          code: "f\"{'Item'.ljust(8)}{'Price'.rjust(6)}\"",
          output: "'Item     Price'",
        },
      ],
      gotchas: [
        'Passing a multi-character fillchar raises TypeError (unlike JS padEnd()).',
      ],
    },
    {
      id: 'center',
      name: 's.center()',
      syntax: "s.center(width)\ns.center(width, fillchar=' ')",
      summary:
        'Centers the string in a field of length width by padding both left and right sides with fillchar (default space).',
      returns: 'A NEW immutable str of length at least width.',
      tip: 'JS has no built-in .center() method; in Python s.center(width, fillchar) centers text cleanly (or use f"{s:^10}").',
      equivalent: null,
      args: [
        {
          name: 'width',
          type: 'int',
          optional: false,
          desc: 'Minimum total width. If the required padding is odd, Python puts 1 extra pad char on the left when len(s) is even, or on the right when len(s) is odd.',
          examples: [
            { code: "'hi'.center(6, '-')", output: "'--hi--'" },
            { code: "'hi'.center(5, '-')", output: "'--hi-'", note: 'Odd padding with even len(s): extra char on left' },
            { code: "'x'.center(4, '-')", output: "'-x--'", note: 'Odd padding with odd len(s): extra char on right' },
            { code: "'hello'.center(3, '-')", output: "'hello'", note: 'Never truncates' },
          ],
        },
        {
          name: 'fillchar',
          type: '1-char str',
          optional: true,
          default: "' '",
          desc: 'Single character used to pad both sides. Must have length 1.',
          examples: [
            { code: "'TITLE'.center(11)", output: "'   TITLE   '" },
            { code: "'x'.center(5, '==')", output: 'TypeError: The fill character must be exactly one character long' },
          ],
        },
      ],
      examples: [
        {
          title: 'Centered banner header',
          code: "' MENU '.center(20, '=')",
          output: "'======= MENU ======='",
        },
      ],
      gotchas: [
        'fillchar must be a single character (length 1) or TypeError is raised.',
      ],
    },
    {
      id: 'zfill',
      name: 's.zfill()',
      syntax: 's.zfill(width)',
      summary:
        'Pads a numeric string on the left with zeros ("0") to reach width — and smartly keeps a leading "+" or "-" sign at the very front!',
      returns: 'A NEW immutable str of length at least width, zero-padded after any leading sign.',
      tip: 'JS padStart(5, "0") turns "-42" into "00-42"; Python "-42".zfill(5) correctly gives "-0042"!',
      equivalent: null,
      args: [
        {
          name: 'width',
          type: 'int',
          optional: false,
          desc: 'Minimum total length of the returned string. If the string starts with "+" or "-", zeros are inserted AFTER the sign.',
          examples: [
            { code: "'42'.zfill(5)", output: "'00042'" },
            { code: "'-42'.zfill(5)", output: "'-0042'", note: 'Keeps - sign at index 0!' },
            { code: "'+7'.zfill(4)", output: "'+007'", note: 'Keeps + sign at index 0!' },
            { code: "'12345'.zfill(3)", output: "'12345'", note: 'Never truncates' },
            { code: "'  -5'.zfill(6)", output: "'00  -5'", note: 'Only checks index 0 for +/- sign!' },
          ],
        },
      ],
      examples: [
        {
          title: 'zfill() vs rjust(5, "0") on negative numbers',
          code: "s = '-42'\n[s.zfill(5), s.rjust(5, '0')]",
          output: "['-0042', '00-42']",
        },
      ],
      gotchas: [
        'zfill() only treats "+" or "-" at index 0 as a sign — leading whitespace like " -5".zfill(5) puts zeros BEFORE the space ("00 -5"). Strip whitespace first!',
        'zfill() does not validate that the string is numeric ("abc".zfill(5) → "00abc").',
      ],
    },
    {
      id: 'repeat-mul',
      name: 's * n',
      syntax: 's * n\nn * s',
      summary:
        'Repeats string s n times using the multiplication operator *. Either order (s * n or n * s) works; counts ≤ 0 return an empty string "".',
      returns: 'A NEW immutable str repeated n times.',
      tip: 's * n === JS str.repeat(n) — Python accepts n <= 0 (returns "") whereas JS throws RangeError on negative counts!',
      equivalent: { lang: 'js', id: 'repeat', label: 'repeat()' },
      args: [
        {
          name: 'n',
          type: 'int',
          optional: false,
          desc: 'Integer repeat count. Values ≤ 0 return "". Passing a float or non-integer raises TypeError.',
          examples: [
            { code: "'ha' * 3", output: "'hahaha'" },
            { code: "3 * 'ha'", output: "'hahaha'", note: 'Operand order does not matter' },
            { code: "'ha' * 0", output: "''" },
            { code: "'ha' * -3", output: "''", note: 'Negative count returns "" (no error!)' },
            { code: "'ha' * 2.5", output: "TypeError: can't multiply sequence by non-int of type 'float'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Creating a horizontal separator',
          code: "'-' * 10",
          output: "'----------'",
        },
      ],
      gotchas: [
        'In JavaScript, "ha" * 3 returns NaN — you MUST use "ha".repeat(3) in JS.',
        'In Python, floats like "ha" * 2.0 raise TypeError (unlike JS "ha".repeat(2.9) which truncates to 2).',
      ],
    },
  ],
};
