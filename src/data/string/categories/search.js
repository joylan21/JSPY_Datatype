// JavaScript String vs Python str — searching, matching & counting substrings

export default {
  js: [
    {
      id: 'includes',
      name: 'includes()',
      syntax: 'str.includes(searchString)\nstr.includes(searchString, position)',
      summary:
        'Checks whether a substring exists anywhere inside the string (or starting at a given position) and returns a boolean. Case-sensitive and strictly literal — it does not accept regular expressions.',
      returns: 'true if searchString is found, false otherwise. Does NOT mutate the string (strings are immutable).',
      tip: "'cat' in s in Python ≈ str.includes('cat') in JS — remember JS puts the string first and substring inside ( ), while Python writes sub in s.",
      equivalent: { lang: 'python', id: 'in-operator', label: 'sub in s' },
      args: [
        {
          name: 'searchString',
          type: 'string',
          optional: false,
          desc: 'The literal substring to look for. Non-strings are converted with String(), except a RegExp which throws a TypeError.',
          examples: [
            { code: "'JavaScript'.includes('Script')", output: 'true' },
            { code: "'JavaScript'.includes('script')", output: 'false', note: 'Case-sensitive!' },
            { code: "'hello'.includes('')", output: 'true', note: 'Empty string is always found' },
            { code: "'abc123'.includes(/\\d+/)", output: 'TypeError: First argument to String.prototype.includes must not be a regular expression' },
          ],
        },
        {
          name: 'position',
          type: 'integer ≥ 0',
          optional: true,
          default: '0',
          desc: 'The UTF-16 index at which to begin searching forward. Values < 0 are clamped to 0 (they do NOT count from the end).',
          examples: [
            { code: "'banana'.includes('nan', 2)", output: 'true', note: "Searches in 'nana'" },
            { code: "'banana'.includes('ban', 1)", output: 'false', note: "'ban' starts at 0, skipped" },
            { code: "'abc'.includes('a', -5)", output: 'true', note: 'Negative position clamps to 0' },
          ],
        },
      ],
      examples: [
        {
          title: 'Case-insensitive check',
          code: "const msg = 'Error: File Not Found';\nmsg.toLowerCase().includes('not found')",
          output: 'true',
        },
        {
          title: 'Check multiple allowed words',
          code: "const url = 'https://example.com/api';\n['api', 'v2'].some(word => url.includes(word))",
          output: 'true',
        },
      ],
      gotchas: [
        'Unlike Array.includes(), str.includes() throws a TypeError if you pass a RegExp. Use /pattern/.test(str) or str.search(/pattern/) !== -1 for regex checks.',
        "Passing undefined or no argument searches for the literal string 'undefined': 'undefined'.includes() → true.",
        'str.includes(5) coerces 5 to "5" ("50".includes(5) → true), whereas Python 5 in "50" raises TypeError.',
      ],
    },
    {
      id: 'index-of',
      name: 'indexOf()',
      syntax: 'str.indexOf(searchString)\nstr.indexOf(searchString, position)',
      summary:
        'Finds the first (leftmost) UTF-16 index where a substring starts, or returns -1 if it is not present. Classic pre-ES6 way to check membership via !== -1, and still essential when you need the match position.',
      returns: 'A zero-based integer index, or -1 if not found. Does NOT mutate the string (strings are immutable).',
      tip: 'str.indexOf(sub) === Python s.find(sub) — both return -1 when missing, unlike Python s.index() which raises ValueError.',
      equivalent: { lang: 'python', id: 'find', label: 's.find()' },
      args: [
        {
          name: 'searchString',
          type: 'string',
          optional: false,
          desc: 'Substring to locate. Searching for "" returns 0 (or position clamped to [0, str.length]). Any non-string (even a RegExp!) is coerced to a string via String().',
          examples: [
            { code: "'banana'.indexOf('na')", output: '2', note: 'First occurrence starts at index 2' },
            { code: "'banana'.indexOf('xyz')", output: '-1', note: 'Not found → -1' },
            { code: "'hello'.indexOf('')", output: '0', note: 'Empty string matches immediately at 0' },
            { code: "'hello'.indexOf('', 99)", output: '5', note: 'Clamped to str.length (5)' },
          ],
        },
        {
          name: 'position',
          type: 'integer',
          optional: true,
          default: '0',
          desc: 'Start index for the forward search. Values < 0 clamp to 0; values ≥ str.length only match "" (returning str.length) and return -1 for non-empty strings.',
          examples: [
            { code: "'banana'.indexOf('na', 3)", output: '4', note: 'Skips index 2, finds second "na" at 4' },
            { code: "'banana'.indexOf('ba', -10)", output: '0', note: 'Negative position clamps to 0' },
            { code: "'banana'.indexOf('a', 100)", output: '-1', note: 'Start past end → -1' },
          ],
        },
      ],
      examples: [
        {
          title: 'Find second occurrence',
          code: "const s = 'a-b-c';\nconst first = s.indexOf('-');\ns.indexOf('-', first + 1)",
          output: '3',
        },
        {
          title: 'Slice before a delimiter',
          code: "const email = 'ada@example.com';\nemail.slice(0, email.indexOf('@'))",
          output: "'ada'",
        },
      ],
      gotchas: [
        "0 is falsy in JS! Never write if (str.indexOf('a')) — when 'a' is at index 0, that evaluates as false. Always compare !== -1 or use includes().",
        "indexOf() does NOT throw on a RegExp like includes() does — instead it silently turns /a/ into the string '/a/'!",
        'Indexes count UTF-16 code units, so an emoji like "👋" counts as 2 positions: "👋hi".indexOf("hi") → 2.',
      ],
    },
    {
      id: 'last-index-of',
      name: 'lastIndexOf()',
      syntax: 'str.lastIndexOf(searchString)\nstr.lastIndexOf(searchString, position)',
      summary:
        'Searches backwards from the end (or from a given position) and returns the highest starting index of the substring, or -1 if missing.',
      returns: 'The last matching zero-based index, or -1 if not found. Does NOT mutate the string (strings are immutable).',
      tip: 'Similar to Python s.rfind(), EXCEPT arg 2 in JS is the max starting index, while arg 2 & 3 in Python s.rfind(sub, start, end) define a slice.',
      equivalent: { lang: 'python', id: 'rfind', label: 's.rfind()' },
      args: [
        {
          name: 'searchString',
          type: 'string',
          optional: false,
          desc: 'Literal substring to search for from right to left. Empty string "" returns str.length (or position if smaller).',
          examples: [
            { code: "'banana'.lastIndexOf('na')", output: '4' },
            { code: "'banana'.lastIndexOf('xyz')", output: '-1' },
            { code: "'hello'.lastIndexOf('')", output: '5', note: 'Matches at the very end (str.length)' },
          ],
        },
        {
          name: 'position',
          type: 'integer',
          optional: true,
          default: '+Infinity',
          desc: 'Maximum starting index to consider. Matches that start at index ≤ position are eligible (even if the match extends past position). Negative values clamp to 0.',
          examples: [
            { code: "'banana'.lastIndexOf('na', 3)", output: '2', note: 'Match at 4 is > 3, so returns 2' },
            { code: "'banana'.lastIndexOf('nan', 2)", output: '2', note: 'Starts at 2 (≤ 2), even though it ends at 4' },
            { code: "'hello'.lastIndexOf('h', -5)", output: '0', note: 'Negative position clamps to 0, still checks index 0!' },
            { code: "'hello'.lastIndexOf('e', -5)", output: '-1', note: 'Only index 0 is checked; "e" is at 1 → -1' },
          ],
        },
      ],
      examples: [
        {
          title: 'Extract file extension or filename',
          code: "const path = 'src/utils/format.js';\npath.slice(path.lastIndexOf('/') + 1)",
          output: "'format.js'",
        },
        {
          title: 'Works safely even when delimiter is absent',
          code: "const name = 'readme';\nname.slice(name.lastIndexOf('/') + 1)",
          output: "'readme'",
        },
      ],
      gotchas: [
        'position caps the START index of the match, not the end index: "hello".lastIndexOf("ell", 1) returns 1 even though "ell" runs through index 3.',
        'Passing a negative position does NOT search from the end — it clamps to 0, so only a match starting at index 0 can succeed.',
      ],
    },
    {
      id: 'starts-with',
      name: 'startsWith()',
      syntax: 'str.startsWith(searchString)\nstr.startsWith(searchString, position)',
      summary:
        'Tests whether a string begins with the exact characters of a given prefix, optionally starting the check at a later offset.',
      returns: 'true if the string starts with searchString at position, otherwise false. Does NOT mutate the string (strings are immutable).',
      tip: 'Unlike Python s.startswith((a, b)), JS startsWith() only takes ONE string — use prefixes.some(p => s.startsWith(p)) for multiple prefixes.',
      equivalent: { lang: 'python', id: 'startswith', label: 's.startswith()' },
      args: [
        {
          name: 'searchString',
          type: 'string',
          optional: false,
          desc: 'Prefix characters to match. Throws a TypeError if passed a RegExp.',
          examples: [
            { code: "'https://site.dev'.startsWith('https://')", output: 'true' },
            { code: "'https://site.dev'.startsWith('HTTP')", output: 'false', note: 'Case-sensitive' },
            { code: "'abc'.startsWith('')", output: 'true' },
            { code: "'abc'.startsWith(/^a/)", output: 'TypeError: First argument to String.prototype.startsWith must not be a regular expression' },
          ],
        },
        {
          name: 'position',
          type: 'integer ≥ 0',
          optional: true,
          default: '0',
          desc: 'Zero-based index where the prefix check begins (acts as if the string started at this index). Negative values clamp to 0.',
          examples: [
            { code: "'hello world'.startsWith('world', 6)", output: 'true' },
            { code: "'hello'.startsWith('hello', 1)", output: 'false' },
            { code: "'hello'.startsWith('he', -3)", output: 'true', note: 'Clamped to 0' },
          ],
        },
      ],
      examples: [
        {
          title: 'Check multiple allowed prefixes',
          code: "const url = 'http://localhost:3000';\n['http://', 'https://'].some(p => url.startsWith(p))",
          output: 'true',
        },
      ],
      gotchas: [
        'Passing an array like str.startsWith(["http", "https"]) does NOT check multiple prefixes — JS coerces the array to "http,https" and checks for that literal string!',
        'Throws TypeError on a RegExp; use /^prefix/.test(str) when you need pattern matching or case-insensitivity.',
      ],
    },
    {
      id: 'ends-with',
      name: 'endsWith()',
      syntax: 'str.endsWith(searchString)\nstr.endsWith(searchString, endPosition)',
      summary:
        'Tests whether a string ends with the exact characters of a given suffix. An optional second argument lets you pretend the string is truncated at a specific length.',
      returns: 'true if the string ends with searchString, otherwise false. Does NOT mutate the string (strings are immutable).',
      tip: 'Watch arg 2: JS endsWith(sub, endPosition) truncates the end, while Python endswith(sub, start, end) takes start first!',
      equivalent: { lang: 'python', id: 'endswith', label: 's.endswith()' },
      args: [
        {
          name: 'searchString',
          type: 'string',
          optional: false,
          desc: 'Suffix characters to match. Throws a TypeError if passed a RegExp.',
          examples: [
            { code: "'photo.png'.endsWith('.png')", output: 'true' },
            { code: "'photo.PNG'.endsWith('.png')", output: 'false', note: 'Case-sensitive' },
            { code: "'abc'.endsWith('')", output: 'true' },
          ],
        },
        {
          name: 'endPosition',
          type: 'integer ≥ 0',
          optional: true,
          default: 'str.length',
          desc: 'Treats the string as if its length were endPosition (so only str.slice(0, endPosition) is checked). Values > str.length clamp to str.length; values ≤ 0 clamp to 0.',
          examples: [
            { code: "'hello world'.endsWith('hello', 5)", output: 'true', note: "Checks 'hello' (first 5 chars)" },
            { code: "'hello'.endsWith('ll', 4)", output: 'true', note: "Checks 'hell'" },
            { code: "'hello'.endsWith('lo', 99)", output: 'true', note: 'Clamped to str.length (5)' },
            { code: "'hello'.endsWith('o', -1)", output: 'false', note: 'Clamped to 0 (empty prefix)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Validate image extensions',
          code: "const file = 'avatar.webp';\n['.png', '.jpg', '.webp'].some(ext => file.toLowerCase().endsWith(ext))",
          output: 'true',
        },
      ],
      gotchas: [
        'Unlike startsWith() and indexOf(), arg 2 is an END length (exclusive upper bound), NOT a start index.',
        'Like startsWith(), passing an array coerces it to a comma-joined string instead of checking each suffix.',
      ],
    },
    {
      id: 'search',
      name: 'search()',
      syntax: 'str.search(regexp)',
      summary:
        'Searches a string for the first match of a regular expression and returns its starting index, or -1 if no match is found. Think of it as the regex-powered cousin of indexOf().',
      returns: 'Zero-based index of the first regex match, or -1 if not found. Does NOT mutate the string (strings are immutable).',
      tip: 'Use str.search(re) when you only need the index of the first regex match; in Python you would use re.search(pattern, s).start().',
      equivalent: null,
      args: [
        {
          name: 'regexp',
          type: 'RegExp | string',
          optional: false,
          desc: 'A regular expression to test against the string. If a non-RegExp (such as a string) is passed, JS implicitly converts it via new RegExp(regexp).',
          examples: [
            { code: "'order #429 shipped'.search(/\\d+/)", output: '7', note: "'429' starts at index 7" },
            { code: "'Hello'.search(/world/i)", output: '-1', note: 'No match → -1' },
            { code: "'abc'.search('[0-9]')", output: '-1', note: 'String is compiled into /[0-9]/' },
            { code: "'price: $5'.search('$5')", output: '-1', note: "String '$5' becomes regex /$5/ (end-of-string), NOT literal!" },
          ],
        },
      ],
      examples: [
        {
          title: 'Find first uppercase letter',
          code: "'camelCaseWord'.search(/[A-Z]/)",
          output: '5',
        },
        {
          title: 'Ignores /g flag and lastIndex',
          code: "const re = /\\d/g;\nre.lastIndex = 4;\n'a1b2c3'.search(re)",
          output: '1',
        },
      ],
      gotchas: [
        "Passing a plain string converts it to new RegExp(str), so regex metacharacters like '.', '+', or '$' are treated as regex syntax — use indexOf() for literal strings.",
        'search() always finds the FIRST match regardless of the /g flag or the regex lastIndex property.',
      ],
    },
    {
      id: 'match',
      name: 'match()',
      syntax: 'str.match(regexp)',
      summary:
        'Matches a string against a regular expression and returns either the detailed first match (without /g) or an array of all matched substrings (with /g). Returns null if nothing matches.',
      returns: 'An array of matches (with extra .index/.input/.groups properties if /g is omitted), or null when there is no match. Does NOT mutate the string (strings are immutable).',
      tip: 'No match returns null (NOT []), so guard with ?? [] before checking .length or looping!',
      equivalent: null,
      args: [
        {
          name: 'regexp',
          type: 'RegExp | string',
          optional: false,
          desc: 'Pattern to match. Non-RegExp values are converted via new RegExp(regexp). Behavior changes dramatically depending on whether the /g flag is set.',
          examples: [
            { code: "'id=42'.match(/(\\w+)=(\\d+)/)", output: "['id=42', 'id', '42', index: 0, input: 'id=42', groups: undefined]", note: 'Without /g: full match + capture groups' },
            { code: "'a1 b22 c333'.match(/\\d+/g)", output: "['1', '22', '333']", note: 'With /g: array of all matches (no capture groups!)' },
            { code: "'hello'.match(/\\d+/g)", output: 'null', note: 'No match returns null, NOT []!' },
            { code: "'2026-12-02'.match(/(?<year>\\d{4})-(?<month>\\d{2})/).groups", output: "{ year: '2026', month: '12' }" },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe word count with ?? []',
          code: "const text = '   ';\n(text.match(/\\w+/g) ?? []).length",
          output: '0',
        },
      ],
      gotchas: [
        'When there are zero matches, match() returns null — calling str.match(/\\d+/g).length throws a TypeError! Always use ?.length or (str.match(...) ?? []).',
        'Adding the /g flag drops all capture groups and .index metadata! Use matchAll() when you need BOTH all matches AND capture groups.',
      ],
    },
    {
      id: 'match-all',
      name: 'matchAll()',
      syntax: 'str.matchAll(regexp)',
      summary:
        'Returns an iterator of every match in the string, keeping full details (capture groups, named groups, and .index) for every single match — solving the big limitation of match(/.../g).',
      returns: 'A single-use RegExpStringIterator yielding match result arrays. Does NOT mutate the string (strings are immutable).',
      tip: 'Spread [...str.matchAll(re)] to get an array of all match objects; requires the /g flag or it throws a TypeError!',
      equivalent: null,
      args: [
        {
          name: 'regexp',
          type: 'RegExp (with /g flag)',
          optional: false,
          desc: 'A RegExp that MUST have the global (/g) flag set (or a string, which is converted to a global RegExp). Missing /g throws a TypeError.',
          examples: [
            { code: "[...'a=1, b=2'.matchAll(/(\\w)=(\\d)/g)].map(m => [m[1], m[2], m.index])", output: "[['a', '1', 0], ['b', '2', 5]]" },
            { code: "[...'hello'.matchAll(/\\d+/g)]", output: '[]', note: 'No matches safely yields an empty array when spread' },
            { code: "'a1b2'.matchAll(/\\d/)", output: 'TypeError: String.prototype.matchAll called with a non-global RegExp argument', note: 'Missing /g flag!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Extract named groups from every match',
          code: "const tags = '#js #python';\n[...tags.matchAll(/#(?<tag>\\w+)/g)].map(m => m.groups.tag)",
          output: "['js', 'python']",
        },
      ],
      gotchas: [
        'Forgetting the /g flag throws a TypeError immediately.',
        'matchAll() returns an iterator, NOT an array — it is consumed once if you loop over it, so convert with [...str.matchAll(re)] if you need .length or multiple passes.',
      ],
    },
  ],

  python: [
    {
      id: 'in-operator',
      name: 'in / not in',
      syntax: 'sub in s\nsub not in s',
      summary:
        'The Pythonic way to check whether a substring appears anywhere inside a string. Reads like plain English and returns True or False.',
      returns: 'bool (True or False). Does NOT mutate either string (strings are immutable).',
      tip: "'cat' in s === JS s.includes('cat') — always prefer in over s.find(...) != -1 when you only need a True/False answer.",
      equivalent: { lang: 'js', id: 'includes', label: 'str.includes()' },
      args: [
        {
          name: 'sub',
          type: 'str',
          optional: false,
          desc: 'The substring to look for. Must be a str — Python will NOT auto-convert numbers.',
          examples: [
            { code: "'Script' in 'JavaScript'", output: 'True' },
            { code: "'script' in 'JavaScript'", output: 'False', note: 'Case-sensitive' },
            { code: "'' in 'hello'", output: 'True', note: 'Empty string is in every string' },
            { code: "5 in '50'", output: "TypeError: 'in <string>' requires string as left operand, not int" },
          ],
        },
        {
          name: 's',
          type: 'str',
          optional: false,
          desc: 'The string being searched. Unlike list membership (which checks exact item equality), in on a str checks for any contiguous substring.',
          examples: [
            { code: "'err' not in 'all good'", output: 'True' },
            { code: "'ana' in 'banana'", output: 'True' },
          ],
        },
      ],
      examples: [
        {
          title: 'Case-insensitive substring check',
          code: "msg = 'Error: File Not Found'\n'not found' in msg.lower()",
          output: 'True',
        },
        {
          title: 'Check any of several substrings',
          code: "url = 'https://example.com/api'\nany(w in url for w in ('api', 'v2'))",
          output: 'True',
        },
      ],
      gotchas: [
        "in checks substrings on str, unlike on list/tuple/set where it checks exact element equality: 'a' in 'cat' is True, whereas 'a' in ['cat'] is False.",
        'Both operands must be str; 5 in "50" raises TypeError instead of coercing 5 to "5" like JS includes().',
      ],
    },
    {
      id: 'find',
      name: 's.find()',
      syntax: 's.find(sub)\ns.find(sub, start)\ns.find(sub, start, end)',
      summary:
        'Returns the lowest index in the string where substring sub is found, or -1 if it is missing. Supports optional slice bounds start and end.',
      returns: 'Non-negative int index if found, or -1 if not found. Does NOT mutate the string (strings are immutable).',
      tip: 's.find(sub) === JS str.indexOf(sub). Only use find() when you actually need the index — use sub in s for boolean checks.',
      equivalent: { lang: 'js', id: 'index-of', label: 'str.indexOf()' },
      args: [
        {
          name: 'sub',
          type: 'str',
          optional: false,
          desc: 'Substring to search for. Raises TypeError if not a str.',
          examples: [
            { code: "'banana'.find('na')", output: '2' },
            { code: "'banana'.find('xyz')", output: '-1', note: 'Missing → -1' },
            { code: "'hello'.find('')", output: '0' },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Start index of the slice s[start:end] to search. Negative values count from the end of the string (unlike JS indexOf!).',
          examples: [
            { code: "'banana'.find('na', 3)", output: '4' },
            { code: "'banana'.find('a', -3)", output: '3', note: 'Starts searching 3 chars from the end' },
          ],
        },
        {
          name: 'end',
          type: 'int',
          optional: true,
          default: 'len(s)',
          desc: 'Exclusive stop index of the slice s[start:end]. The entire match must fit before end.',
          examples: [
            { code: "'banana'.find('na', 0, 3)", output: '-1', note: "Slice 'ban' does not contain 'na'" },
            { code: "'banana'.find('na', 0, 4)", output: '2', note: "Slice 'bana' contains 'na' at 2" },
          ],
        },
      ],
      examples: [
        {
          title: 'Guard against -1 before slicing',
          code: "s = 'user:ada'\ni = s.find(':')\ns[i + 1:] if i != -1 else ''",
          output: "'ada'",
        },
      ],
      gotchas: [
        'Never test truthiness with if s.find(sub): — index 0 is falsy AND -1 is TRUTHY in Python! Always compare != -1, or use sub in s.',
        'Returned index is always relative to the full string s, even when start > 0.',
      ],
    },
    {
      id: 'rfind',
      name: 's.rfind()',
      syntax: 's.rfind(sub)\ns.rfind(sub, start)\ns.rfind(sub, start, end)',
      summary:
        'Returns the highest index in the string (or within the slice s[start:end]) where substring sub is found, or -1 if missing.',
      returns: 'Non-negative int index of the rightmost match, or -1 if not found. Does NOT mutate the string (strings are immutable).',
      tip: 'Differs from JS lastIndexOf(sub, pos): Python rfind(sub, start, end) searches inside the slice s[start:end], so the whole match must lie before end.',
      equivalent: { lang: 'js', id: 'last-index-of', label: 'str.lastIndexOf()' },
      args: [
        {
          name: 'sub',
          type: 'str',
          optional: false,
          desc: 'Substring to find from the right.',
          examples: [
            { code: "'banana'.rfind('na')", output: '4' },
            { code: "'banana'.rfind('xyz')", output: '-1' },
            { code: "'hello'.rfind('')", output: '5' },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Inclusive left bound of the search slice s[start:end]. Supports negative indices.',
          examples: [
            { code: "'banana'.rfind('a', 0, 4)", output: '3', note: "Rightmost 'a' in 'bana'" },
            { code: "'hello'.rfind('l', 1, 3)", output: '2', note: "Searches 'el' (indices 1..2)" },
          ],
        },
        {
          name: 'end',
          type: 'int',
          optional: true,
          default: 'len(s)',
          desc: 'Exclusive right bound of the search slice s[start:end].',
          examples: [
            { code: "'banana'.rfind('na', 0, 5)", output: '2', note: "Match at 4..5 doesn't fit in [0:5], so finds 2" },
            { code: "'banana'.rfind('na', 0, -1)", output: '2', note: 'Negative end excludes the last character' },
          ],
        },
      ],
      examples: [
        {
          title: 'Get filename after last slash',
          code: "path = 'src/utils/format.py'\npath[path.rfind('/') + 1:]",
          output: "'format.py'",
        },
      ],
      gotchas: [
        'Unlike JS lastIndexOf(sub, pos) where a match only needs to START at or before pos, Python rfind(sub, 0, end) requires the ENTIRE match to end before end.',
        '-1 is truthy in Python! Always compare != -1.',
      ],
    },
    {
      id: 'index',
      name: 's.index() / s.rindex()',
      syntax: 's.index(sub)\ns.index(sub, start, end)\ns.rindex(sub, start, end)',
      summary:
        'Work identically to find() and rfind() — returning the first or last index of sub — EXCEPT they raise a ValueError instead of returning -1 when the substring is not found.',
      returns: 'Non-negative int index if found; raises ValueError if missing. Does NOT mutate the string (strings are immutable).',
      tip: 'JS has no throwing equivalent of index()/rindex() — JS indexOf() and lastIndexOf() always return -1 like Python find()/rfind().',
      equivalent: { lang: 'js', id: 'index-of', label: 'str.indexOf()' },
      args: [
        {
          name: 'sub',
          type: 'str',
          optional: false,
          desc: 'Substring to locate. Raises ValueError if absent.',
          examples: [
            { code: "'banana'.index('na')", output: '2' },
            { code: "'banana'.rindex('na')", output: '4' },
            { code: "'banana'.index('xyz')", output: 'ValueError: substring not found' },
            { code: "'banana'.rindex('xyz')", output: 'ValueError: substring not found' },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Inclusive start index of slice s[start:end]. Supports negative indices.',
          examples: [
            { code: "'banana'.index('na', 3)", output: '4' },
            { code: "'banana'.rindex('na', 0, 4)", output: '2' },
          ],
        },
        {
          name: 'end',
          type: 'int',
          optional: true,
          default: 'len(s)',
          desc: 'Exclusive end index of slice s[start:end].',
          examples: [
            { code: "'banana'.index('na', 0, 3)", output: 'ValueError: substring not found' },
            { code: "'banana'.index('na', 0, 4)", output: '2' },
          ],
        },
      ],
      examples: [
        {
          title: 'Use when a missing delimiter is an error',
          code: "header = 'Content-Type: text/html'\ncolon = header.index(':')\nheader[:colon], header[colon + 2:]",
          output: "('Content-Type', 'text/html')",
        },
      ],
      gotchas: [
        'Forgetting to catch ValueError crashes your program when input lacks the substring — use find() or partition() for untrusted input.',
      ],
    },
    {
      id: 'startswith',
      name: 's.startswith()',
      syntax: 's.startswith(prefix)\ns.startswith(prefix, start)\ns.startswith(prefix, start, end)',
      summary:
        'Checks if the string (or slice s[start:end]) starts with the given prefix — or with ANY prefix in a tuple of prefixes!',
      returns: 'bool (True or False). Does NOT mutate the string (strings are immutable).',
      tip: "Python superpower: s.startswith(('http://', 'https://')) accepts a tuple directly; in JS you have to write ['http://', 'https://'].some(p => s.startsWith(p)).",
      equivalent: { lang: 'js', id: 'starts-with', label: 'str.startsWith()' },
      args: [
        {
          name: 'prefix',
          type: 'str | tuple of str',
          optional: false,
          desc: 'A single prefix string or a tuple of candidate prefix strings. Passing a list raises TypeError.',
          examples: [
            { code: "'https://site.dev'.startswith('https://')", output: 'True' },
            { code: "'http://site.dev'.startswith(('http://', 'https://'))", output: 'True', note: 'Tuple of prefixes!' },
            { code: "'http://site.dev'.startswith(['http://', 'https://'])", output: 'TypeError: startswith first arg must be str or a tuple of str, not list' },
            { code: "'abc'.startswith('')", output: 'True' },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Index where the check starts (slice s[start:end]). Supports negative indices.',
          examples: [
            { code: "'hello world'.startswith('world', 6)", output: 'True' },
            { code: "'hello world'.startswith('world', -5)", output: 'True' },
          ],
        },
        {
          name: 'end',
          type: 'int',
          optional: true,
          default: 'len(s)',
          desc: 'Exclusive end index of the slice s[start:end].',
          examples: [
            { code: "'hello'.startswith('hell', 0, 4)", output: 'True' },
            { code: "'hello'.startswith('hello', 0, 4)", output: 'False' },
          ],
        },
      ],
      examples: [
        {
          title: 'Filter comment lines',
          code: "lines = ['# title', 'name = ada', '// note']\n[ln for ln in lines if not ln.startswith(('#', '//'))]",
          output: "['name = ada']",
        },
      ],
      gotchas: [
        'Multiple prefixes MUST be wrapped in a tuple (...), NOT a list [...] — a list raises TypeError.',
        "Watch out for 1-element tuples: ('a',) needs a trailing comma, otherwise ('a') is just a string.",
      ],
    },
    {
      id: 'endswith',
      name: 's.endswith()',
      syntax: 's.endswith(suffix)\ns.endswith(suffix, start)\ns.endswith(suffix, start, end)',
      summary:
        'Checks if the string (or slice s[start:end]) ends with the given suffix — or with ANY suffix in a tuple of suffixes!',
      returns: 'bool (True or False). Does NOT mutate the string (strings are immutable).',
      tip: 'In Python, arg 2 is start and arg 3 is end (s.endswith(suf, start, end)); in JS, arg 2 is endPosition (str.endsWith(suf, end)).',
      equivalent: { lang: 'js', id: 'ends-with', label: 'str.endsWith()' },
      args: [
        {
          name: 'suffix',
          type: 'str | tuple of str',
          optional: false,
          desc: 'A single suffix string or a tuple of candidate suffix strings. Lists raise TypeError.',
          examples: [
            { code: "'photo.png'.endswith('.png')", output: 'True' },
            { code: "'avatar.webp'.endswith(('.png', '.jpg', '.webp'))", output: 'True' },
            { code: "'photo.png'.endswith(['.png', '.jpg'])", output: 'TypeError: endswith first arg must be str or a tuple of str, not list' },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Start index of slice s[start:end]. Note: a match cannot start before start.',
          examples: [
            { code: "'hello'.endswith('llo', 2)", output: 'True' },
            { code: "'hello'.endswith('llo', 3)", output: 'False', note: "Slice 'lo' is too short for 'llo'" },
          ],
        },
        {
          name: 'end',
          type: 'int',
          optional: true,
          default: 'len(s)',
          desc: 'Exclusive end index of slice s[start:end]. Equivalent to JS endsWith(sub, endPosition) when start is 0.',
          examples: [
            { code: "'hello world'.endswith('hello', 0, 5)", output: 'True' },
            { code: "'hello world'.endswith('world', 0, 5)", output: 'False', note: "Only checks slice 'hello'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Case-insensitive file extension check',
          code: "filename = 'REPORT.PDF'\nfilename.lower().endswith(('.pdf', '.docx'))",
          output: 'True',
        },
      ],
      gotchas: [
        'Multiple suffixes require a tuple, not a list.',
        'Passing only 2 arguments s.endswith(suf, pos) sets START (not end!) — pass s.endswith(suf, 0, end) to truncate the right side.',
      ],
    },
    {
      id: 'count',
      name: 's.count()',
      syntax: 's.count(sub)\ns.count(sub, start)\ns.count(sub, start, end)',
      summary:
        'Counts how many non-overlapping times substring sub appears in the string (or in slice s[start:end]).',
      returns: 'int ≥ 0. Does NOT mutate the string (strings are immutable).',
      tip: 'JS has no built-in str.count() — in JS you usually write (str.match(/sub/g) ?? []).length or str.split(sub).length - 1.',
      equivalent: null,
      args: [
        {
          name: 'sub',
          type: 'str',
          optional: false,
          desc: 'Substring to count (non-overlapping, left-to-right). Counting "" returns len(slice) + 1.',
          examples: [
            { code: "'banana'.count('na')", output: '2' },
            { code: "'aaaa'.count('aa')", output: '2', note: 'Non-overlapping: indices 0..1 and 2..3' },
            { code: "'aaa'.count('aa')", output: '1', note: 'Non-overlapping: only index 0..1!' },
            { code: "'abc'.count('')", output: '4', note: 'Empty string matches len(s) + 1 gaps' },
          ],
        },
        {
          name: 'start',
          type: 'int',
          optional: true,
          default: '0',
          desc: 'Inclusive start index of slice s[start:end].',
          examples: [
            { code: "'banana'.count('a', 2)", output: '2', note: "Counts in 'nana'" },
            { code: "'banana'.count('a', -3)", output: '2', note: 'Negative start counts from 3 chars before end' },
          ],
        },
        {
          name: 'end',
          type: 'int',
          optional: true,
          default: 'len(s)',
          desc: 'Exclusive end index of slice s[start:end].',
          examples: [
            { code: "'banana'.count('a', 0, 4)", output: '2', note: "Counts in 'bana'" },
            { code: "'banana'.count('a', 0, -1)", output: '2', note: 'Excludes final "a"' },
          ],
        },
      ],
      examples: [
        {
          title: 'Count words or delimiters',
          code: "csv_row = 'a,b,c,d'\ncsv_row.count(',') + 1",
          output: '4',
        },
      ],
      gotchas: [
        "Matches are NON-OVERLAPPING: 'aaa'.count('aa') is 1, not 2.",
        "Counting the empty string '' returns len(s) + 1 (not 0): 'abc'.count('') == 4.",
      ],
    },
  ],
};
