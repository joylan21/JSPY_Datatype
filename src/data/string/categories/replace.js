// JavaScript String vs Python str — replacing substrings, characters & patterns

export default {
  js: [
    {
      id: 'replace',
      name: 'replace()',
      syntax: 'str.replace(pattern, replacement)',
      summary:
        'Returns a NEW string with one match (or all matches, if pattern is a global /g RegExp) replaced by replacement. CRITICAL TRAP: when pattern is a plain string, it replaces ONLY the FIRST match!',
      returns: 'A new string with the replacement applied. Does NOT mutate the original string (strings are immutable).',
      tip: "BIGGEST JS/Python trap: 'banana'.replace('a', 'o') → 'bonana' (first only!) in JS, vs 'bonono' (ALL!) in Python. Use replaceAll() or /g in JS.",
      equivalent: { lang: 'python', id: 'replace', label: 's.replace()' },
      args: [
        {
          name: 'pattern',
          type: 'string | RegExp',
          optional: false,
          desc: 'Substring or regular expression to match. A plain string matches ONLY its first occurrence; add the /g flag to a RegExp to replace every match.',
          examples: [
            { code: "'banana'.replace('a', 'o')", output: "'bonana'", note: 'Plain string replaces ONLY the first match!' },
            { code: "'banana'.replace(/a/g, 'o')", output: "'bonono'", note: '/g flag replaces all matches' },
            { code: "'abc'.replace('', '-')", output: "'-abc'", note: 'Empty string inserts at start only' },
            { code: "'hello'.replace('z', 'x')", output: "'hello'", note: 'No match → unchanged copy' },
          ],
        },
        {
          name: 'replacement',
          type: 'string',
          optional: false,
          desc: 'Replacement string. Supports special $ patterns: $$ (literal $), $& (entire match), $` (text before match), $\' (text after match), $1/$2 (capture groups), and $<name> (named group).',
          examples: [
            { code: "'foo bar'.replace(/(foo) (bar)/, '$2-$1')", output: "'bar-foo'", note: 'Swap capture groups with $1, $2' },
            { code: "'price: 10'.replace(/\\d+/, '$$$&')", output: "'price: $10'", note: '$$ gives literal $, $& gives matched "10"' },
            { code: "'hello world'.replace('world', '$$&')", output: "'hello $&'", note: 'Must escape $ as $$ to insert a literal "$&"' },
          ],
        },
      ],
      examples: [
        {
          title: 'Case-insensitive global replace with /gi',
          code: "'Cat, cat, CAT'.replace(/cat/gi, 'dog')",
          output: "'dog, dog, dog'",
        },
        {
          title: 'Safe replacement when user input may contain $',
          code: "const userPrice = '$& 100';\n'Cost: PRICE'.replace('PRICE', () => userPrice)",
          output: "'Cost: $& 100'",
        },
      ],
      gotchas: [
        "str.replace('a', 'b') replaces ONLY the first 'a'! Unlike Python's s.replace('a', 'b'), which replaces ALL occurrences.",
        "Special $-codes ($&, $1, $', $`) are interpreted EVEN when pattern is a plain string! Passing dynamic user text containing '$&' or '$1' as the replacement string corrupts output unless you pass () => text.",
      ],
    },
    {
      id: 'replace-all',
      name: 'replaceAll()',
      syntax: 'str.replaceAll(pattern, replacement)',
      summary:
        'Added in ES2021 to fix the #1 JS string gotcha: replaces ALL occurrences of a plain string pattern without needing regex escaping. If you pass a RegExp, it MUST include the /g flag.',
      returns: 'A new string with all matches replaced. Does NOT mutate the original string (strings are immutable).',
      tip: 'str.replaceAll(old, new) ≈ Python s.replace(old, new) — both replace every match by default.',
      equivalent: { lang: 'python', id: 'replace', label: 's.replace()' },
      args: [
        {
          name: 'pattern',
          type: 'string | RegExp (with /g)',
          optional: false,
          desc: 'Literal substring or a global (/g) RegExp. Passing a RegExp WITHOUT /g throws a TypeError.',
          examples: [
            { code: "'banana'.replaceAll('a', 'o')", output: "'bonono'", note: 'Replaces ALL matches!' },
            { code: "'a.b.c'.replaceAll('.', '-')", output: "'a-b-c'", note: 'No regex escaping needed for dots!' },
            { code: "'abc'.replaceAll('', '-')", output: "'-a-b-c-'", note: 'Inserts between every UTF-16 unit & both ends' },
            { code: "'banana'.replaceAll(/a/, 'o')", output: 'TypeError: String.prototype.replaceAll called with a non-global RegExp argument', note: 'Missing /g flag!' },
          ],
        },
        {
          name: 'replacement',
          type: 'string | function',
          optional: false,
          desc: 'Replacement string (still interprets $&/$1 codes!) or a replacer callback function called for every match.',
          examples: [
            { code: "'2026-12-02'.replaceAll('-', '/')", output: "'2026/12/02'" },
            { code: "'x + x'.replaceAll('x', '$$1')", output: "'$1 + $1'", note: 'Escape $ as $$ for literal $1' },
          ],
        },
      ],
      examples: [
        {
          title: 'Normalize spaces and dashes in one chain',
          code: "'hello  world--test'.replaceAll('  ', ' ').replaceAll('--', '-')",
          output: "'hello world-test'",
        },
      ],
      gotchas: [
        'Passing a non-global RegExp like /foo/ (without g) throws a TypeError — unlike replace(), which silently replaces once.',
        "Replacement strings STILL interpret $& and $1! Use replaceAll(pat, () => replacement) if replacement comes from untrusted user input.",
        "replaceAll('', '-') splits surrogate pairs on emojis, just like split('').",
      ],
    },
    {
      id: 'replace-callback',
      name: 'replace(pattern, replacerFn)',
      syntax: 'str.replace(pattern, (match, ...args) => newStr)\nstr.replaceAll(pattern, (match, ...args) => newStr)',
      summary:
        'Passes a callback function as the second argument to compute each replacement dynamically from the matched text, capture groups, and index offset.',
      returns: 'A new string built from the callback return values. Does NOT mutate the original string (strings are immutable).',
      tip: 'Passing a function to JS str.replace(re, fn) is the direct counterpart to Python re.sub(pattern, fn, s) — except JS gives strings directly while Python passes a Match object.',
      equivalent: { lang: 'python', id: 're-sub', label: 're.sub()' },
      args: [
        {
          name: 'pattern',
          type: 'string | RegExp',
          optional: false,
          desc: 'Substring or RegExp (use /g with replace() to invoke the callback on every match, or use replaceAll()).',
          examples: [
            { code: "'a1 b2'.replace(/\\d/g, m => Number(m) * 10)", output: "'a10 b20'" },
            { code: "'hello_world_js'.replace(/_([a-z])/g, (_, ch) => ch.toUpperCase())", output: "'helloWorldJs'", note: 'snake_case → camelCase' },
          ],
        },
        {
          name: 'replacerFn',
          type: '(match, p1, ..., offset, string, groups) => string',
          optional: false,
          desc: 'Called once per match. Receives the full match, each capture group (p1, p2...), match index offset, the whole original string, and named groups (if any). Return value is converted via String().',
          examples: [
            { code: "'foo bar'.replace(/\\w+/g, (m, i) => `${m}@${i}`)", output: "'foo@0 bar@4'", note: 'No capture groups → 2nd arg is offset' },
            { code: "'2026-05'.replace(/(?<y>\\d+)-(?<m>\\d+)/, (...args) => args.at(-1).m)", output: "'05'", note: 'Named groups object is the last argument' },
            { code: "'abc'.replace('b', () => {})", output: "'aundefinedc'", note: 'Forgetting return inserts "undefined"!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Simple template variable substitution',
          code: "const vars = { name: 'Ada', role: 'admin' };\n'Hi {name} ({role})'.replace(/\\{(\\w+)\\}/g, (_, k) => vars[k] ?? '')",
          output: "'Hi Ada (admin)'",
        },
      ],
      gotchas: [
        'If your callback returns nothing (undefined), JS coerces undefined to the literal string "undefined" in the output!',
        'The callback return value is NOT parsed for $& or $1 — which makes () => userString the safest way to insert arbitrary text.',
      ],
    },
    {
      id: 'concat-plus',
      name: 'concat() / +',
      syntax: 'str.concat(str1, str2, ...)\nstr1 + str2',
      summary:
        'Joins two or more strings into a new combined string. In practice, template literals (`${a}${b}`) and the + operator are strongly preferred over str.concat().',
      returns: 'A new concatenated string. Does NOT mutate the original strings (strings are immutable).',
      tip: 'Both JS and Python support + on strings, but JS "5" + 3 → "53" (coerces numbers!), while Python "5" + 3 raises TypeError.',
      equivalent: null,
      args: [
        {
          name: '...strings',
          type: 'string (any value is coerced)',
          optional: true,
          desc: 'Zero or more values passed to str.concat(). Non-strings are converted with String() before joining.',
          examples: [
            { code: "'Hello'.concat(', ', 'world', '!')", output: "'Hello, world!'" },
            { code: "'Score: '.concat(100)", output: "'Score: 100'", note: 'Coerces number to string' },
            { code: "'hi'.concat()", output: "'hi'", note: '0 args returns a copy of the string' },
          ],
        },
        {
          name: '+ operator',
          type: 'expression',
          optional: false,
          desc: 'Joins strings left-to-right. If either operand is a string, + converts the other operand to a string instead of doing math!',
          examples: [
            { code: "'Hello, ' + 'world!'", output: "'Hello, world!'" },
            { code: "'5' + 3", output: "'53'", note: 'String + number → string concatenation!' },
            { code: "1 + 2 + '3'", output: "'33'", note: 'Evaluates left-to-right: (1 + 2) + "3"' },
          ],
        },
      ],
      examples: [
        {
          title: 'Prefer template literals for readability',
          code: "const name = 'Ada';\nconst count = 3;\n`Hello, ${name}! You have ${count} messages.`",
          output: "'Hello, Ada! You have 3 messages.'",
        },
      ],
      gotchas: [
        "If a variable holds '5' from an <input>, '5' + 1 gives '51', not 6! Convert with Number(x) first.",
        "Calling ''.concat(...arr) on an array of strings works, but arr.join('') is cleaner and more idiomatic.",
      ],
    },
  ],

  python: [
    {
      id: 'replace',
      name: 's.replace()',
      syntax: 's.replace(old, new)\ns.replace(old, new, count)',
      summary:
        'Returns a NEW string where all occurrences of old (or at most count occurrences from the left) are replaced by new. Unlike JS str.replace(), Python replaces EVERY match by default!',
      returns: 'A new str with replacements applied. Does NOT mutate the original string (strings are immutable).',
      tip: 'Python s.replace(old, new) ≈ JS str.replaceAll(old, new). Pass count=1 in Python to match JS str.replace(old, new)!',
      equivalent: { lang: 'js', id: 'replace-all', label: 'str.replaceAll()' },
      args: [
        {
          name: 'old',
          type: 'str',
          optional: false,
          desc: 'Exact literal substring to find (NOT a regex). Empty string "" inserts new before every character and at the end.',
          examples: [
            { code: "'banana'.replace('a', 'o')", output: "'bonono'", note: 'Replaces ALL occurrences by default!' },
            { code: "'a.b.c'.replace('.', '-')", output: "'a-b-c'", note: 'Literal match, no regex escaping needed' },
            { code: "'abc'.replace('', '-')", output: "'-a-b-c-'", note: 'Inserts at every boundary' },
          ],
        },
        {
          name: 'new',
          type: 'str',
          optional: false,
          desc: 'Replacement string (strictly literal — no special $ or \\1 backreference handling).',
          examples: [
            { code: "'hello world'.replace('world', '$&')", output: "'hello $&'", note: '$& has no special meaning here' },
            { code: "'red blue'.replace('blue', '')", output: "'red '", note: 'Empty string deletes the match' },
          ],
        },
        {
          name: 'count',
          type: 'int',
          optional: true,
          default: '-1 (all occurrences)',
          desc: 'Maximum number of replacements from left to right. Negative values replace all; 0 returns the string unchanged.',
          examples: [
            { code: "'banana'.replace('a', 'o', 1)", output: "'bonana'", note: 'count=1 matches JS str.replace()!' },
            { code: "'banana'.replace('a', 'o', 2)", output: "'bonona'" },
            { code: "'banana'.replace('a', 'o', 0)", output: "'banana'", note: '0 replacements' },
          ],
        },
      ],
      examples: [
        {
          title: 'Remove a substring by replacing with empty string',
          code: "'(555) 123-4567'.replace('(', '').replace(')', '').replace('-', '').replace(' ', '')",
          output: "'5551234567'",
        },
      ],
      gotchas: [
        "Chaining .replace('a', 'b').replace('b', 'a') does NOT swap characters — the second replace overwrites the first! Use s.translate(str.maketrans('ab', 'ba')) instead.",
        's.replace() never uses regex; for patterns or case-insensitive replacement, use re.sub().',
      ],
    },
    {
      id: 'translate-maketrans',
      name: 's.translate() & str.maketrans()',
      syntax: 's.translate(table)\nstr.maketrans(dict_map)\nstr.maketrans(from_chars, to_chars)\nstr.maketrans(from_chars, to_chars, delete_chars)',
      summary:
        'Performs blazing-fast C-level single-pass character mapping and deletion. Ideal for swapping characters, stripping punctuation, or normalizing dozens of characters at once.',
      returns: 'A new str with all character translations/deletions applied simultaneously. Does NOT mutate the original string (strings are immutable).',
      tip: 'JS has no built-in translate()/maketrans() — in JS you use str.replace(/[...]/g, ch => map[ch] ?? "") instead.',
      equivalent: null,
      args: [
        {
          name: 'x (dict or from_chars)',
          type: 'dict | str',
          optional: false,
          desc: 'Either a single dict mapping 1-char strings (or Unicode code points) to replacement strings/None, OR a string of characters to replace position-by-position using y.',
          examples: [
            { code: "'abba'.translate(str.maketrans('ab', 'ba'))", output: "'baab'", note: 'Simultaneous swap — does NOT clobber!' },
            { code: "'a1b2'.translate(str.maketrans({'1': 'one', '2': None}))", output: "'aoneb'", note: '1-arg dict: expand "1" and delete "2"' },
            { code: "'hi'.translate(str.maketrans('ab', 'x'))", output: 'ValueError: the first two maketrans arguments must have equal length' },
          ],
        },
        {
          name: 'y (to_chars)',
          type: 'str',
          optional: true,
          desc: 'String of replacement characters with the exact same length as x.',
          examples: [
            { code: "'DNA: ACGT'.translate(str.maketrans('ACGT', 'TGCA'))", output: "'DNA: TGCA'" },
            { code: "'123-45'.translate(str.maketrans('12345', 'abcde'))", output: "'abc-de'" },
          ],
        },
        {
          name: 'z (delete_chars)',
          type: 'str',
          optional: true,
          desc: 'String of characters to delete completely (mapped to None in the table). Pass "" for x and y to ONLY delete characters!',
          examples: [
            { code: "'(555) 123-4567'.translate(str.maketrans('', '', '()- '))", output: "'5551234567'", note: 'Delete multiple chars in one fast pass' },
            { code: "'hello, world!'.translate(str.maketrans('', '', ',!'))", output: "'hello world'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Strip all ASCII punctuation with string.punctuation',
          code: "import string\n'Hello, world! (2026)'.translate(str.maketrans('', '', string.punctuation))",
          output: "'Hello world 2026'",
        },
      ],
      gotchas: [
        'In 2- and 3-argument maketrans(x, y, z), x and y MUST have identical length (one-to-one character mapping) — use the 1-arg dict form to map a single character to a multi-character string.',
        'All replacements happen in a single simultaneous pass, so already-replaced characters are never re-processed.',
      ],
    },
    {
      id: 'expandtabs',
      name: 's.expandtabs()',
      syntax: 's.expandtabs()\ns.expandtabs(tabsize=8)',
      summary:
        'Replaces tab characters (\\t) with spaces up to the next tab stop (multiples of tabsize), aligning columns cleanly instead of blindly substituting a fixed number of spaces.',
      returns: 'A new str with \\t characters expanded to spaces. Does NOT mutate the original string (strings are immutable).',
      tip: 'Unlike s.replace("\\t", "    "), expandtabs(4) respects the current column position and resets at \\n or \\r.',
      equivalent: null,
      args: [
        {
          name: 'tabsize',
          type: 'int',
          optional: true,
          default: '8',
          desc: 'Width between tab stops (in characters). A tab advances to the next multiple of tabsize; if tabsize ≤ 0, tabs are removed.',
          examples: [
            { code: "'a\\tb\\tc'.expandtabs(4)", output: "'a   b   c'", note: "'a' is col 1 → 3 spaces to col 4" },
            { code: "'ab\\tc'.expandtabs(4)", output: "'ab  c'", note: "'ab' is col 2 → 2 spaces to col 4" },
            { code: "'01234567\\tx'.expandtabs()", output: "'01234567        x'", note: 'At col 8, default tabsize=8 adds 8 spaces' },
            { code: "'a\\tb'.expandtabs(0)", output: "'ab'", note: 'tabsize ≤ 0 deletes tabs' },
          ],
        },
      ],
      examples: [
        {
          title: 'Resets column counter on newlines',
          code: "'col1\\tcol2\\nx\\ty'.expandtabs(8)",
          output: "'col1    col2\\nx       y'",
        },
      ],
      gotchas: [
        'expandtabs(4) does NOT mean "replace every \\t with 4 spaces" — it pads to the next multiple of 4 (1 to 4 spaces depending on column position).',
      ],
    },
    {
      id: 're-sub',
      name: 're.sub()',
      syntax: 'import re\nre.sub(pattern, repl, string, count=0, flags=0)',
      summary:
        'Python’s regex replacement function (from the built-in re module). Replaces ALL regex matches by default and supports backreferences or a callback function.',
      returns: 'A new str with matches replaced. (Use re.subn() if you also want the count of replacements.) Does NOT mutate the original string.',
      tip: 're.sub(pat, repl, s) replaces ALL matches by default (count=0), just like JS str.replace(/pat/g, repl)!',
      equivalent: { lang: 'js', id: 'replace-callback', label: 'str.replace(re, fn)' },
      args: [
        {
          name: 'pattern',
          type: 'str | re.Pattern',
          optional: false,
          desc: 'Regex pattern (always prefer raw strings r"..." so backslashes like \\d are not interpreted as Python string escapes).',
          examples: [
            { code: "import re\nre.sub(r'\\d+', '#', 'a1 b22 c333')", output: "'a# b# c#'", note: 'Replaces all matches by default' },
            { code: "import re\nre.sub(r'\\s+', '-', 'a   b\\tc')", output: "'a-b-c'" },
          ],
        },
        {
          name: 'repl',
          type: 'str | callable',
          optional: false,
          desc: 'Replacement string (supports \\1, \\g<1>, \\g<name> backreferences) OR a function repl(match) receiving an re.Match object and returning a str.',
          examples: [
            { code: "import re\nre.sub(r'(\\w+) (\\w+)', r'\\2-\\1', 'foo bar')", output: "'bar-foo'", note: 'Backreferences use \\1 (not $1 like JS!)' },
            { code: "import re\nre.sub(r'\\d+', lambda m: str(int(m.group(0)) * 10), 'a1 b2')", output: "'a10 b20'", note: 'Callback receives re.Match object' },
          ],
        },
        {
          name: 'string',
          type: 'str',
          optional: false,
          desc: 'Input string to search and replace.',
          examples: [
            { code: "import re\nre.sub(r'cat', 'dog', 'Cat cat', flags=re.IGNORECASE)", output: "'dog dog'" },
            { code: "import re\nre.sub(r'\\d+', 'X', 'no digits')", output: "'no digits'", note: 'No match → unchanged copy' },
          ],
        },
        {
          name: 'count',
          type: 'int',
          optional: true,
          default: '0 (all matches)',
          desc: 'Maximum number of replacements. 0 means replace ALL; positive integer limits replacements from the left.',
          examples: [
            { code: "import re\nre.sub(r'a', 'o', 'banana', count=2)", output: "'bonona'" },
            { code: "import re\nre.sub(r'a', 'o', 'banana', count=1)", output: "'bonana'", note: 'First match only' },
          ],
        },
        {
          name: 'flags',
          type: 'int (re flags)',
          optional: true,
          default: '0',
          desc: 'Optional regex flags such as re.IGNORECASE (re.I), re.MULTILINE (re.M), or re.DOTALL (re.S).',
          examples: [
            { code: "import re\nre.sub(r'^#.*', '', '# comment\\ncode', flags=re.M)", output: "'\\ncode'" },
            { code: "import re\nre.sub(r'hello', 'hi', 'HELLO', flags=re.I)", output: "'hi'", note: 'Case-insensitive' },
          ],
        },
      ],
      examples: [
        {
          title: 'Callback with named capture groups',
          code: "import re\nvars = {'name': 'Ada', 'role': 'admin'}\nre.sub(r'\\{(\\w+)\\}', lambda m: vars.get(m.group(1), ''), 'Hi {name} ({role})')",
          output: "'Hi Ada (admin)'",
        },
      ],
      gotchas: [
        "Always use raw strings r'\\1' for backreferences! Without r, '\\1' is the ASCII SOH control character (\\x01), not group 1.",
        'Unlike JS (which uses $1 and $&), Python re.sub uses \\1 and \\g<0> in replacement strings — and if your callback returns non-str (e.g. an int), Python raises TypeError instead of auto-converting!',
      ],
    },
  ],
};
