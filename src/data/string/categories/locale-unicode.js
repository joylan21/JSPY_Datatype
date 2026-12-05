// JavaScript String vs Python str — Locale comparison, locale casing, Unicode normalization & UTF-16 surrogates
// Python str has NO built-in locale/normalization/surrogate-repair methods directly on str — python is empty with pyEmptyNote.

export default {
  js: [
    {
      id: 'locale-compare',
      name: 'localeCompare()',
      syntax:
        'str.localeCompare(compareString)\nstr.localeCompare(compareString, locales)\nstr.localeCompare(compareString, locales, options)',
      summary:
        'Compares two strings using human language / locale rules instead of raw UTF-16 code unit order. Essential for alphabetical sorting, ignoring accents/case, and natural numeric ordering ("file2" before "file10").',
      returns:
        'A negative number if str comes before compareString, 0 if equal under the locale rules, or a positive number if str comes after. Strings are IMMUTABLE — never modifies either string.',
      tip: 'Python str has no built-in locale method; use locale.setlocale() + sorted(words, key=locale.strxfrm), or s1.casefold() == s2.casefold() for case-insensitive equality.',
      equivalent: null,
      args: [
        {
          name: 'compareString',
          type: 'string',
          optional: false,
          desc: 'The string against which the receiver string is compared.',
          examples: [
            { code: "'apple'.localeCompare('banana')", output: '-1', note: 'Negative: "apple" sorts before "banana"' },
            { code: "'banana'.localeCompare('apple')", output: '1', note: 'Positive: "banana" sorts after "apple"' },
            { code: "'apple'.localeCompare('apple')", output: '0', note: '0: equal' },
          ],
        },
        {
          name: 'locales',
          type: 'string | string[]',
          optional: true,
          desc: 'A BCP 47 language tag (like "en-US", "de-DE", "sv-SE") or array of tags. Defaults to the runtime’s default locale.',
          examples: [
            { code: "'ä'.localeCompare('z', 'de')", output: '-1', note: 'In German, ä sorts near a (before z)' },
            { code: "'ä'.localeCompare('z', 'sv')", output: '1', note: 'In Swedish, ä sorts after z' },
            { code: "'i'.localeCompare('İ', 'tr', { sensitivity: 'base' })", output: '0', note: 'Turkish dotted İ matches i at base sensitivity' },
          ],
        },
        {
          name: 'options',
          type: 'object',
          optional: true,
          desc: 'Intl.Collator options such as sensitivity ("base", "accent", "case", "variant") and numeric (true for natural number sorting).',
          examples: [
            { code: "'file2'.localeCompare('file10', undefined, { numeric: true })", output: '-1', note: '2 < 10 numerically (plain < says "file10" < "file2"!)' },
            { code: "'café'.localeCompare('cafe', 'en', { sensitivity: 'base' })", output: '0', note: 'Ignores both accents and case' },
            { code: "'café'.localeCompare('CAFÉ', 'en', { sensitivity: 'accent' })", output: '0', note: 'Checks accents, ignores case' },
            { code: "'café'.localeCompare('cafe', 'en', { sensitivity: 'accent' })", output: '1', note: 'Different accents → non-zero' },
          ],
        },
      ],
      examples: [
        {
          title: 'Natural sort of filenames with numeric: true',
          code: "const files = ['img10.png', 'img2.png', 'img1.png'];\nfiles.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));",
          output: "['img1.png', 'img2.png', 'img10.png']",
        },
        {
          title: 'Case- and accent-insensitive alphabetical sort',
          code: "['Éclair', 'apple', 'Banana'].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));",
          output: "['apple', 'Banana', 'Éclair']",
        },
      ],
      gotchas: [
        'Never check `=== -1` or `=== 1` — the ECMAScript spec only guarantees negative, 0, or positive (some engines return -2 or 2). Always check `< 0`, `=== 0`, or `> 0`.',
        'Calling localeCompare() inside a huge `.sort()` loop creates a collator on every comparison; for thousands of strings, reuse `new Intl.Collator(locales, options).compare`.',
        'Without `locales`, results depend on the user’s OS/browser locale — pass an explicit locale (like "en") when you need deterministic tests.',
      ],
    },
    {
      id: 'to-locale-lower-case',
      name: 'toLocaleLowerCase()',
      syntax: 'str.toLocaleLowerCase()\nstr.toLocaleLowerCase(locales)',
      summary:
        'Converts all characters in a string to lowercase according to locale-specific case mappings (such as Turkish dotted/dotless I). Falls back to standard Unicode lowercase when the locale has no special rule.',
      returns:
        'A NEW lowercase string. Strings are IMMUTABLE — the original string is never modified.',
      tip: 'Python str has no locale-aware casing method; Python uses s.lower() (default Unicode) or s.casefold() (aggressive caseless matching).',
      equivalent: null,
      args: [
        {
          name: 'locales',
          type: 'string | string[]',
          optional: true,
          desc: 'A BCP 47 locale tag (e.g. "tr", "az", "lt") or array of fallback tags. Omit to use the host’s current default locale.',
          examples: [
            { code: "'ISTANBUL'.toLocaleLowerCase('en-US')", output: "'istanbul'" },
            { code: "'ISTANBUL'.toLocaleLowerCase('tr')", output: "'ıstanbul'", note: 'Turkish uppercase I lowercases to dotless ı (U+0131)!' },
            { code: "'İSTANBUL'.toLocaleLowerCase('tr')", output: "'istanbul'", note: 'Turkish dotted İ lowercases to regular i' },
            { code: "'ΣΧΟΛΉ'.toLocaleLowerCase('el')", output: "'σχολή'", note: 'Greek final sigma handled properly' },
          ],
        },
      ],
      examples: [
        {
          title: 'Why Turkish needs toLocaleLowerCase("tr") instead of toLowerCase()',
          code: "const city = 'İZMİR';\n[city.toLowerCase(), city.toLocaleLowerCase('tr')]",
          output: "['i̇zmi̇r', 'izmir']",
        },
      ],
      gotchas: [
        'In Turkish ("tr") and Azerbaijani ("az"), ASCII "I" does NOT become "i" — it becomes dotless "ı" ("\\u0131"). Using plain `toLowerCase()` breaks Turkish text, while using `toLocaleLowerCase()` without an explicit locale can break ASCII identifiers like `"TITLE".toLocaleLowerCase()` on Turkish OS setups!',
        'When normalizing protocol keys or CSS/HTML keywords (not human text), always use plain `toLowerCase()`, not `toLocaleLowerCase()`.',
      ],
    },
    {
      id: 'to-locale-upper-case',
      name: 'toLocaleUpperCase()',
      syntax: 'str.toLocaleUpperCase()\nstr.toLocaleUpperCase(locales)',
      summary:
        'Converts all characters in a string to uppercase using locale-specific case rules. Most famous for turning Turkish lowercase "i" into dotted uppercase "İ" instead of ASCII "I".',
      returns:
        'A NEW uppercase string. Strings are IMMUTABLE — the original string is never modified.',
      tip: 'Python’s s.upper() has no locale parameter; for Turkish/locale-specific uppercasing in Python you need third-party libraries like PyICU.',
      equivalent: null,
      args: [
        {
          name: 'locales',
          type: 'string | string[]',
          optional: true,
          desc: 'A BCP 47 language tag (or array of tags) specifying which locale’s casing rules to apply. Defaults to the runtime’s locale.',
          examples: [
            { code: "'istanbul'.toLocaleUpperCase('en-US')", output: "'ISTANBUL'" },
            { code: "'istanbul'.toLocaleUpperCase('tr')", output: "'İSTANBUL'", note: 'Turkish lowercase i becomes dotted İ (U+0130)!' },
            { code: "'ısparta'.toLocaleUpperCase('tr')", output: "'ISPARTA'", note: 'Turkish dotless ı becomes ASCII I' },
            { code: "'straße'.toLocaleUpperCase('de-DE')", output: "'STRASSE'", note: 'German ß expands to SS' },
          ],
        },
      ],
      examples: [
        {
          title: 'Comparing plain toUpperCase() vs Turkish locale',
          code: "['i'.toUpperCase(), 'i'.toLocaleUpperCase('tr')]",
          output: "['I', 'İ']",
        },
      ],
      gotchas: [
        'Uppercasing can change string length! For example, `"straße".toLocaleUpperCase("de-DE")` turns 6 characters into 7 (`"STRASSE"`), and `"i".toLocaleUpperCase("lt")` can add combining dots.',
        'Passing an invalid BCP 47 tag like `"not_a_locale"` throws a `RangeError`.',
      ],
    },
    {
      id: 'normalize',
      name: 'normalize()',
      syntax: 'str.normalize()\nstr.normalize(form)',
      summary:
        'Returns the Unicode Normalization Form of a string so visually identical characters with different code-point encodings (like single "é" vs "e" + combining accent) compare equal.',
      returns:
        'A NEW normalized string. Strings are IMMUTABLE — the original string is never mutated.',
      tip: 'In Python, import `unicodedata` and call `unicodedata.normalize("NFC", s)` — the exact same 4 form names ("NFC", "NFD", "NFKC", "NFKD") apply!',
      equivalent: null,
      args: [
        {
          name: 'form',
          type: "'NFC' | 'NFD' | 'NFKC' | 'NFKD'",
          optional: true,
          default: "'NFC'",
          desc: 'Unicode normalization form: NFC (Canonical Composition, default), NFD (Canonical Decomposition), NFKC (Compatibility Composition), or NFKD (Compatibility Decomposition).',
          examples: [
            { code: "'\\u00e9' === 'e\\u0301'", output: 'false', note: 'Precomposed é vs e + combining acute look identical but differ!' },
            { code: "'\\u00e9'.normalize('NFC') === 'e\\u0301'.normalize('NFC')", output: 'true', note: 'NFC merges base + accent into one code point' },
            { code: "'\\u00e9'.normalize('NFD').length", output: '2', note: 'NFD splits é into "e" + "\\u0301"' },
            { code: "'\\uFB01'.normalize('NFKC')", output: "'fi'", note: 'NFKC decomposes ligatures (ﬁ → fi) and superscripts (² → 2)' },
            { code: "'abc'.normalize('INVALID')", output: 'RangeError: The normalization form should be one of NFC, NFD, NFKC, NFKD.', note: 'Invalid form throws RangeError' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safely comparing filenames or user input across macOS (NFD) and Windows/Linux (NFC)',
          code: "const macName = 'cafe\\u0301'; // NFD\nconst winName = 'caf\\u00e9'; // NFC\n[macName === winName, macName.normalize() === winName.normalize()]",
          output: '[false, true]',
        },
        {
          title: 'Strip accents by normalizing to NFD and removing combining marks',
          code: "'Crème Brûlée'.normalize('NFD').replace(/\\p{Diacritic}/gu, '')",
          output: "'Creme Brulee'",
        },
      ],
      gotchas: [
        'Use `NFC` or `NFD` when you must preserve exact meaning (e.g. math superscript `"x²"` stays `"x²"`). Use `NFKC` / `NFKD` only for search/matching because it converts `"²"` to `"2"` and `"½"` to `"1⁄2"`.',
        '`normalize()` does NOT remove accents on its own — it only standardizes whether accents are combined or separate.',
      ],
    },
    {
      id: 'is-well-formed',
      name: 'isWellFormed()',
      syntax: 'str.isWellFormed()',
      summary:
        'ES2024 method that checks whether a string is valid UTF-16 with no lone (unpaired) surrogate code units. Useful before passing strings to `encodeURIComponent()` or UTF-8 APIs that reject malformed surrogates.',
      returns:
        'A NEW boolean (`true` if every surrogate is properly paired, `false` if any lone surrogate exists). Strings are IMMUTABLE.',
      tip: 'Python 3 strings can also hold lone surrogates (via `surrogateescape`); test with `s.encode("utf-8")` (raises `UnicodeEncodeError`) or fix with `errors="replace"`.',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments and inspects all UTF-16 code units in the string for unpaired high (`0xD800`–`0xDBFF`) or low (`0xDC00`–`0xDFFF`) surrogates.',
          examples: [
            { code: "'hello world'.isWellFormed()", output: 'true' },
            { code: "'😀'.isWellFormed()", output: 'true', note: 'Valid surrogate pair (\\uD83D\\uDE00) is well-formed' },
            { code: "'\\uD800'.isWellFormed()", output: 'false', note: 'Lone high surrogate' },
            { code: "'ab\\uDC00cd'.isWellFormed()", output: 'false', note: 'Lone low surrogate' },
            { code: "'\\uDE00\\uD83D'.isWellFormed()", output: 'false', note: 'Reversed surrogate pair is still invalid' },
          ],
        },
      ],
      examples: [
        {
          title: 'Guard encodeURIComponent() against URIError from sliced emojis',
          code: "const broken = '😀'.slice(0, 1); // slices half a surrogate pair!\n[broken.isWellFormed(), broken.toWellFormed().isWellFormed()]",
          output: '[false, true]',
        },
      ],
      gotchas: [
        'Slicing a string in the middle of an emoji (`"😀".slice(0, 1)`) creates a lone surrogate, causing `encodeURIComponent()` to throw `URIError: URI malformed`!',
        'Added in ES2024 (Node 20+, modern Chrome/Firefox/Safari) — older browsers may require a polyfill.',
      ],
    },
    {
      id: 'to-well-formed',
      name: 'toWellFormed()',
      syntax: 'str.toWellFormed()',
      summary:
        'ES2024 method that repairs a malformed UTF-16 string by replacing every lone surrogate code unit with the Unicode replacement character U+FFFD (\'\uFFFD\'). Valid characters and complete emoji pairs are left untouched.',
      returns:
        'A NEW well-formed string. Strings are IMMUTABLE — the original string is never modified.',
      tip: 'In Python, repair lone surrogates with `s.encode("utf-8", errors="replace").decode("utf-8")` — it replaces each lone surrogate with the same `\uFFFD` (U+FFFD).',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: 'none',
          optional: true,
          desc: 'Takes no arguments. Scans for unpaired UTF-16 surrogates and substitutes `"\uFFFD"` (U+FFFD) for each one.',
          examples: [
            { code: "'a\\uD800b'.toWellFormed()", output: "'a\uFFFDb'", note: 'Lone high surrogate replaced with U+FFFD' },
            { code: "'\\uDC00'.toWellFormed()", output: "'\uFFFD'", note: 'Lone low surrogate replaced with U+FFFD' },
            { code: "'😀'.toWellFormed()", output: "'😀'", note: 'Valid surrogate pair is preserved untouched' },
            { code: "'\\uDE00\\uD83D'.toWellFormed()", output: "'\uFFFD\uFFFD'", note: 'Two unpaired surrogates in wrong order → two U+FFFD chars' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safely URL-encode untrusted text that might have a cut emoji',
          code: "const halfEmoji = 'Hi 😀'.slice(0, 4);\nencodeURIComponent(halfEmoji.toWellFormed())",
          output: "'Hi%20%EF%BF%BD'",
        },
      ],
      gotchas: [
        'If a string is already well-formed, `toWellFormed()` still guarantees a valid string with the exact same characters.',
        'It replaces broken surrogates with `\uFFFD` (`\\uFFFD`) rather than deleting them — if you want them removed instead, replace `/\\uFFFD/g` or strip surrogates directly.',
      ],
    },
  ],
  python: [],
  pyEmptyNote:
    'Python str has NO built-in locale-aware comparison, locale casing, Unicode normalization, or surrogate-repair methods directly on str — those live in standard-library modules or casefold():\n' +
    '• Locale-aware sorting/comparison → import locale; locale.setlocale(locale.LC_ALL, \'\'); sorted(words, key=locale.strxfrm)\n' +
    '• Unicode normalization (NFC / NFD / NFKC / NFKD) → import unicodedata; unicodedata.normalize(\'NFC\', s)\n' +
    '• Unicode case-insensitive comparison → s1.casefold() == s2.casefold()\n' +
    '• Checking/fixing broken UTF-16 surrogates → s.encode(\'utf-8\', errors=\'replace\').decode(\'utf-8\')',
};
