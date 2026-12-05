// JavaScript Object vs Python dict — reading properties, safe defaults, unpacking & size

export default {
  js: [
    {
      id: 'dot-notation',
      name: 'obj.key',
      syntax: 'obj.key\nobj.nested.key',
      summary:
        'The cleanest, most common way to read a known property whose name is a valid JavaScript identifier. Remember: JavaScript looks up the LITERAL property name after the dot (not a variable!), and returns undefined if it does not exist.',
      returns: 'The property’s value (own or inherited), or undefined if not found. Does NOT mutate the object.',
      tip: 'obj.name ≈ Python d["name"] — CRITICAL difference: Python dicts do NOT support d.name dot notation (that looks up dict methods and raises AttributeError)!',
      equivalent: { lang: 'python', id: 'bracket-lookup', label: "d['key']" },
      args: [
        {
          name: 'key (identifier)',
          type: 'valid JS identifier',
          optional: false,
          desc: 'Static property name starting with a letter, _, or $ (no spaces, hyphens, or leading digits). Accessing a property on null or undefined throws TypeError.',
          examples: [
            { code: "const user = { name: 'Ada', role: 'admin' };\nuser.name", output: "'Ada'" },
            { code: "const user = { name: 'Ada' };\nuser.age", output: 'undefined', note: 'Missing property → undefined (no error!)' },
            { code: "const cfg = { db: { port: 5432 } };\ncfg.db.port", output: '5432', note: 'Chained dot lookup' },
            { code: 'const u = null;\nu.name', output: "TypeError: Cannot read properties of null (reading 'name')" },
          ],
        },
      ],
      examples: [
        {
          title: 'Classic beginner bug: variable key with dot notation',
          code: "const user = { name: 'Ada' };\nconst key = 'name';\n[user.key, user[key]]",
          output: "[undefined, 'Ada']",
        },
      ],
      gotchas: [
        'obj.key ALWAYS looks up the literal property named "key"! When your key is stored in a variable, you MUST use bracket notation: obj[key].',
        'Dot notation also reads inherited prototype properties: ({}).toString returns Object.prototype.toString, NOT undefined!',
        'Keys with spaces, hyphens, or leading numbers (obj.first-name, obj.0) are syntax or subtraction bugs — use obj["first-name"] and obj["0"].',
      ],
    },
    {
      id: 'bracket-notation',
      name: 'obj[expr]',
      syntax: 'obj[key]\nobj[expression]',
      summary:
        'Evaluates any expression inside square brackets to compute the property key at runtime. Required whenever your key is in a variable, computed dynamically, a Symbol, or contains spaces/hyphens/leading digits.',
      returns: 'The property’s value, or undefined if the key does not exist. Does NOT mutate the object.',
      tip: 'obj[k] ≈ Python d[k], EXCEPT missing keys quietly return undefined in JS instead of raising KeyError like Python!',
      equivalent: { lang: 'python', id: 'bracket-lookup', label: 'd[key]' },
      args: [
        {
          name: 'expr',
          type: 'string | symbol | any (coerced to string)',
          optional: false,
          desc: 'Expression evaluated to produce the key. Non-Symbol values (numbers, booleans, arrays, objects) are automatically converted to strings via String(expr).',
          examples: [
            { code: "const u = { 'first-name': 'Ada', 0: 'zero' };\n[u['first-name'], u[0]]", output: "['Ada', 'zero']" },
            { code: "const lang = 'py';\n({ js: 'Node', py: 'CPython' })[lang]", output: "'CPython'", note: 'Dynamic variable lookup' },
            { code: "({ a: 1 })['missing']", output: 'undefined', note: 'Missing key → undefined (never KeyError)' },
            { code: 'const o = {};\no[{ id: 1 }] = 99;\nObject.keys(o)', output: "['[object Object]']", note: 'Object keys coerce to "[object Object]"!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Computed key lookup with template literal',
          code: "const env = 'prod';\nconst urls = { api_dev: 'localhost', api_prod: 'api.example.com' };\nurls[`api_${env}`]",
          output: "'api.example.com'",
        },
      ],
      gotchas: [
        'Forgetting quotes inside brackets — obj[name] instead of obj["name"] — looks up a variable called name and throws ReferenceError if it doesn’t exist!',
        'Numeric keys and numeric strings collide in plain objects: obj[1] and obj["1"] read the exact same property (unlike Python where d[1] and d["1"] are separate!).',
        'Watch out for prototype keys on user input: ({})["constructor"] returns [Function: Object]! Use Object.hasOwn(obj, k) ? obj[k] : undefined or Object.create(null).',
      ],
    },
    {
      id: 'optional-chaining',
      name: 'obj?.a?.b / obj?.[k]',
      syntax: 'obj?.prop\nobj?.[expr]\nobj.method?.()',
      summary:
        'Safely walks nested properties when intermediate values might be null or undefined. The instant a reference before ?. is null or undefined, JavaScript short-circuits the rest of the chain and returns undefined instead of crashing.',
      returns: 'The target property’s value, or undefined if any ?. link in the chain is null or undefined. Does NOT mutate the object.',
      tip: 'obj?.a?.b ≈ Python (d.get("a") or {}).get("b") — built-in first-class syntax in JS (something Python still lacks as an operator!).',
      equivalent: { lang: 'python', id: 'nested-get', label: "d.get('a', {}).get('b')" },
      args: [
        {
          name: '?.prop / ?.[expr] / ?.()',
          type: 'optional chain link',
          optional: false,
          desc: 'Checks ONLY for null or undefined on the left-hand value. Note the dot BEFORE brackets or parens in dynamic/method forms: obj?.[key] and obj.fn?.().',
          examples: [
            { code: 'const user = { profile: null };\nuser?.profile?.avatar?.url', output: 'undefined', note: 'Short-circuits cleanly at null' },
            { code: "const data = { items: { first: 42 } };\nconst k = 'first';\ndata?.items?.[k]", output: '42', note: 'Dynamic bracket form uses ?.[' },
            { code: 'const obj = {};\nobj.onSave?.()', output: 'undefined', note: 'Calls method only if defined' },
            { code: 'const obj = { onSave: 123 };\nobj.onSave?.()', output: 'TypeError: obj.onSave is not a function', note: 'Non-nullish non-function still throws!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Combine ?. with ?? for safe nested fallback',
          code: "const res = { meta: null };\nres?.meta?.page ?? 1",
          output: '1',
        },
      ],
      gotchas: [
        'Syntax trap: dynamic optional bracket access requires a dot BEFORE the bracket — write obj?.[k], NOT obj?[k] (which parses as ternary ?)!',
        'You CANNOT assign to an optional chain: obj?.a = 1 is a SyntaxError.',
        'Overusing ?. everywhere can hide real bugs where an object is supposed to exist — only place ?. on links that can legitimately be null/undefined.',
      ],
    },
    {
      id: 'nullish-coalescing',
      name: 'obj[k] ?? fallback',
      syntax: 'obj[key] ?? defaultValue\nobj?.a?.b ?? defaultValue',
      summary:
        'Returns the right-hand fallback ONLY when the left side is null or undefined — preserving valid falsy values like 0, "", false, and NaN that the older || operator accidentally wipes out!',
      returns: 'The left-hand value if neither null nor undefined; otherwise evaluates and returns fallback. Does NOT mutate the object.',
      tip: 'obj[k] ?? def ≈ Python d.get(k, def) — with one subtle twist: ?? also falls back when obj[k] is explicitly null or undefined, whereas Python d.get("k", def) returns None if {"k": None}!',
      equivalent: { lang: 'python', id: 'get', label: 'd.get(k, fallback)' },
      args: [
        {
          name: 'fallback',
          type: 'any (lazily evaluated)',
          optional: false,
          desc: 'Expression evaluated ONLY when the left side is null or undefined (short-circuiting). Cannot be mixed directly with && or || without parentheses.',
          examples: [
            { code: "const cfg = { retries: 0, label: '', debug: false };\n[cfg.retries ?? 3, cfg.label ?? 'default', cfg.debug ?? true]", output: "[0, '', false]", note: '0, "", and false are KEPT (unlike ||)!' },
            { code: "const cfg = { retries: 0 };\ncfg.retries || 3", output: '3', note: 'TRAP with ||: 0 is falsy so || overwrites it with 3!' },
            { code: "({ a: undefined, b: null }).a ?? 'fallback'", output: "'fallback'" },
            { code: "({}).missing ?? 'fallback'", output: "'fallback'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Lazy fallback — right side runs only when needed',
          code: 'let calls = 0;\nconst val = ({ count: 5 }).count ?? (++calls, 99);\n[val, calls]',
          output: '[5, 0]',
        },
      ],
      gotchas: [
        'Subtle difference vs Python d.get(k, def): in JS, ({ a: null }).a ?? 10 returns 10. In Python, {"a": None}.get("a", 10) returns None because the key "a" exists! Use Object.hasOwn(obj, k) ? obj[k] : def if null/undefined are valid stored values.',
        'Mixing ?? with && or || without parens (a || b ?? c) is a SyntaxError — write (a || b) ?? c.',
      ],
    },
    {
      id: 'destructuring',
      name: 'const { a, ...rest } = obj',
      syntax: 'const { a, b } = obj\nconst { a: alias, c = defaultVal } = obj\nconst { nested: { x }, ...rest } = obj',
      summary:
        'Extracts multiple properties by key name into local variables in one declarative statement — complete with variable renaming (key: newName), = defaults for undefined properties, deep nested unpacking, and ...rest object collection.',
      returns: 'Binds extracted local variables; ...rest creates a NEW plain Object of remaining own enumerable keys. Does NOT mutate obj.',
      tip: 'const { a, b } = obj ≈ Python a, b = itemgetter("a", "b")(d) — JS object destructuring is vastly richer than Python here (Python has no native {a, b} = d assignment syntax outside match/case!).',
      equivalent: { lang: 'python', id: 'itemgetter', label: "itemgetter('a', 'b')(d)" },
      args: [
        {
          name: 'key / key: alias',
          type: 'property pattern',
          optional: false,
          desc: 'Matches property key on obj. Write sourceKey: targetVar to rename (remember: sourceKey comes FIRST, the new variable name comes AFTER the colon!).',
          examples: [
            { code: "const { name, age } = { name: 'Ada', age: 36 };\n[name, age]", output: "['Ada', 36]" },
            { code: "const { name: userName } = { name: 'Ada' };\nuserName", output: "'Ada'", note: 'Reads .name into variable userName' },
            { code: 'const { a } = null;', output: "TypeError: Cannot destructure property 'a' of 'null' as it is null." },
          ],
        },
        {
          name: '= defaultVal',
          type: 'any',
          optional: true,
          desc: 'Used ONLY when the property is missing or strictly undefined. Note: if the property is null, the default does NOT trigger!',
          examples: [
            { code: 'const { role = "viewer", count = 10 } = { count: 0 };\n[role, count]', output: "['viewer', 0]" },
            { code: 'const { theme = "dark" } = { theme: null };\ntheme', output: 'null', note: 'TRAP: null is NOT undefined, so default is skipped!' },
          ],
        },
        {
          name: '...rest',
          type: 'rest property (must be last)',
          optional: true,
          desc: 'Collects all remaining own enumerable properties not already named in the pattern into a brand-new plain object — super handy for omitting a key immutably!',
          examples: [
            { code: "const { password, ...safeUser } = { id: 1, name: 'Ada', password: 'secret' };\nsafeUser", output: "{ id: 1, name: 'Ada' }", note: 'Clean immutable key omit!' },
            { code: 'const { a: { x = 1 } = {} } = {};\nx', output: '1', note: 'Nested destructuring with = {} guard' },
          ],
        },
      ],
      examples: [
        {
          title: 'Destructuring directly inside function parameters',
          code: 'function connect({ host = "localhost", port = 5432 } = {}) {\n  return `${host}:${port}`;\n}\n[connect({ port: 8080 }), connect()]',
          output: "['localhost:8080', 'localhost:5432']",
        },
      ],
      gotchas: [
        'Rename direction trap: const { id: userId } = user creates userId (NOT id!). Read the colon as "id AS userId".',
        '= defaults trigger ONLY on undefined, NOT on null! ({ x = 5 } = { x: null } leaves x === null).',
        'Reassigning existing variables without const/let requires parentheses: ({ a, b } = obj); — without parens JS sees { as a code block!',
      ],
    },
    {
      id: 'keys-length',
      name: 'Object.keys(obj).length',
      syntax: 'Object.keys(obj).length',
      summary:
        'Plain JavaScript objects do NOT have a built-in .length or .size property! Counting Object.keys(obj).length is the standard idiom to get the number of own enumerable string-keyed properties.',
      returns: 'A non-negative integer count of own enumerable string keys. Does NOT mutate obj.',
      tip: 'Object.keys(obj).length ≈ Python len(d) — O(n) in JS (allocates keys array) vs O(1) instant header read in Python (and JS Map.size)!',
      equivalent: { lang: 'python', id: 'len', label: 'len(d)' },
      args: [
        {
          name: 'obj',
          type: 'object',
          optional: false,
          desc: 'Object whose own enumerable string keys are counted. Throws TypeError on null or undefined; coerces primitives (e.g. strings count character indexes).',
          examples: [
            { code: 'Object.keys({ a: 1, b: 2, c: 3 }).length', output: '3' },
            { code: 'Object.keys({}).length', output: '0', note: 'Empty object → 0' },
            { code: "const sym = Symbol('s');\nObject.keys({ a: 1, [sym]: 2 }).length", output: '1', note: 'Symbol keys are NOT counted by Object.keys!' },
            { code: 'Object.keys(null).length', output: 'TypeError: Cannot convert undefined or null to object' },
          ],
        },
      ],
      examples: [
        {
          title: 'Check if a plain object is empty',
          code: 'const isEmpty = (o) => Object.keys(o).length === 0;\n[isEmpty({}), isEmpty({ a: undefined })]',
          output: '[true, false]',
        },
      ],
      gotchas: [
        'BIG trap for Python & Array devs: ({ a: 1, b: 2 }).length is undefined (unless the object literally has a key named "length")!',
        'Unlike Python where bool({}) is False, an empty object {} in JavaScript is TRUTHY (Boolean({}) === true)! Never write if (obj) to check for non-empty.',
        'Symbol keys and non-enumerable properties are ignored by Object.keys() — use Reflect.ownKeys(obj).length if you need to count every own key including Symbols.',
      ],
    },
  ],

  python: [
    {
      id: 'bracket-lookup',
      name: 'd[key]',
      syntax: 'd[key]\nd[outer][inner]',
      summary:
        'Reads the value stored under key using square brackets in O(1) average hash-table time. Unlike JavaScript, Python dicts are strict: looking up a missing key immediately raises KeyError, and dot notation (d.key) does NOT read dict entries!',
      returns: 'The value mapped to key. Does NOT mutate the dictionary (on a plain dict).',
      tip: 'd["name"] ≈ JS obj.name / obj["name"] — NEVER write d.name on a Python dict (that looks up methods like d.get and raises AttributeError!), and missing keys raise KeyError instead of returning undefined.',
      equivalent: { lang: 'js', id: 'bracket-notation', label: 'obj[key]' },
      args: [
        {
          name: 'key',
          type: 'Hashable',
          optional: false,
          desc: 'Exact hashable key to look up. Missing keys raise KeyError; unhashable keys (like a list) raise TypeError.',
          examples: [
            { code: "user = {'name': 'Ada', 'age': 36}\nuser['name']", output: "'Ada'" },
            { code: "{'a': 1}['missing']", output: "KeyError: 'missing'", note: 'Strict! Raises KeyError instead of None' },
            { code: "d = {'name': 'Ada'}\nd.name", output: "AttributeError: 'dict' object has no attribute 'name'", note: 'NO dot access on Python dicts!' },
            { code: "{}[[1, 2]]", output: "TypeError: unhashable type: 'list'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Numeric, string, and tuple keys are distinct in Python',
          code: "d = {1: 'int', '1': 'str', (0, 1): 'tuple'}\n[d[1], d['1'], d[(0, 1)]]",
          output: "['int', 'str', 'tuple']",
        },
      ],
      gotchas: [
        '#1 JS-to-Python mistake: writing user.name instead of user["name"]! In Python, dots access object attributes/methods (like user.keys), never dictionary keys (use dataclasses, NamedTuple, or types.SimpleNamespace if you want dot attributes).',
        'Because True == 1 and False == 0 with equal hashes, {1: "yes"}[True] returns "yes"!',
        'Use d[key] when the key MUST exist (so bugs fail loudly), and d.get(key) when the key is genuinely optional.',
      ],
    },
    {
      id: 'get',
      name: 'd.get()',
      syntax: 'd.get(key)\nd.get(key, default)',
      summary:
        'Safe, non-throwing lookup method: returns d[key] if key is in the dictionary, or default (which defaults to None) if key is missing — never raising KeyError.',
      returns: 'The value for key if key is in d, else default (None by default). Never mutates d.',
      tip: 'd.get(k, fallback) ≈ JS obj[k] ?? fallback — except d.get() ONLY uses fallback when k is absent (if d = {"k": None}, d.get("k", 99) still returns None!).',
      equivalent: { lang: 'js', id: 'nullish-coalescing', label: 'obj[k] ?? default' },
      args: [
        {
          name: 'key',
          type: 'Hashable',
          optional: false,
          desc: 'Key to search for using hash lookup (still must be hashable!).',
          examples: [
            { code: "{'name': 'Ada'}.get('name')", output: "'Ada'" },
            { code: "{'name': 'Ada'}.get('age')", output: 'None', note: 'Missing key → None (no KeyError!)' },
            { code: '{}.get([1, 2])', output: "TypeError: unhashable type: 'list'", note: 'Unhashable key still raises TypeError' },
          ],
        },
        {
          name: 'default',
          type: 'Any',
          optional: true,
          default: 'None',
          desc: 'Fallback value returned when key is NOT in d. Warning: like any normal function argument, this expression is eagerly evaluated BEFORE .get() runs!',
          examples: [
            { code: "scores = {'ada': 0}\n[scores.get('ada', 100), scores.get('bob', 100)]", output: '[0, 100]', note: '0 is preserved properly!' },
            { code: "{'a': None}.get('a', 'fallback')", output: 'None', note: 'SUBTLE: key "a" exists, so None is returned, NOT "fallback"!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Clean one-line frequency tally without defaultdict',
          code: "counts = {}\nfor ch in 'aba':\n    counts[ch] = counts.get(ch, 0) + 1\ncounts",
          output: "{'a': 2, 'b': 1}",
        },
      ],
      gotchas: [
        'Huge gotcha with API JSON containing nulls: if data = {"user": None}, data.get("user", "Guest") returns None (NOT "Guest") because the key "user" IS present! Use data.get("user") or "Guest" (or x if (x := data.get("user")) is not None else "Guest") when None should also trigger fallback.',
        'Unlike JS ??, the 2nd argument in d.get(k, expensive_call()) is evaluated EAGERLY every time even when k exists! Use d[k] if k in d else expensive_call() for costly fallbacks.',
      ],
    },
    {
      id: 'len',
      name: 'len(d)',
      syntax: 'len(d)',
      summary:
        'Built-in function returning the number of key-value pairs currently stored in the dictionary. Unlike JavaScript’s O(n) Object.keys(obj).length, Python stores the entry count directly on the dict struct so len(d) is always instant O(1)!',
      returns: 'A non-negative int (number of top-level keys). Does NOT mutate d.',
      tip: 'len(d) ≈ JS Object.keys(obj).length (or map.size) — instant O(1) in Python, and empty dicts {} are falsy in Python!',
      equivalent: { lang: 'js', id: 'keys-length', label: 'Object.keys(obj).length' },
      args: [
        {
          name: 's (d)',
          type: 'dict | Mapping',
          optional: false,
          desc: 'Dictionary whose top-level key count is returned. Nested dict keys are not counted.',
          examples: [
            { code: "len({'a': 1, 'b': 2, 'c': 3})", output: '3' },
            { code: 'len({})', output: '0' },
            { code: "len({'nested': {'x': 1, 'y': 2}})", output: '1', note: 'Counts top-level keys only' },
          ],
        },
      ],
      examples: [
        {
          title: 'Idiomatic Python emptiness check (empty dict is falsy!)',
          code: "empty = {}\nfilled = {'a': 1}\n[not empty, bool(filled)]",
          output: '[True, True]',
        },
      ],
      gotchas: [
        'In Python, bool({}) is False (in JS, Boolean({}) is true!). Prefer if not d: over if len(d) == 0:.',
        'Dicts have no .length or .size attribute — d.length raises AttributeError.',
      ],
    },
    {
      id: 'nested-get',
      name: "d.get('a', {}).get('b')",
      syntax: "d.get('a', {}).get('b')\n(d.get('a') or {}).get('b')",
      summary:
        'Python has no built-in ?. optional-chaining operator (PEP 505 was deferred), so chaining .get(key, {}) with an empty dict fallback is the classic idiom for safely reading nested dictionary paths.',
      returns: 'The nested value if every intermediate dict exists, or None (or final default) otherwise. Does NOT mutate d.',
      tip: '(d.get("a") or {}).get("b") ≈ JS obj?.a?.b — use (d.get("a") or {}) instead of d.get("a", {}) whenever JSON keys can hold None!',
      equivalent: { lang: 'js', id: 'optional-chaining', label: 'obj?.a?.b' },
      args: [
        {
          name: 'chained .get(..., {})',
          type: 'dict fallback chain',
          optional: false,
          desc: 'Each intermediate step falls back to {} so the next .get() always has a dict to call on; the final .get() supplies your desired default.',
          examples: [
            { code: "data = {'user': {'profile': {'city': 'London'}}}\ndata.get('user', {}).get('profile', {}).get('city')", output: "'London'" },
            { code: "data = {}\ndata.get('user', {}).get('profile', {}).get('city', 'Unknown')", output: "'Unknown'", note: 'Missing outer keys resolve cleanly' },
            { code: "data = {'user': None}\ndata.get('user', {}).get('city')", output: "AttributeError: 'NoneType' object has no attribute 'get'", note: 'TRAP when intermediate value is explicitly None!' },
            { code: "data = {'user': None}\n(data.get('user') or {}).get('city', 'Unknown')", output: "'Unknown'", note: 'FIX: (d.get("user") or {}) handles explicit None safely!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Reusable deep_get helper for arbitrary path depth',
          code: "def deep_get(d, *keys, default=None):\n    for k in keys:\n        if not isinstance(d, dict):\n            return default\n        d = d.get(k, default)\n    return d\n\ndeep_get({'a': {'b': 42}}, 'a', 'b')",
          output: '42',
        },
      ],
      gotchas: [
        '#1 production Python bug with JSON APIs: if payload = {"user": None}, payload.get("user", {}).get("id") CRASHES with AttributeError because payload.get("user", {}) returns None! Always write (payload.get("user") or {}).get("id") or a helper function.',
      ],
    },
    {
      id: 'itemgetter',
      name: "itemgetter('a', 'b')(d)",
      syntax: "from operator import itemgetter\na, b = itemgetter('a', 'b')(d)",
      summary:
        'Python lacks JS-style const { a, b } = d assignment destructuring, so operator.itemgetter() is the cleanest standard-library tool for unpacking multiple specific keys at once — and doubles as a blazingly fast C-speed sort key for lists of dicts!',
      returns: 'A single value when given 1 key, or a tuple of values when given 2+ keys. Raises KeyError if any key is missing. Does NOT mutate d.',
      tip: 'a, b = itemgetter("a", "b")(d) ≈ JS const { a, b } = obj (in Python 3.10+, match d: case {"a": a, "b": b}: also unpacks dicts in pattern matching!).',
      equivalent: { lang: 'js', id: 'destructuring', label: 'const { a, b } = obj' },
      args: [
        {
          name: '*items (keys)',
          type: 'Hashable, ...',
          optional: false,
          desc: 'One or more dictionary keys to extract. Returns a reusable callable getter(d) that fetches those keys from any mapping.',
          examples: [
            { code: "from operator import itemgetter\nuser = {'name': 'Ada', 'age': 36, 'role': 'admin'}\nname, role = itemgetter('name', 'role')(user)\n[name, role]", output: "['Ada', 'admin']" },
            { code: "from operator import itemgetter\nitemgetter('name')({'name': 'Ada'})", output: "'Ada'", note: '1 key returns plain value (NOT a 1-tuple!)' },
            { code: "from operator import itemgetter\nitemgetter('a', 'b')({'a': 1})", output: "KeyError: 'b'", note: 'Raises KeyError if any requested key is missing' },
          ],
        },
      ],
      examples: [
        {
          title: 'Sort a list of dicts by key (faster than lambda!)',
          code: "from operator import itemgetter\nusers = [{'name': 'Bob', 'score': 90}, {'name': 'Ada', 'score': 99}]\nsorted(users, key=itemgetter('score'), reverse=True)[0]['name']",
          output: "'Ada'",
        },
        {
          title: 'Alternative: Python 3.10+ match/case dict destructuring with **rest',
          code: "event = {'type': 'click', 'x': 10, 'y': 20}\nmatch event:\n    case {'type': kind, **coords}:\n        res = [kind, coords]\nres",
          output: "['click', {'x': 10, 'y': 20}]",
        },
      ],
      gotchas: [
        'Watch out: writing a, b = d in Python unpacks KEYS (not values, and only works if len(d) == 2)! Never confuse tuple unpacking a, b = d with JS const { a, b } = d.',
        'Arity surprise: itemgetter("a")(d) returns d["a"] directly, whereas itemgetter("a", "b")(d) returns a tuple (d["a"], d["b"]).',
      ],
    },
    {
      id: 'next-iter',
      name: 'next(iter(d))',
      syntax: 'next(iter(d))\nnext(iter(d.values()))\nnext(iter(d.items()), default)',
      summary:
        'Grabs the very first key, value, or (key, value) pair in insertion order in O(1) constant time — without copying the entire dictionary into a list like list(d)[0] would!',
      returns: 'The first key (for iter(d)), value (for iter(d.values())), or (k, v) tuple (for iter(d.items())), or default if empty. Does NOT mutate d.',
      tip: 'next(iter(d), None) ≈ JS Object.keys(obj)[0] — except Python’s iterator runs in O(1) memory & time even on a 10-million-key dict!',
      equivalent: null,
      args: [
        {
          name: 'iterator',
          type: 'dict_keyiterator | dict_valueiterator | dict_itemiterator',
          optional: false,
          desc: 'Created via iter(d) (keys), iter(d.values()), or iter(d.items()). Note: d itself is an iterable, NOT an iterator — calling next(d) directly raises TypeError!',
          examples: [
            { code: "d = {'first': 10, 'second': 20}\n[next(iter(d)), next(iter(d.values())), next(iter(d.items()))]", output: "['first', 10, ('first', 10)]" },
            { code: 'next(iter({}))', output: 'StopIteration', note: 'Empty dict without default raises StopIteration' },
            { code: "next({'a': 1})", output: "TypeError: 'dict' object is not an iterator", note: 'Must wrap in iter() first!' },
          ],
        },
        {
          name: 'default',
          type: 'Any',
          optional: true,
          desc: 'Optional fallback returned instead of raising StopIteration when the dictionary is empty.',
          examples: [
            { code: 'next(iter({}), None)', output: 'None', note: 'Safe O(1) peek on possibly-empty dict' },
            { code: "next(iter({}.items()), ('none', 0))", output: "('none', 0)" },
          ],
        },
      ],
      examples: [
        {
          title: 'Last inserted key in O(1) using reversed(d) (Python 3.8+)',
          code: "d = {'a': 1, 'b': 2, 'c': 3}\n[next(iter(d)), next(reversed(d))]",
          output: "['a', 'c']",
        },
      ],
      gotchas: [
        'Avoid list(d.keys())[0] on big dicts — that allocates an O(n) list of every key just to read index 0, whereas next(iter(d)) is instant O(1)!',
        'Always pass a 2nd default argument — next(iter(d), None) — if the dict might be empty, or catch StopIteration.',
      ],
    },
  ],
};
