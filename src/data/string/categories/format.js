// Formatting & interpolation — JS template literals, Intl, padding vs Python f-strings, .format(), %

export default {
  js: [
    {
      id: 'template-literals',
      name: '`Hello ${name}`',
      syntax: '`text ${expression} more text`\n`line 1\nline 2`\n`escape \\` and \\${x}`',
      summary:
        'Backtick-delimited strings (ES2015) that embed any JavaScript expression inside ${...} and naturally span multiple lines without \\n escapes. Coerces each interpolated value to a string automatically.',
      returns: 'A NEW formatted string. Strings are IMMUTABLE in JS — template literals never mutate any interpolated variables or existing strings.',
      tip: 'JS `Hello ${name}` === Python f"Hello {name}". Remember backticks (`), NOT single/double quotes!',
      equivalent: { lang: 'python', id: 'f-strings', label: 'f"Hello {name}"' },
      args: [
        {
          name: '${expression}',
          type: 'any expression',
          optional: true,
          desc: 'Any valid JS expression (variable, math, function call, ternary). Evaluated and converted with String(value). Objects without custom toString() turn into "[object Object]".',
          examples: [
            { code: "const name = 'Ada';\n`Hello, ${name}!`", output: "'Hello, Ada!'" },
            { code: 'const a = 3, b = 4;\n`${a} + ${b} = ${a + b}`', output: "'3 + 4 = 7'" },
            { code: 'const ok = true;\n`Status: ${ok ? "active" : "off"}`', output: "'Status: active'", note: 'Ternaries work cleanly inside ${}' },
            { code: 'const user = { id: 1 };\n`User: ${user}`', output: "'User: [object Object]'", note: 'Plain objects stringify poorly — use JSON.stringify(user)' },
          ],
        },
        {
          name: 'multiline & escaping (\\`, \\$)',
          type: 'literal text',
          optional: true,
          desc: 'Newlines inside backticks are preserved literally (including leading indentation!). Escape a literal backtick as \\` and a literal dollar-brace as \\${...}.',
          examples: [
            { code: '`line 1\nline 2`', output: "'line 1\\nline 2'", note: 'Actual newlines become \\n in the string' },
            { code: '`Use \\`backticks\\` and \\${expr}`', output: "'Use `backticks` and ${expr}'", note: 'Escaped backticks and ${}' },
            { code: '`Price: $50`', output: "'Price: $50'", note: '$ alone without { needs no escape' },
          ],
        },
      ],
      examples: [
        {
          title: 'Build an HTML snippet across multiple lines',
          code: "const title = 'Welcome', count = 3;\nconst html = `<div class=\"card\">\n  <h2>${title}</h2>\n  <p>${count} items</p>\n</div>`;\nhtml",
          output: "'<div class=\"card\">\\n  <h2>Welcome</h2>\\n  <p>3 items</p>\\n</div>'",
        },
        {
          title: 'Debug-style label (manual compared to Python f"{x=}")',
          code: 'const score = 95;\n`score=${score}`',
          output: "'score=95'",
        },
      ],
      gotchas: [
        'Using single or double quotes ("\${name}") does NOT interpolate — it stays literal text "${name}". You MUST use backticks (`).',
        'Multi-line template literals keep every space of indentation inside the string; trim or dedent if formatting matters.',
        'Arrays inside ${arr} call arr.toString(), joining items with commas ("1,2,3") without brackets.',
      ],
    },
    {
      id: 'tagged-templates',
      name: 'tag`...`',
      syntax: 'tag`Hello ${a} world ${b}`\nString.raw`C:\\new\\file.txt`',
      summary:
        'Calls a custom tag function with the literal template chunks as an array (plus a .raw property!) and each ${...} value as separate arguments. Powers SQL/HTML escaping libraries, CSS-in-JS, and the built-in String.raw.',
      returns: 'Whatever value the tag function returns (usually a NEW string, or an object/query). Strings are IMMUTABLE — the original template chunks are frozen.',
      tip: 'No direct built-in equivalent in Python 3.12 (HTML/SQL escaping uses helper functions or Markup libraries). String.raw`...` ≈ Python raw strings r"...".',
      equivalent: null,
      args: [
        {
          name: 'strings (1st param of tag)',
          type: 'TemplateStringsArray (frozen string[] with .raw)',
          optional: false,
          desc: 'Array of the static string parts split around ${...}. Always has length = values.length + 1. strings.raw holds the unescaped backslash text.',
          examples: [
            { code: 'function inspect(strings, ...values) {\n  return { parts: [...strings], values };\n}\nconst x = 10;\ninspect`val = ${x}!`', output: "{ parts: [ 'val = ', '!' ], values: [ 10 ] }" },
            { code: 'function showRaw(strings) {\n  return [strings[0], strings.raw[0]];\n}\nshowRaw`a\\nb`', output: "[ 'a\\nb', 'a\\\\nb' ]", note: 'strings.raw keeps literal \\n!' },
            { code: 'String.raw`C:\\Users\\new\\test`', output: "'C:\\\\Users\\\\new\\\\test'", note: 'Built-in tag preserves backslashes' },
          ],
        },
        {
          name: '...values (remaining params)',
          type: 'any[]',
          optional: true,
          desc: 'The evaluated results of each ${...} expression in order, passed as separate arguments after strings.',
          examples: [
            { code: 'function upper(strings, ...vals) {\n  return strings.reduce((acc, s, i) => acc + s + (vals[i] !== undefined ? String(vals[i]).toUpperCase() : ""), "");\n}\nupper`hi ${"ada"} and ${"bob"}!`', output: "'hi ADA and BOB!'" },
            { code: 'function safeHtml(strings, ...vals) {\n  const esc = v => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;");\n  return strings.reduce((acc, s, i) => acc + s + (i < vals.length ? esc(vals[i]) : ""), "");\n}\nsafeHtml`<p>${"<script>"}</p>`', output: "'<p>&lt;script&gt;</p>'" },
            { code: 'String.raw`line1\\nline2 ${1 + 1}`', output: "'line1\\\\nline2 2'", note: 'String.raw still interpolates ${...}!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Windows path or regex pattern with String.raw',
          code: 'const folder = "docs";\nString.raw`C:\\Users\\${folder}\\notes.txt`',
          output: "'C:\\\\Users\\\\docs\\\\notes.txt'",
        },
      ],
      gotchas: [
        'Do NOT put spaces/parentheses between the tag and backtick: tag(`...`) calls tag with a normal string, NOT a tagged template!',
        'String.raw`...` still evaluates ${...} — escape it as \\${...} if you want literal ${...} too.',
        'strings is frozen (Object.isFrozen(strings) === true) — trying to mutate strings[0] throws in strict mode.',
      ],
    },
    {
      id: 'number-intl-format',
      name: 'toFixed() / Intl.NumberFormat / DateTimeFormat',
      syntax: 'num.toFixed(digits)\nnew Intl.NumberFormat(locale, options).format(num)\nnew Intl.DateTimeFormat(locale, options).format(date)',
      summary:
        'Formats numbers, currencies, percentages, and dates into clean strings for display inside template literals. Unlike Python f"{x:,.2f}", JavaScript handles decimal rounding and locale formatting via Number and Intl APIs rather than inside ${...} syntax.',
      returns: 'A NEW formatted string. Original numbers, dates, and strings are IMMUTABLE and never modified.',
      tip: 'num.toFixed(2) ≈ Python f"{num:.2f}". For commas/currency, new Intl.NumberFormat("en-US").format(n) ≈ Python f"{n:,}".',
      equivalent: { lang: 'python', id: 'f-strings', label: 'f"{val:,.2f}"' },
      args: [
        {
          name: 'digits (in toFixed)',
          type: 'integer (0–100)',
          optional: true,
          default: '0',
          desc: 'Number of digits after the decimal point (pads with trailing zeros). Throws RangeError if < 0 or > 100.',
          examples: [
            { code: '(3.14159).toFixed(2)', output: "'3.14'" },
            { code: '(5).toFixed(2)', output: "'5.00'", note: 'Pads trailing zeros' },
            { code: '(1.005).toFixed(2)', output: "'1.00'", note: 'IEEE-754 float quirk: 1.005 is 1.0049999...' },
            { code: '(3.14).toFixed(-1)', output: 'RangeError: toFixed() digits argument must be between 0 and 100' },
          ],
        },
        {
          name: 'locale & options (Intl.NumberFormat / DateTimeFormat)',
          type: 'string | string[], object',
          optional: true,
          desc: 'BCP 47 locale tag (like "en-US", "de-DE") and formatting options (style: "currency" | "percent" | "decimal", currency, dateStyle, timeStyle, timeZone).',
          examples: [
            { code: 'const n = 1234567.89;\n`Total: ${new Intl.NumberFormat("en-US").format(n)}`', output: "'Total: 1,234,567.89'" },
            { code: 'new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(49.5)', output: "'$49.50'" },
            { code: 'new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1 }).format(0.846)', output: "'84.6%'" },
            { code: 'new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date("2026-03-15T00:00:00Z"))', output: "'Mar 15, 2026'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Reuse one Intl formatter for fast formatting in a loop',
          code: 'const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });\n[12, 1999.9].map(p => `Price: ${usd.format(p)}`)',
          output: "['Price: $12.00', 'Price: $1,999.90']",
        },
      ],
      gotchas: [
        'toFixed() returns a STRING, not a number — doing price.toFixed(2) + 1 concatenates "1" ("3.141") instead of adding!',
        '3.toFixed(2) is a SyntaxError because the dot looks like a decimal point; write (3).toFixed(2) or 3..toFixed(2).',
        'Intl.DateTimeFormat uses the local system timezone unless you specify timeZone (e.g. timeZone: "UTC").',
      ],
    },
    {
      id: 'pad-start-end',
      name: 'padStart() / padEnd()',
      syntax: 'str.padStart(targetLength, padString)\nstr.padEnd(targetLength, padString)',
      summary:
        'Pads the start (left) or end (right) of a string with spaces or a chosen fill string until it reaches targetLength. Great for zero-padding numbers (007) and aligning text columns.',
      returns: 'A NEW padded string (or a copy if already ≥ targetLength). Strings are IMMUTABLE — the original string is never modified.',
      tip: 's.padStart(10) ≈ Python f"{s:>10}" (or s.rjust(10)). s.padEnd(10) ≈ Python f"{s:<10}" (or s.ljust(10)).',
      equivalent: { lang: 'python', id: 'f-strings', label: 'f"{s:>10}" / f"{s:<10}"' },
      args: [
        {
          name: 'targetLength',
          type: 'integer ≥ 0',
          optional: false,
          desc: 'Desired minimum length of the returned string (in UTF-16 code units). If str.length >= targetLength, str is returned unchanged.',
          examples: [
            { code: "'42'.padStart(5, '0')", output: "'00042'" },
            { code: "'hi'.padEnd(5, '.')", output: "'hi...'" },
            { code: "'hello'.padStart(3, '0')", output: "'hello'", note: 'Already longer than 3 — never truncates!' },
          ],
        },
        {
          name: 'padString',
          type: 'string',
          optional: true,
          default: "' '",
          desc: 'String to repeat as padding (defaults to a single space " "). If too long, it is truncated to fit targetLength; if empty "", no padding is added.',
          examples: [
            { code: "'cat'.padStart(6)", output: "'   cat'", note: 'Defaults to spaces' },
            { code: "'7'.padStart(5, 'ab')", output: "'abab7'", note: 'Repeats and truncates to exact length' },
            { code: "'hi'.padEnd(5, '')", output: "'hi'", note: 'Empty padString adds nothing' },
          ],
        },
      ],
      examples: [
        {
          title: 'Align a receipt table with padEnd + padStart',
          code: "const rows = [['Apple', 1.5], ['Espresso', 3.25]];\nrows.map(([item, price]) => `${item.padEnd(10)}$${price.toFixed(2).padStart(5)}`).join('\\n')",
          output: "'Apple     $ 1.50\\nEspresso  $ 3.25'",
        },
      ],
      gotchas: [
        'padStart/padEnd count UTF-16 code units, so emojis (length 2) pad one space fewer than expected visually.',
        'Neither method ever shortens a string that is already longer than targetLength.',
      ],
    },
  ],

  python: [
    {
      id: 'f-strings',
      name: 'f"Hello {name}"',
      syntax: 'f"text {expr} more"\nf"{expr!r}" / f"{expr!s}" / f"{expr!a}"\nf"{expr:format_spec}"\nf"{expr=}"',
      summary:
        'Formatted string literals (Python 3.6+, enhanced in 3.8 & 3.12): prefix a string with f or F to embed expressions inside {...}, add debug labels with {x=}, convert with !r/!s/!a, and apply the format mini-language (:.2f, :>10, :,).',
      returns: 'A NEW formatted str. Strings are IMMUTABLE in Python — f-strings never modify original strings or interpolated variables.',
      tip: 'f"Hello {name}" ≈ JS `Hello ${name}`, but Python adds built-in formatting (:,.2f, :>10) and {x=} debugging right inside {...}!',
      equivalent: { lang: 'js', id: 'template-literals', label: '`Hello ${name}`' },
      args: [
        {
          name: '{expression}',
          type: 'expression',
          optional: false,
          desc: 'Any Python expression inside braces. Add trailing = (Python 3.8+) to print both expression and value: f"{x=}". Escape literal braces by doubling them: {{ and }}.',
          examples: [
            { code: "name = 'Ada'\nf'Hello, {name}!'", output: "'Hello, Ada!'" },
            { code: 'x = 42\nf"{x=}, {x * 2=}"', output: "'x=42, x * 2=84'", note: 'Debug = syntax (Python 3.8+)' },
            { code: 'f"Set braces: {{1, 2}}"', output: "'Set braces: {1, 2}'", note: 'Double {{ }} for literal braces' },
          ],
        },
        {
          name: '!conversion (!r, !s, !a)',
          type: 'conversion flag',
          optional: true,
          desc: 'Optional conversion applied BEFORE formatting: !s calls str() (default), !r calls repr() (great for showing quotes on strings), !a calls ascii().',
          examples: [
            { code: "word = 'hi'\nf'{word!r}'", output: '"\'hi\'"', note: '!r adds quotes via repr()' },
            { code: "s = 'café'\nf'{s!a}'", output: '"\'caf\\\\xe9\'"', note: '!a escapes non-ASCII' },
            { code: 'x = "test"\nf"{x=!r}"', output: '"x=\'test\'"', note: '= defaults to !r unless format spec given' },
          ],
        },
        {
          name: ':format_spec',
          type: 'format mini-language',
          optional: true,
          desc: 'Optional spec after colon: [[fill]align][sign][#][0][width][grouping][.precision][type]. Common specs: :.2f (2 decimals), :, (thousands), :>10 / :<10 / :^10 (align), :05d (zero-pad), :.1% (percent).',
          examples: [
            { code: 'pi = 3.14159\nf"{pi:.2f}"', output: "'3.14'", note: '2 decimal places' },
            { code: 'n = 1234567.5\nf"{n:,.2f}"', output: "'1,234,567.50'", note: 'Thousands separator + 2 decimals' },
            { code: 'word = "hi"\nf"{word:>5} | {word:<5} | {word:^6}"', output: "'   hi | hi    |   hi  '", note: 'Right, left, center alignment' },
            { code: 'n = 7\nf"{n:04d} | {0.856:.1%}"', output: "'0007 | 85.6%'", note: 'Zero-padding & percentage' },
          ],
        },
      ],
      examples: [
        {
          title: 'Aligned receipt rows with f-strings',
          code: "items = [('Apple', 1.5), ('Espresso', 3.25)]\n'\\n'.join(f'{name:<10}${price:>5.2f}' for name, price in items)",
          output: "'Apple     $ 1.50\\nEspresso  $ 3.25'",
        },
        {
          title: 'Raw f-string (rf"...") preserves backslashes',
          code: 'folder = "docs"\nrf"C:\\Users\\{folder}\\new"',
          output: "'C:\\\\Users\\\\docs\\\\new'",
        },
      ],
      gotchas: [
        'In Python < 3.12, backslashes were forbidden inside {...} and reusing the outer quote inside {...} raised SyntaxError (Python 3.12+ lifts both restrictions!).',
        'A dict literal inside {...} like f"{{\'a\': 1}}" needs spaces or double braces — otherwise {{ starts an escaped literal brace.',
        'Forgetting the f prefix leaves "{name}" as literal text.',
      ],
    },
    {
      id: 'str-format',
      name: 's.format()',
      syntax: 's.format(*args, **kwargs)',
      summary:
        'Formats a template string by replacing {} placeholders with positional or keyword arguments. Especially useful when the template string is stored in a variable, config file, or translation catalog.',
      returns: 'A NEW formatted str. Strings are IMMUTABLE — the template string s is never changed.',
      tip: 'Use f-strings for inline formatting; use s.format() when the template string comes from data or localization files.',
      equivalent: { lang: 'js', id: 'template-literals', label: '`...${...}`' },
      args: [
        {
          name: '*args',
          type: 'any',
          optional: true,
          desc: 'Positional values filling {} (auto-numbered 0, 1, 2…) or explicit {0}, {1} placeholders (which can be repeated or reordered).',
          examples: [
            { code: "'{} + {} = {}'.format(2, 3, 5)", output: "'2 + 3 = 5'" },
            { code: "'{1} before {0}, and {0} again'.format('A', 'B')", output: "'B before A, and A again'", note: 'Reorder or reuse by index' },
            { code: "'{0!r}'.format('hi')", output: '"\'hi\'"', note: 'Supports !r, !s, !a and :spec' },
            { code: "'{} {}'.format('only one')", output: 'IndexError: Replacement index 1 out of range for positional args tuple' },
          ],
        },
        {
          name: '**kwargs',
          type: 'keyword arguments',
          optional: true,
          desc: 'Named values filling {key} placeholders. You can also unpack a dict with .format(**data).',
          examples: [
            { code: "'{name}: {score:.1f}'.format(name='Ada', score=98.45)", output: "'Ada: 98.5'" },
            { code: "user = {'name': 'Lin', 'role': 'admin'}\n'{name} ({role})'.format(**user)", output: "'Lin (admin)'" },
            { code: "'{missing}'.format(name='Ada')", output: "KeyError: 'missing'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Dynamic format spec inside template',
          code: "'{val:{width}.{prec}f}'.format(val=3.14159, width=8, prec=2)",
          output: "'    3.14'",
        },
      ],
      gotchas: [
        'Never mix auto-numbered {} with explicit {0} in the same string — Python raises ValueError: cannot switch from automatic field numbering to manual field specification.',
        'Beware passing untrusted user input as the template string s: "{user.__class__}" can inspect object attributes! Use Template or restrict placeholders.',
      ],
    },
    {
      id: 'str-format-map',
      name: 's.format_map()',
      syntax: 's.format_map(mapping)',
      summary:
        'Works like s.format(**mapping), except it looks up keys directly in the mapping object without copying it into a dict. That makes it work with collections.defaultdict or custom mappings with __missing__ for safe fallback values.',
      returns: 'A NEW formatted str. Strings are IMMUTABLE — neither s nor mapping is mutated.',
      tip: 'No JS equivalent — choose s.format_map(d) over s.format(**d) when you want graceful defaults for missing keys.',
      equivalent: null,
      args: [
        {
          name: 'mapping',
          type: 'Mapping (dict, defaultdict, custom)',
          optional: false,
          desc: 'A dict or any mapping object implementing __getitem__. Unlike **mapping, custom __missing__(key) methods are called when a placeholder key is absent.',
          examples: [
            { code: "'{host}:{port}'.format_map({'host': 'localhost', 'port': 8080})", output: "'localhost:8080'" },
            { code: "from collections import defaultdict\ndata = defaultdict(lambda: 'N/A', name='Ada')\n'{name} — {city}'.format_map(data)", output: "'Ada — N/A'", note: 'Graceful fallback via defaultdict!' },
            { code: "'{name} — {city}'.format_map({'name': 'Ada'})", output: "KeyError: 'city'", note: 'Plain dict still raises KeyError' },
          ],
        },
      ],
      examples: [
        {
          title: 'Leave unknown placeholders intact with a custom dict',
          code: "class SafeDict(dict):\n    def __missing__(self, key):\n        return '{' + key + '}'\n\n'{greeting}, {user}!'.format_map(SafeDict(greeting='Hi'))",
          output: "'Hi, {user}!'",
        },
      ],
      gotchas: [
        'format_map() takes exactly ONE positional mapping argument — it does not accept extra *args or **kwargs.',
        'Just like format(), dot/bracket lookups inside templates still access attributes/items on values.',
      ],
    },
    {
      id: 'printf-percent',
      name: '% (printf formatting)',
      syntax: '"%s: %.2f" % (name, val)\n"%(key)s" % mapping',
      summary:
        'Python’s oldest C-style printf formatting operator (%). Still seen in older codebases and Python’s logging module (logger.info("User %s", name)), though f-strings and .format() are preferred for new string formatting.',
      returns: 'A NEW formatted str. Strings are IMMUTABLE — original template and operands are untouched.',
      tip: 'No built-in % string formatting in JS. Prefer f-strings in modern Python unless passing lazy format args to logging.',
      equivalent: null,
      args: [
        {
          name: 'values (right operand)',
          type: 'single value | tuple | dict',
          optional: false,
          desc: 'A single value (for one placeholder), a tuple matching each %s/%d/%f placeholder, or a dict for %(name)s placeholders. Escape literal % as %%.',
          examples: [
            { code: "'%s: %.2f' % ('pi', 3.14159)", output: "'pi: 3.14'" },
            { code: "'Hello, %s' % 'Ada'", output: "'Hello, Ada'", note: 'Single non-tuple value allowed for 1 placeholder' },
            { code: "'%(item)s costs $%(price).2f' % {'item': 'Tea', 'price': 2.5}", output: "'Tea costs $2.50'", note: 'Named dict placeholders' },
            { code: "'%s' % (1, 2)", output: 'TypeError: not all arguments converted during string formatting', note: 'Tuple length must match placeholders!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Wrap a single tuple in a 1-tuple to avoid TypeError',
          code: "pt = (3, 4)\n'Point: %s' % (pt,)",
          output: "'Point: (3, 4)'",
        },
      ],
      gotchas: [
        'Classic trap: "Data: %s" % my_tuple FAILS with TypeError if my_tuple has 2+ items because % unpacks tuples! Always wrap as (my_tuple,).',
        'Literal percent signs must be doubled: "100%% done" % () (whereas "100% done" % () raises ValueError: incomplete format).',
      ],
    },
  ],
};
