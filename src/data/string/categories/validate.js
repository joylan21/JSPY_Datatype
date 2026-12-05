// Character-class validation — JS has no built-in .is*() string methods (use regex); Python has rich str.is*() checks

export default {
  js: [],
  jsEmptyNote:
    'JavaScript Strings have NO built-in character-class check methods (.isdigit(), .isalpha(), .isspace(), .islower(), .isupper()).\n' +
    'Use regular expressions (or .toLowerCase() / .trim() comparisons) instead:\n' +
    '• Digits only → /^\\d+$/.test(s)\n' +
    '• ASCII letters only → /^[a-zA-Z]+$/.test(s)  (or Unicode letters → /^\\p{L}+$/u)\n' +
    '• Alphanumeric → /^[a-zA-Z0-9]+$/.test(s)  (or /^[\\p{L}\\p{N}]+$/u)\n' +
    '• Whitespace only → s.trim().length === 0  (or /^\\s+$/.test(s) for non-empty)\n' +
    '• All lowercase / uppercase → s === s.toLowerCase() && s !== s.toUpperCase()  (swap toUpperCase/toLowerCase for uppercase)',

  python: [
    {
      id: 'isalpha',
      name: 's.isalpha()',
      syntax: 's.isalpha()',
      summary:
        'Returns True if the string is non-empty and EVERY character is an alphabetic letter in Unicode (including accented letters like "é" and non-Latin scripts like "α" or "あ"). Spaces, digits, and punctuation return False.',
      returns: 'A bool (True or False). Strings are IMMUTABLE — s is never modified.',
      tip: 'No JS method — in JS, use /^[a-zA-Z]+$/.test(s) for ASCII letters or /^\\p{L}+$/u.test(s) for all Unicode letters.',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Passing any argument raises TypeError.',
          examples: [
            { code: "'Python'.isalpha()", output: 'True' },
            { code: "'café'.isalpha()", output: 'True', note: 'Unicode letters count as alpha!' },
            { code: "'abc123'.isalpha()", output: 'False', note: 'Contains digits' },
            { code: "''.isalpha()", output: 'False', note: 'Empty string is always False' },
          ],
        },
      ],
      examples: [
        {
          title: 'Beware non-ASCII letters when you only meant A-Z',
          code: "['αβγ'.isalpha(), 'αβγ'.isalpha() and 'αβγ'.isascii()]",
          output: '[True, False]',
        },
      ],
      gotchas: [
        'Empty string "".isalpha() returns False — you do NOT need an extra len(s) > 0 check.',
        'Spaces return False: "hello world".isalpha() is False.',
        'isalpha() accepts ALL Unicode letters ("π", "é", "한"), not just ASCII A-Z. Combine with s.isascii() if you want English letters only.',
      ],
    },
    {
      id: 'isdigit-isdecimal-isnumeric',
      name: 's.isdigit() / isdecimal() / isnumeric()',
      syntax: 's.isdecimal()\ns.isdigit()\ns.isnumeric()',
      summary:
        'Three increasingly broad digit checks (isdecimal ⊂ isdigit ⊂ isnumeric) for non-empty strings. isdecimal() accepts standard base-10 digits ("0"–"9", Arabic-Indic "٢"); isdigit() also accepts superscripts ("²"); isnumeric() also accepts fractions ("½"), Roman numerals ("Ⅳ"), and CJK numbers ("五").',
      returns: 'A bool (True or False). Strings are IMMUTABLE — s is never modified.',
      tip: 'No JS method — in JS, use /^\\d+$/.test(s) (ASCII 0–9) or /^\\p{Nd}+$/u.test(s) (Unicode decimal digits, like Python isdecimal()).',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'All three take no arguments. Use s.isdecimal() when you plan to pass s to int(s) (since int("²") and int("½") crash with ValueError!).',
          examples: [
            { code: "['123'.isdecimal(), '123'.isdigit(), '123'.isnumeric()]", output: '[True, True, True]', note: 'Standard digits pass all 3' },
            { code: "['²'.isdecimal(), '²'.isdigit(), '²'.isnumeric()]", output: '[False, True, True]', note: 'Superscript ² is digit & numeric, NOT decimal' },
            { code: "['½'.isdecimal(), '½'.isdigit(), '½'.isnumeric()]", output: '[False, False, True]', note: 'Fraction ½ is ONLY isnumeric()' },
            { code: "['-5'.isdigit(), '3.14'.isdigit(), ''.isdigit()]", output: '[False, False, False]', note: 'Signs, dots, and empty string are all False' },
          ],
        },
      ],
      examples: [
        {
          title: 'Why int() prefers isdecimal() over isdigit()',
          code: "s = '²'\n[s.isdigit(), s.isdecimal()]\n# int('²') -> ValueError: invalid literal for int() with base 10: '²'",
          output: '[True, False]',
        },
        {
          title: 'Unicode decimal digits like Arabic-Indic "٢" work with int()',
          code: "['٢'.isdecimal(), int('٢')]",
          output: '[True, 2]',
        },
      ],
      gotchas: [
        'Negative numbers ("-42") and floats ("3.14") return False for ALL three methods because "-" and "." are not digits!',
        'isdigit() returns True for "²", even though int("²") raises ValueError — use isdecimal() before calling int()!',
      ],
    },
    {
      id: 'isalnum',
      name: 's.isalnum()',
      syntax: 's.isalnum()',
      summary:
        'Returns True if the string is non-empty and every character is either a Unicode letter (isalpha) or a Unicode numeric character (isnumeric). Great for checking usernames or tokens free of spaces and symbols.',
      returns: 'A bool (True or False). Strings are IMMUTABLE — s is never modified.',
      tip: 'No JS method — in JS, use /^[a-zA-Z0-9]+$/.test(s) for ASCII or /^[\\p{L}\\p{N}]+$/u.test(s) for Unicode.',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Equivalent to non-empty and all(c.isalpha() or c.isnumeric() for c in s).',
          examples: [
            { code: "'User42'.isalnum()", output: 'True' },
            { code: "'user_42'.isalnum()", output: 'False', note: 'Underscore _ is NOT alphanumeric' },
            { code: "'hello world'.isalnum()", output: 'False', note: 'Spaces are NOT alphanumeric' },
            { code: "''.isalnum()", output: 'False' },
          ],
        },
      ],
      examples: [
        {
          title: 'Filter out punctuation from characters',
          code: "''.join(ch for ch in 'A-1, B-2!' if ch.isalnum())",
          output: "'A1B2'",
        },
      ],
      gotchas: [
        'Underscores "_" and hyphens "-" return False — use s.isidentifier() or a regex if underscores are allowed.',
        'Like isnumeric(), "½" and "²" count as alphanumeric in Python ("a½".isalnum() is True).',
      ],
    },
    {
      id: 'isspace',
      name: 's.isspace()',
      syntax: 's.isspace()',
      summary:
        'Returns True if the string is non-empty and every character is a Unicode whitespace character (spaces, tabs \\t, newlines \\n, \\r, or non-breaking space \\u00a0).',
      returns: 'A bool (True or False). Strings are IMMUTABLE — s is never modified.',
      tip: 'No JS method — in JS, use /^\\s+$/.test(s) (matches Python isspace() because both return false for ""). Note s.trim().length === 0 returns true for ""!',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Useful for detecting blank lines that contain only spaces or tabs.',
          examples: [
            { code: "'   \\t\\n'.isspace()", output: 'True' },
            { code: "'\\u00a0'.isspace()", output: 'True', note: 'Non-breaking space is whitespace' },
            { code: "'  a  '.isspace()", output: 'False' },
            { code: "''.isspace()", output: 'False', note: 'Empty string is False!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Skip blank or whitespace-only lines',
          code: "lines = ['hi', '', '   \\t', 'bye']\n[ln for ln in lines if ln and not ln.isspace()]",
          output: "['hi', 'bye']",
        },
      ],
      gotchas: [
        '"".isspace() is False! If you want to test "empty OR whitespace-only", check `not s or s.isspace()` (or `not s.strip()`).',
      ],
    },
    {
      id: 'islower-isupper-istitle',
      name: 's.islower() / isupper() / istitle()',
      syntax: 's.islower()\ns.isupper()\ns.istitle()',
      summary:
        'Checks the letter casing of a string: islower() requires all cased characters to be lowercase, isupper() all uppercase, and istitle() Title Case (uppercase at the start of each word, lowercase after). Importantly, the string MUST contain at least one cased letter.',
      returns: 'A bool (True or False). Strings are IMMUTABLE — s is never modified.',
      tip: 'No JS method — in JS, check s === s.toLowerCase() && s !== s.toUpperCase() for islower() (ensuring at least one cased letter!).',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'All three take no arguments. Uncased characters (digits, spaces, punctuation) are ignored as long as at least ONE cased letter exists.',
          examples: [
            { code: "['hello 123!'.islower(), '123!'.islower()]", output: '[True, False]', note: 'Needs at least one cased character!' },
            { code: "['HELLO_WORLD'.isupper(), 'Hello'.isupper()]", output: '[True, False]' },
            { code: "['Hello World'.istitle(), 'Hello world'.istitle()]", output: '[True, False]' },
            { code: "\"They're\".istitle()", output: 'False', note: 'Apostrophe starts a "new word" so r is expected uppercase!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Case-check behavior on non-letters and empty strings',
          code: "[(s, s.islower(), s.isupper()) for s in ['', '123', 'a1', 'A1']]",
          output: "[('', False, False), ('123', False, False), ('a1', True, False), ('A1', False, True)]",
        },
      ],
      gotchas: [
        '"123".islower() and "   ".isupper() are both False because there is NO cased character in the string!',
        'istitle() splits words on ANY non-cased character including apostrophes: "They\'re".istitle() is False (same quirk as .title()).',
      ],
    },
    {
      id: 'isascii-isprintable',
      name: 's.isascii() / isprintable()',
      syntax: 's.isascii()\ns.isprintable()',
      summary:
        'isascii() (Python 3.7+) returns True if all characters have code points U+0000–U+007F. isprintable() returns True if all characters are printable (meaning repr() would not escape them — note space " " IS printable, while \\n, \\t, and control chars are NOT).',
      returns: 'A bool (True or False). Strings are IMMUTABLE — s is never modified.',
      tip: 'No JS method — in JS, use /^[\\x00-\\x7F]*$/.test(s) for isascii() (remember * instead of + because "" returns True!).',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Both take no arguments. UNLIKE isalpha/isdigit/isspace, BOTH isascii() and isprintable() return True on the empty string ""!',
          examples: [
            { code: "['Hello!\\n'.isascii(), 'café'.isascii()]", output: '[True, False]', note: 'Control chars like \\n are still ASCII' },
            { code: "['Hello world!'.isprintable(), 'hi\\n'.isprintable()]", output: '[True, False]', note: 'Space is printable; newline/tab are NOT' },
            { code: "[''.isascii(), ''.isprintable()]", output: '[True, True]', note: 'Empty string returns True for both!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Sanitize control characters out of untrusted text',
          code: "raw = 'ok\\x00\\ntext'\n''.join(ch for ch in raw if ch.isprintable())",
          output: "'oktext'",
        },
      ],
      gotchas: [
        'Inconsistent empty-string rule: "".isascii() and "".isprintable() return True, whereas "".isalpha(), "".isdigit(), "".isspace(), and "".islower() all return False!',
        'The space character " " IS printable (" ".isprintable() == True), but "\\t", "\\n", "\\r", and "\\x00" are NOT printable.',
      ],
    },
    {
      id: 'isidentifier',
      name: 's.isidentifier()',
      syntax: 's.isidentifier()',
      summary:
        'Returns True if the string is a valid Python variable/function/class name according to Python syntax rules (starts with a letter or underscore, followed by letters, digits, or underscores).',
      returns: 'A bool (True or False). Strings are IMMUTABLE — s is never modified.',
      tip: 'No JS method — and remember Python keywords like "class" or "for" return True for isidentifier(), so also check keyword.iskeyword(s)!',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Supports Unicode identifier characters (like "π") just like Python source code.',
          examples: [
            { code: "['user_1'.isidentifier(), '_private'.isidentifier()]", output: '[True, True]' },
            { code: "['2fast'.isidentifier(), 'my-var'.isidentifier(), ''.isidentifier()]", output: '[False, False, False]' },
            { code: "'π'.isidentifier()", output: 'True', note: 'Unicode letters are valid Python identifiers' },
            { code: "['class'.isidentifier(), 'def'.isidentifier()]", output: '[True, True]', note: 'Does NOT reject reserved keywords!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Check truly usable variable name (identifier AND not a keyword)',
          code: "import keyword\ndef can_name_var(s):\n    return s.isidentifier() and not keyword.iskeyword(s)\n\n[can_name_var('user_1'), can_name_var('class'), can_name_var('1abc')]",
          output: '[True, False, False]',
        },
      ],
      gotchas: [
        '"class".isidentifier() and "return".isidentifier() return True! Always combine with `not keyword.iskeyword(s)` when validating user-supplied names.',
      ],
    },
  ],
};
