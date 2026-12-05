// JavaScript String vs Python str — changing letter casing

export default {
  js: [
    {
      id: 'to-lower-case',
      name: 'toLowerCase()',
      syntax: 'str.toLowerCase()\nstr.toLocaleLowerCase(locales)',
      summary:
        'Converts all alphabetic characters in the string to lowercase using Unicode case mappings. Use toLocaleLowerCase(locale) when language-specific rules matter (such as Turkish dotted/dotless I).',
      returns: 'A NEW lowercased primitive string. Strings are IMMUTABLE — the original string is never modified.',
      tip: 'str.toLowerCase() === Python s.lower(); for aggressive Unicode matching like "ß" → "ss", Python also has s.casefold().',
      equivalent: { lang: 'python', id: 'lower', label: 's.lower()' },
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'toLowerCase() takes no arguments. (Its sibling toLocaleLowerCase(locales) accepts an optional BCP 47 locale tag like "tr" or ["tr", "en"].)',
          examples: [
            { code: "'Hello World!'.toLowerCase()", output: "'hello world!'" },
            { code: "'Straße'.toLowerCase()", output: "'straße'", note: 'German ß stays ß in toLowerCase()' },
            { code: "'123-ABC!'.toLowerCase()", output: "'123-abc!'", note: 'Digits and punctuation are unchanged' },
            { code: "'I'.toLocaleLowerCase('tr')", output: "'ı'", note: 'Turkish locale maps I → dotless ı' },
          ],
        },
      ],
      examples: [
        {
          title: 'Case-insensitive equality check',
          code: "const a = 'Admin', b = 'admin';\na.toLowerCase() === b.toLowerCase()",
          output: 'true',
        },
        {
          title: 'Original string stays unchanged (immutable)',
          code: "const s = 'LOUD';\nconst quiet = s.toLowerCase();\n[s, quiet]",
          output: "['LOUD', 'loud']",
        },
      ],
      gotchas: [
        'Forgetting to assign the return value (s.toLowerCase(); instead of s = s.toLowerCase();) leaves s unchanged because strings are immutable.',
        'JS has no built-in .casefold(): "ß".toLowerCase() stays "ß" while "SS".toLowerCase() is "ss". Use Intl.Collator(undefined, { sensitivity: "accent" }) or .normalize() for locale-aware comparisons.',
      ],
    },
    {
      id: 'to-upper-case',
      name: 'toUpperCase()',
      syntax: 'str.toUpperCase()\nstr.toLocaleUpperCase(locales)',
      summary:
        'Converts all alphabetic characters in the string to uppercase. Note that certain Unicode characters can expand in length when uppercased (for example German "ß" becomes "SS").',
      returns: 'A NEW uppercased primitive string. Strings are IMMUTABLE — original string is never modified.',
      tip: 'str.toUpperCase() === Python s.upper() — both turn "straße" into "STRASSE"!',
      equivalent: { lang: 'python', id: 'upper', label: 's.upper()' },
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'toUpperCase() takes no arguments. Non-letter characters remain untouched. Use toLocaleUpperCase(locales) for locale-specific rules like Turkish "i" → "İ".',
          examples: [
            { code: "'hello world'.toUpperCase()", output: "'HELLO WORLD'" },
            { code: "'Straße'.toUpperCase()", output: "'STRASSE'", note: 'ß expands to SS (length grows by 1!)' },
            { code: "'i'.toLocaleUpperCase('tr')", output: "'İ'", note: 'Turkish locale maps i → dotted İ' },
            { code: "''.toUpperCase()", output: "''" },
          ],
        },
      ],
      examples: [
        {
          title: 'Normalizing currency or country codes',
          code: "'usd'.toUpperCase()",
          output: "'USD'",
        },
      ],
      gotchas: [
        'String length is NOT guaranteed to stay the same after toUpperCase(): "ß".length is 1, while "ß".toUpperCase().length is 2 ("SS").',
        'Calling toUpperCase() on null or undefined throws a TypeError — guard with String(val).toUpperCase() or val?.toUpperCase().',
      ],
    },
    {
      id: 'capitalize-idiom',
      name: 'Capitalize First Letter',
      syntax: 'str.charAt(0).toUpperCase() + str.slice(1)\nstr ? str[0].toUpperCase() + str.slice(1) : ""',
      summary:
        'JavaScript has NO built-in capitalize() method, so developers combine uppercasing the first character with slice(1). Unlike Python s.capitalize(), this leaves the rest of the string as-is unless you explicitly lowercase slice(1).',
      returns: 'A NEW primitive string with the first character uppercased. Strings are IMMUTABLE.',
      tip: 'Python s.capitalize() uppercases char 0 AND lowercases the rest; JS s.charAt(0).toUpperCase() + s.slice(1) keeps the rest unchanged!',
      equivalent: { lang: 'python', id: 'capitalize', label: 's.capitalize()' },
      args: [
        {
          name: 'str',
          type: 'string',
          optional: false,
          desc: 'Input string to capitalize. Using charAt(0) safely returns "" for empty strings, whereas str[0]?.toUpperCase() + str.slice(1) has an empty-string trap!',
          examples: [
            { code: "const s = 'hello';\ns.charAt(0).toUpperCase() + s.slice(1)", output: "'Hello'" },
            { code: "const s = 'hello WORLD';\ns.charAt(0).toUpperCase() + s.slice(1).toLowerCase()", output: "'Hello world'", note: 'Matches Python s.capitalize()' },
            { code: "''.charAt(0).toUpperCase() + ''.slice(1)", output: "''", note: 'charAt(0) safely yields "" on empty string' },
            { code: "''[0]?.toUpperCase() + ''.slice(1)", output: "'undefined'", note: 'TRAP! undefined + "" coerces to "undefined"' },
          ],
        },
      ],
      examples: [
        {
          title: 'Reusable capitalize helper (safe for emojis & empty strings)',
          code: "const capitalize = (s) => {\n  if (!s) return '';\n  const [first, ...rest] = s;\n  return first.toUpperCase() + rest.join('');\n};\ncapitalize('javaScript')",
          output: "'JavaScript'",
        },
      ],
      gotchas: [
        'HUGE TRAP: Writing `s[0]?.toUpperCase() + s.slice(1)` on an empty string `""` evaluates to `undefined + ""`, which produces the string `"undefined"`! Always use `s.charAt(0).toUpperCase() + s.slice(1)` or guard `if (!s) return ""`.',
        'For Title Case across words ("hello world" → "Hello World"), JS has no built-in .title() either — use CSS `text-transform: capitalize` for UI or split/regex.',
      ],
    },
  ],

  python: [
    {
      id: 'lower',
      name: 's.lower()',
      syntax: 's.lower()',
      summary:
        'Returns a copy of the string with all cased Unicode characters converted to lowercase. Great for display normalization; for case-insensitive matching across all Unicode languages, prefer s.casefold().',
      returns: 'A NEW immutable lowercased str. Original string s is never modified.',
      tip: 's.lower() === JS str.toLowerCase() — both leave German "ß" as "ß" (use s.casefold() in Python to turn "ß" into "ss").',
      equivalent: { lang: 'js', id: 'to-lower-case', label: 'toLowerCase()' },
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Non-cased characters (digits, spaces, symbols) are copied unchanged.',
          examples: [
            { code: "'Hello World!'.lower()", output: "'hello world!'" },
            { code: "'Straße'.lower()", output: "'straße'", note: 'ß stays ß in lower()' },
            { code: "'Py3.12!'.lower()", output: "'py3.12!'" },
            { code: "''.lower()", output: "''" },
          ],
        },
      ],
      examples: [
        {
          title: 'Case-insensitive dictionary lookup',
          code: "cmd = 'QUIT'\ncmd.lower() == 'quit'",
          output: 'True',
        },
      ],
      gotchas: [
        'Forgetting to store the result (s.lower() without assigning) does nothing because Python strings are immutable.',
        'For strict Unicode case-insensitive equality ("ß" vs "ss"), s.lower() returns "ß" != "ss" — use s.casefold() instead.',
      ],
    },
    {
      id: 'upper',
      name: 's.upper()',
      syntax: 's.upper()',
      summary:
        'Returns a copy of the string with all cased characters converted to uppercase. Just like JavaScript, some characters expand when uppercased (e.g. "ß" → "SS").',
      returns: 'A NEW immutable uppercased str. Original string s is never modified.',
      tip: 's.upper() === JS str.toUpperCase() — both expand "ß" to "SS".',
      equivalent: { lang: 'js', id: 'to-upper-case', label: 'toUpperCase()' },
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Digits, punctuation, and whitespace are left unchanged.',
          examples: [
            { code: "'hello world'.upper()", output: "'HELLO WORLD'" },
            { code: "'Straße'.upper()", output: "'STRASSE'", note: 'ß expands to SS' },
            { code: "'v1.2a'.upper()", output: "'V1.2A'" },
            { code: "''.upper()", output: "''" },
          ],
        },
      ],
      examples: [
        {
          title: 'Shouting / header formatting',
          code: "'warning'.upper()",
          output: "'WARNING'",
        },
      ],
      gotchas: [
        'Because "ß".upper() becomes "SS", len(s.upper()) can be greater than len(s)!',
        'Python has no built-in locale argument on upper()/lower() (unlike JS toLocaleUpperCase("tr")).',
      ],
    },
    {
      id: 'casefold',
      name: 's.casefold()',
      syntax: 's.casefold()',
      summary:
        'Performs aggressive Unicode casefolding designed specifically for caseless string matching. Unlike s.lower(), it converts characters like German "ß" into "ss" and Greek/ligature variants into their canonical lowercase equivalents.',
      returns: 'A NEW immutable casefolded str. Original string s is never modified.',
      tip: 'No direct built-in in JS! Whenever you compare strings case-insensitively in Python, s.casefold() is stronger and safer than s.lower().',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Applies the full Unicode casefolding table rather than simple 1-to-1 lowercase mapping.',
          examples: [
            { code: "'Straße'.casefold()", output: "'strasse'", note: 'ß becomes ss (unlike lower())' },
            { code: "'Straße'.casefold() == 'STRASSE'.casefold()", output: 'True', note: 'Matches across ß and SS!' },
            { code: "'Hello'.casefold()", output: "'hello'" },
            { code: "'ﬁ'.casefold()", output: "'fi'", note: 'Expands fi ligature (U+FB01)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Comparing lower() vs casefold() on German text',
          code: "s = 'ß'\n[s.lower(), s.casefold()]",
          output: "['ß', 'ss']",
        },
      ],
      gotchas: [
        'Do not use casefold() when you want to preserve human-readable spelling for display — use lower() for display and casefold() for search/equality checks.',
      ],
    },
    {
      id: 'capitalize',
      name: 's.capitalize()',
      syntax: 's.capitalize()',
      summary:
        'Converts the FIRST character of the string to uppercase (or titlecase) and converts ALL remaining characters to lowercase.',
      returns: 'A NEW immutable str with char 0 uppercased and chars 1..end lowercased.',
      tip: 'WATCH OUT: Python s.capitalize() lowercases the rest of the string ("iPhone" → "Iphone"), unlike JS s[0].toUpperCase() + s.slice(1) ("iPhone" → "IPhone")!',
      equivalent: { lang: 'js', id: 'capitalize-idiom', label: 'Capitalize First Letter' },
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. If the first character is not a letter (like a space or digit), it stays as-is while later letters are STILL lowercased!',
          examples: [
            { code: "'hello WORLD'.capitalize()", output: "'Hello world'", note: 'First char upper, REST lowercased!' },
            { code: "'123abc'.capitalize()", output: "'123abc'", note: '1 is uncased; abc stays lower' },
            { code: "' hello'.capitalize()", output: "' hello'", note: 'Leading space is index 0, so h is lowercased!' },
            { code: "''.capitalize()", output: "''" },
          ],
        },
      ],
      examples: [
        {
          title: 'Preserving rest of string (matching JS idiom)',
          code: "s = 'javaScript'\ns[:1].upper() + s[1:]",
          output: "'JavaScript'",
        },
      ],
      gotchas: [
        'TRAP: s.capitalize() lowercases every character after index 0 — "mcDonald".capitalize() becomes "Mcdonald", and " hello".capitalize() keeps "h" lowercase because index 0 is a space!',
        'Use s[:1].upper() + s[1:] if you want to uppercase ONLY the first character without lowercasing the rest.',
      ],
    },
    {
      id: 'title',
      name: 's.title()',
      syntax: 's.title()',
      summary:
        'Returns a titlecased version of the string where each word starts with an uppercase letter and remaining letters are lowercase. Word boundaries are defined by ANY non-alphabetic character — which causes the famous apostrophe trap!',
      returns: 'A NEW immutable titlecased str. Original string s is never modified.',
      tip: 'JavaScript has no built-in .title() method; Python has s.title(), but watch out for contractions like "they\'re" → "They\'Re"!',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Any non-letter (spaces, hyphens, apostrophes, digits) triggers a new capitalized letter right after it.',
          examples: [
            { code: "'hello world'.title()", output: "'Hello World'" },
            { code: "\"they're ok\".title()", output: "\"They'Re Ok\"", note: 'TRAP! Apostrophe splits "they\'re" into "They" + "Re"' },
            { code: "'3d model'.title()", output: "'3D Model'", note: 'Digit 3 triggers uppercase D!' },
            { code: "'ALL CAPS'.title()", output: "'All Caps'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Avoiding the apostrophe trap with string.capwords()',
          code: "import string\nstring.capwords(\"they're learning python\")",
          output: "\"They're Learning Python\"",
        },
      ],
      gotchas: [
        'FAMOUS TRAP: "they\'re".title() returns "They\'Re" and "bob\'s".title() returns "Bob\'S" because apostrophes are treated as word separators!',
        'Numbers and hyphens also trigger caps: "2nd-place".title() → "2Nd-Place". Use string.capwords(s) to split only on whitespace.',
      ],
    },
    {
      id: 'swapcase',
      name: 's.swapcase()',
      syntax: 's.swapcase()',
      summary:
        'Returns a copy of the string with uppercase characters converted to lowercase and lowercase characters converted to uppercase.',
      returns: 'A NEW immutable str with every letter case inverted.',
      tip: 'JS has no built-in swapcase() method; in Python it is a one-liner s.swapcase().',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Digits, spaces, and punctuation remain unchanged.',
          examples: [
            { code: "'PyThOn 3'.swapcase()", output: "'pYtHoN 3'" },
            { code: "'Hello!'.swapcase()", output: "'hELLO!'" },
            { code: "'ß'.swapcase()", output: "'SS'", note: 'Unicode special case: ß swaps to SS' },
            { code: "''.swapcase()", output: "''" },
          ],
        },
      ],
      examples: [
        {
          title: 'Double swapcase() is NOT always identical for Unicode',
          code: "'ß'.swapcase().swapcase()",
          output: "'ss'",
        },
      ],
      gotchas: [
        's.swapcase().swapcase() == s is usually True for ASCII, but can be False for special Unicode characters like "ß" ("ß" → "SS" → "ss").',
      ],
    },
  ],
};
