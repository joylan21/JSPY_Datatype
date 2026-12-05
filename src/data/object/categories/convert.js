// JavaScript Object vs Python dict — JSON, Maps, arrays/lists, query strings & dot-objects

export default {
  js: [
    {
      id: 'json-stringify',
      name: 'JSON.stringify()',
      syntax: 'JSON.stringify(value)\nJSON.stringify(value, replacer)\nJSON.stringify(value, replacer, space)',
      summary:
        'Serializes a JavaScript object into a JSON-formatted string for storage, logging, or network requests. Properties whose values are undefined, functions, or Symbols are silently omitted!',
      returns: 'A NEW JSON string (or undefined if you pass a bare function, Symbol, or undefined at the top level). Does NOT mutate the object.',
      tip: 'JSON.stringify(obj, null, 2) ≈ Python json.dumps(d, indent=2) — pass null as the 2nd arg to reach the space parameter.',
      equivalent: { lang: 'python', id: 'json-dumps', label: 'json.dumps(d)' },
      args: [
        {
          name: 'value',
          type: 'object | any',
          optional: false,
          desc: 'The object (or value) to serialize. Own enumerable string-keyed properties are included; non-enumerable, inherited, and Symbol-keyed properties are ignored.',
          examples: [
            { code: "JSON.stringify({ name: 'Ada', score: 98, active: true })", output: '\'{"name":"Ada","score":98,"active":true}\'' },
            { code: "JSON.stringify({ a: 1, b: undefined, fn() {}, [Symbol('s')]: 2 })", output: '\'{"a":1}\'', note: 'undefined, functions & Symbols vanish!' },
            { code: 'JSON.stringify({ bad: NaN, inf: Infinity })', output: '\'{"bad":null,"inf":null}\'', note: 'NaN and ±Infinity become null' },
            { code: 'JSON.stringify({ id: 10n })', output: 'TypeError: Do not know how to serialize a BigInt', note: 'BigInt throws TypeError unless converted' },
          ],
        },
        {
          name: 'replacer',
          type: '((key: string, value: any) => any) | (string | number)[] | null',
          optional: true,
          default: 'undefined',
          desc: 'Either an allowlist array of property names to keep, a function (key, value) => newValue called for every entry (return undefined to omit a key), or null when you only want the 3rd argument.',
          examples: [
            { code: "JSON.stringify({ user: 'Ada', pass: 'secret', role: 'admin' }, ['user', 'role'])", output: '\'{"user":"Ada","role":"admin"}\'', note: 'Array allowlist keeps only listed keys' },
            { code: "JSON.stringify({ a: 1, _secret: 2 }, (k, v) => (k.startsWith('_') ? undefined : v))", output: '\'{"a":1}\'', note: 'Returning undefined strips private keys' },
            { code: 'JSON.stringify({ id: 42n }, (k, v) => (typeof v === "bigint" ? v.toString() : v))', output: '\'{"id":"42"}\'', note: 'Custom serialization for BigInt' },
          ],
        },
        {
          name: 'space',
          type: 'number | string',
          optional: true,
          default: 'undefined',
          desc: 'Pretty-prints with newlines and indentation: a number (1–10) indents by that many spaces per level, or a string (up to 10 chars, e.g. "\\t") uses that string.',
          examples: [
            { code: 'JSON.stringify({ a: 1, b: 2 }, null, 2)', output: '\'{\\n  "a": 1,\\n  "b": 2\\n}\'', note: '2-space pretty print' },
            { code: 'JSON.stringify({ a: 1 }, null, "\\t")', output: '\'{\\n\\t"a": 1\\n}\'', note: 'Tab-indented output' },
          ],
        },
      ],
      examples: [
        {
          title: 'Date objects serialize to ISO strings via .toJSON()',
          code: "JSON.stringify({ created: new Date('2025-01-15T00:00:00Z') })",
          output: '\'{"created":"2025-01-15T00:00:00.000Z"}\'',
        },
        {
          title: 'Circular references throw TypeError',
          code: 'const node = { name: "root" };\nnode.self = node;\nJSON.stringify(node)',
          output: 'TypeError: Converting circular structure to JSON',
        },
      ],
      gotchas: [
        'In an object, { a: undefined } drops the key completely ("{}"), whereas in an array [undefined] turns into "[null]".',
        'Map and Set have NO own enumerable properties, so JSON.stringify(new Map([["a", 1]])) silently produces "{}"! Convert with Object.fromEntries(map) first.',
        'Forgetting null in JSON.stringify(obj, 2) passes 2 as replacer (ignored!) instead of space, returning minified JSON.',
        'If an object defines a toJSON() method (like Date does), JSON.stringify serializes the return value of toJSON() instead of the raw object.',
      ],
    },
    {
      id: 'json-parse',
      name: 'JSON.parse()',
      syntax: 'JSON.parse(text)\nJSON.parse(text, reviver)',
      summary:
        'Parses a valid JSON string and constructs the corresponding JavaScript object (or primitive/array). Throws a SyntaxError immediately if the string has single quotes, unquoted keys, or trailing commas.',
      returns: 'A NEW JavaScript value (usually a plain Object or Array) built from the JSON text.',
      tip: 'JSON.parse(str) ≈ Python json.loads(s) — JSON true/false/null become JS true/false/null.',
      equivalent: { lang: 'python', id: 'json-loads', label: 'json.loads(s)' },
      args: [
        {
          name: 'text',
          type: 'string',
          optional: false,
          desc: 'Valid JSON text. Keys and strings MUST use double quotes (""), and trailing commas or comments are illegal in strict JSON.',
          examples: [
            { code: 'JSON.parse(\'{"name":"Ada","scores":[10,20]}\')', output: "{ name: 'Ada', scores: [10, 20] }" },
            { code: "JSON.parse(\"{'name': 'Ada'}\")", output: 'SyntaxError: Expected property name or \'}\' in JSON at position 1', note: 'Single quotes are invalid JSON!' },
            { code: 'JSON.parse(\'{"a": 1,}\')', output: 'SyntaxError: Expected double-quoted property name in JSON at position 8', note: 'Trailing commas throw SyntaxError' },
          ],
        },
        {
          name: 'reviver',
          type: '(key: string, value: any, context?: { source: string }) => any',
          optional: true,
          default: 'undefined',
          desc: 'Bottom-up transform function called for every parsed property (and finally for "" at the root). Return the transformed value, or return undefined to delete that property.',
          examples: [
            {
              code: 'const raw = \'{"at":"2025-01-15T00:00:00.000Z"}\';\nconst obj = JSON.parse(raw, (k, v) => (k === "at" ? new Date(v) : v));\nobj.at instanceof Date',
              output: 'true',
              note: 'Revive ISO string back into a real Date',
            },
            {
              code: 'JSON.parse(\'{"keep":1,"drop":2}\', (k, v) => (k === "drop" ? undefined : v))',
              output: '{ keep: 1 }',
              note: 'Returning undefined deletes the property (always return v for the root key "")!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Always wrap untrusted input in try / catch',
          code: 'function safeParse(str, fallback = null) {\n  try { return JSON.parse(str); }\n  catch { return fallback; }\n}\nsafeParse("not json", {})',
          output: '{}',
        },
      ],
      gotchas: [
        'JSON has no Date, Map, Set, undefined, or BigInt type — dates come back as plain strings unless revived.',
        'Large 64-bit integers outside Number.MAX_SAFE_INTEGER (like {"id": 9007199254740993}) silently lose precision unless read via ES2023 reviver context.source with BigInt(ctx.source).',
        'A JSON string containing "__proto__": {"admin": true} creates an own "__proto__" data property via JSON.parse (safe on modern engines), but merging that object with Object.assign into another object can still bite careless code.',
      ],
    },
    {
      id: 'object-to-map',
      name: 'new Map(Object.entries(obj))',
      syntax: 'new Map(Object.entries(obj))',
      summary:
        'Converts a plain JavaScript object into a genuine Map instance by turning its own enumerable [key, value] pairs into Map entries. Great when you need .size, safe arbitrary user keys, or frequent additions/deletions.',
      returns: 'A NEW Map instance containing [stringKey, value] entries. Does NOT mutate the original object.',
      tip: 'Python does not need this conversion — a Python dict already IS a full-featured hash map with len(d), non-string keys, and no prototype traps.',
      equivalent: null,
      args: [
        {
          name: 'Object.entries(obj)',
          type: 'Array<[string, any]>',
          optional: false,
          desc: 'Object.entries(obj) extracts own enumerable string-keyed [key, value] pairs, which the Map constructor consumes as an iterable of 2-element tuples.',
          examples: [
            { code: "const m = new Map(Object.entries({ a: 1, b: 2 }));\n[m.get('a'), m.size]", output: '[1, 2]' },
            { code: 'new Map(Object.entries({})).size', output: '0', note: 'Empty object → empty Map' },
            { code: 'new Map({ a: 1 })', output: 'TypeError: object is not iterable (cannot read property Symbol(Symbol.iterator))', note: 'Plain objects are NOT directly iterable — wrap in Object.entries()!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe lookup table without Object.prototype collisions',
          code: "const counts = new Map(Object.entries({ toString: 3, constructor: 1 }));\ncounts.get('toString')",
          output: '3',
        },
      ],
      gotchas: [
        'Passing the object directly — new Map(obj) — throws TypeError because plain JS objects are not iterable; always wrap with Object.entries(obj).',
        'All plain-object keys are already strings, so new Map(Object.entries({ 1: "a" })) produces string key "1", NOT number key 1 (m.get(1) is undefined!).',
        'Symbol keys and non-enumerable properties are skipped by Object.entries().',
      ],
    },
    {
      id: 'map-to-object',
      name: 'Object.fromEntries()',
      syntax: 'Object.fromEntries(iterable)',
      summary:
        'Builds a new plain object from any iterable of [key, value] pairs — the exact inverse of Object.entries(). Works seamlessly on a Map, an array of pairs, or a URLSearchParams instance.',
      returns: 'A NEW plain Object whose own properties come from the [key, value] pairs. Does NOT mutate the input iterable.',
      tip: 'Object.fromEntries(pairs) ≈ Python dict(pairs) — turns [key, val] pairs into a plain object.',
      equivalent: null,
      args: [
        {
          name: 'iterable',
          type: 'Iterable<[PropertyKey, any]>',
          optional: false,
          desc: 'Any iterable yielding 2-item [key, value] entries (Map, Array of pairs, URLSearchParams, generator). Non-symbol keys are coerced to strings; duplicate keys keep the LAST value.',
          examples: [
            { code: "const m = new Map([['host', 'localhost'], ['port', 8080]]);\nObject.fromEntries(m)", output: "{ host: 'localhost', port: 8080 }", note: 'Map → plain Object' },
            { code: "Object.fromEntries([['a', 1], ['b', 2], ['a', 99]])", output: '{ a: 99, b: 2 }', note: 'Later duplicate key wins' },
            { code: "Object.fromEntries(new URLSearchParams('q=cats&page=2'))", output: "{ q: 'cats', page: '2' }", note: 'Query string → plain Object' },
            { code: 'Object.fromEntries(null)', output: 'TypeError: null is not iterable' },
          ],
        },
      ],
      examples: [
        {
          title: 'Python-style dict comprehension in JS (entries → map/filter → fromEntries)',
          code: 'const prices = { apple: 2, banana: 1, cherry: 5 };\nObject.fromEntries(\n  Object.entries(prices).filter(([, p]) => p >= 2).map(([k, p]) => [k, p * 100])\n)',
          output: '{ apple: 200, cherry: 500 }',
        },
      ],
      gotchas: [
        'Non-string/non-Symbol Map keys (like numbers, booleans, or objects) get coerced via String(): new Map([[{}, 1]]) becomes { "[object Object]": 1 }!',
        'With URLSearchParams containing repeated keys (?tag=a&tag=b), Object.fromEntries keeps ONLY the last value ("b").',
      ],
    },
    {
      id: 'url-search-params',
      name: 'new URLSearchParams(obj).toString()',
      syntax: 'new URLSearchParams(obj).toString()',
      summary:
        'Converts a flat key-value object into a URL-encoded query string (without a leading "?"), automatically percent-encoding spaces, ampersands, and Unicode characters.',
      returns: 'A NEW URL-encoded query string (spaces encoded as "+", special characters as %XX). Does NOT mutate the object.',
      tip: 'new URLSearchParams(obj).toString() ≈ Python urllib.parse.urlencode(d).',
      equivalent: { lang: 'python', id: 'urlencode', label: 'urlencode(d)' },
      args: [
        {
          name: 'obj',
          type: 'Record<string, string | number | boolean>',
          optional: false,
          desc: 'A plain object (or iterable of [key, value] pairs) whose own enumerable properties are converted to strings via String(val) and form-urlencoded.',
          examples: [
            { code: "new URLSearchParams({ q: 'hello world', page: 2 }).toString()", output: "'q=hello+world&page=2'" },
            { code: "new URLSearchParams({ filter: 'a&b=c' }).toString()", output: "'filter=a%26b%3Dc'", note: 'Reserved URL chars are safely escaped' },
            { code: 'new URLSearchParams({}).toString()', output: "''", note: 'Empty object → empty string' },
            { code: 'new URLSearchParams({ a: undefined, b: null }).toString()', output: "'a=undefined&b=null'", note: 'undefined/null stringify literally — filter them out first!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Repeated keys (like ?tag=js&tag=py) require [key, value] pairs',
          code: "new URLSearchParams([['tag', 'js'], ['tag', 'py']]).toString()",
          output: "'tag=js&tag=py'",
        },
      ],
      gotchas: [
        'undefined and null values are NOT skipped — { a: undefined } becomes "a=undefined"! Filter out nullish entries first: Object.entries(obj).filter(([, v]) => v != null).',
        'Array values in an object are joined with a comma ({ tag: ["js", "py"] } → "tag=js%2Cpy"), NOT repeated keys.',
        'Spaces encode as "+" (application/x-www-form-urlencoded); chain .replaceAll("+", "%20") if an API strictly expects %20.',
      ],
    },
    {
      id: 'object-to-arrays',
      name: 'Object.keys() / values() / entries()',
      syntax: 'Object.keys(obj)\nObject.values(obj)\nObject.entries(obj)',
      summary:
        'Extracts an object\'s own enumerable string-keyed properties into real JavaScript Arrays so you can call .map(), .filter(), .reduce(), or .sort() on them.',
      returns: 'A NEW Array of keys (string[]), values (any[]), or [key, value] 2-element pairs. Does NOT mutate the object.',
      tip: 'Unlike Python d.keys()/d.values()/d.items() (which return live views), JS ALWAYS allocates a fresh snapshot Array.',
      equivalent: { lang: 'python', id: 'dict-to-lists', label: 'list(d) / list(d.items())' },
      args: [
        {
          name: 'obj',
          type: 'object',
          optional: false,
          desc: 'The source object. Non-negative integer keys ("0", "1", "2"…) always appear FIRST in ascending numeric order, followed by other string keys in insertion order.',
          examples: [
            { code: "Object.keys({ name: 'Ada', role: 'dev' })", output: "['name', 'role']" },
            { code: "Object.values({ name: 'Ada', role: 'dev' })", output: "['Ada', 'dev']" },
            { code: "Object.entries({ name: 'Ada', role: 'dev' })", output: "[['name', 'Ada'], ['role', 'dev']]" },
            { code: "Object.keys({ b: 1, 2: 'x', a: 3, 1: 'y' })", output: "['1', '2', 'b', 'a']", note: 'Array-index keys sort numerically to the front!' },
            { code: 'Object.keys(null)', output: 'TypeError: Cannot convert undefined or null to object' },
          ],
        },
      ],
      examples: [
        {
          title: 'Sum all numeric values in an object',
          code: 'const cart = { book: 15, pen: 3, mug: 12 };\nObject.values(cart).reduce((sum, price) => sum + price, 0)',
          output: '30',
        },
      ],
      gotchas: [
        'Symbol keys and non-enumerable properties are omitted (use Reflect.ownKeys(obj) if you need every own key including Symbols).',
        'Passing a string like Object.values("hi") coerces it and returns ["h", "i"] instead of throwing — validate plain objects first if input is untrusted.',
      ],
    },
  ],
  python: [
    {
      id: 'json-dumps',
      name: 'json.dumps()',
      syntax: 'import json\njson.dumps(d)\njson.dumps(d, *, indent=None, sort_keys=False, default=None, skipkeys=False, ensure_ascii=True)',
      summary:
        'Serializes a Python dict into a JSON-formatted str ("dumps" = dump string). Basic non-string keys (int, float, bool, None) are coerced to JSON strings, while tuple keys or custom objects raise TypeError unless handled.',
      returns: 'A NEW JSON str. Does NOT mutate the dictionary.',
      tip: 'json.dumps(d, indent=2) ≈ JS JSON.stringify(obj, null, 2). Note the trailing "s" stands for string (json.dump writes to a file).',
      equivalent: { lang: 'js', id: 'json-stringify', label: 'JSON.stringify(obj)' },
      args: [
        {
          name: 'd',
          type: 'dict | any',
          optional: false,
          desc: 'The dictionary (or JSON-compatible value) to serialize. None → null, True/False → true/false, tuple → JSON array.',
          examples: [
            { code: "import json\njson.dumps({'name': 'Ada', 'active': True, 'bio': None})", output: '\'{"name": "Ada", "active": true, "bio": null}\'' },
            { code: "import json\njson.dumps({1: 'a', 2: 'b'})", output: '\'{"1": "a", "2": "b"}\'', note: 'int/float/bool/None keys are coerced to strings!' },
            { code: "import json\njson.dumps({(1, 2): 'spot'})", output: "TypeError: keys must be str, int, float, bool or None, not tuple", note: 'Tuple keys are rejected by default' },
          ],
        },
        {
          name: 'indent',
          type: 'int | str | None',
          optional: true,
          default: 'None',
          desc: 'Pretty-prints with newlines and indentation when given an int (spaces per level) or string (e.g. "\\t"). None keeps compact single-line output.',
          examples: [
            { code: "import json\njson.dumps({'a': 1}, indent=2)", output: '\'{\\n  "a": 1\\n}\'' },
            { code: "import json\njson.dumps({'a': 1, 'b': 2}, separators=(',', ':'))", output: '\'{"a":1,"b":2}\'', note: 'Compact output with zero whitespace (like JS default)' },
          ],
        },
        {
          name: 'sort_keys',
          type: 'bool',
          optional: true,
          default: 'False',
          desc: 'When True, outputs dictionary keys sorted alphabetically — handy for deterministic hashing, snapshots, or diffs.',
          examples: [
            { code: "import json\njson.dumps({'z': 1, 'a': 2, 'm': 3}, sort_keys=True)", output: '\'{"a": 2, "m": 3, "z": 1}\'' },
            { code: "import json\njson.dumps({2: 'b', 'a': 1}, sort_keys=True)", output: "TypeError: '<' not supported between instances of 'str' and 'int'", note: 'sort_keys compares raw Python keys before stringifying!' },
          ],
        },
        {
          name: 'default',
          type: 'Callable[[Any], Any] | None',
          optional: true,
          default: 'None',
          desc: 'Fallback function called for values (NOT keys) that JSON cannot serialize natively (such as set, datetime, Decimal, or UUID). Must return a JSON-serializable object or raise TypeError.',
          examples: [
            { code: "import json\njson.dumps({'tags': {1, 2}})", output: 'TypeError: Object of type set is not JSON serializable' },
            { code: "import json\njson.dumps({'tags': {1, 2}}, default=list)", output: '\'{"tags": [1, 2]}\'', note: 'Convert sets to lists on the fly' },
          ],
        },
      ],
      examples: [
        {
          title: 'Preserve Unicode characters (emoji / non-ASCII) with ensure_ascii=False',
          code: "import json\njson.dumps({'city': 'München'}, ensure_ascii=False)",
          output: '\'{"city": "München"}\'',
        },
        {
          title: 'Drop unserializable tuple keys instead of crashing with skipkeys=True',
          code: "import json\njson.dumps({'ok': 1, (1, 2): 'skip'}, skipkeys=True)",
          output: '\'{"ok": 1}\'',
        },
      ],
      gotchas: [
        'By default json.dumps escapes non-ASCII characters to \\uXXXX (ensure_ascii=True) AND puts spaces after ":" and "," — unlike JS JSON.stringify.',
        'By default Python allows float("nan") and float("inf"), producing non-standard NaN / Infinity tokens that JS JSON.parse rejects! Pass allow_nan=False for strict RFC 8259 JSON.',
        'Coerced keys can silently collide into duplicate JSON keys: json.dumps({1: "int", "1": "str"}) outputs \'{"1": "int", "1": "str"}\'!',
      ],
    },
    {
      id: 'json-loads',
      name: 'json.loads()',
      syntax: 'import json\njson.loads(s, *, object_hook=None, parse_float=None, parse_int=None)',
      summary:
        'Parses a JSON str (or bytes / bytearray) into Python objects: JSON objects become dicts, arrays become lists, and true/false/null become True/False/None.',
      returns: 'A NEW Python value (typically a dict or list).',
      tip: 'json.loads(s) ≈ JS JSON.parse(str). Raises json.JSONDecodeError (a subclass of ValueError) on malformed JSON.',
      equivalent: { lang: 'js', id: 'json-parse', label: 'JSON.parse(str)' },
      args: [
        {
          name: 's',
          type: 'str | bytes | bytearray',
          optional: false,
          desc: 'A valid UTF-8/UTF-16/UTF-32 JSON document. Single-quoted strings or trailing commas raise json.JSONDecodeError.',
          examples: [
            { code: 'import json\njson.loads(\'{"name": "Ada", "active": true, "bio": null}\')', output: "{'name': 'Ada', 'active': True, 'bio': None}" },
            { code: 'import json\njson.loads(b\'{"ok": 1}\')', output: "{'ok': 1}", note: 'Accepts UTF-8 bytes directly' },
            { code: "import json\njson.loads(\"{'bad': 1}\")", output: 'JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)' },
          ],
        },
        {
          name: 'object_hook',
          type: 'Callable[[dict], Any] | None',
          optional: true,
          default: 'None',
          desc: 'Optional function called with every decoded dict (innermost first); its return value replaces the dict — similar to JS JSON.parse\'s reviver.',
          examples: [
            {
              code: 'import json\nfrom types import SimpleNamespace\ns = \'{"db": {"port": 5432}}\'\nns = json.loads(s, object_hook=lambda d: SimpleNamespace(**d))\nns.db.port',
              output: '5432',
              note: 'Recursively turn every nested JSON object into a dot-accessible object!',
            },
            {
              code: 'import json\nfrom decimal import Decimal\njson.loads(\'{"price": 19.99}\', parse_float=Decimal)',
              output: "{'price': Decimal('19.99')}",
              note: 'parse_float avoids binary float rounding issues for money',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Round-trip trap: int keys come back as str keys',
          code: 'import json\njson.loads(json.dumps({1: "one"}))',
          output: "{'1': 'one'}",
        },
      ],
      gotchas: [
        'All JSON object keys are strings, so {1: "a"} round-tripped through json.dumps → json.loads comes back as {"1": "a"}.',
        'Duplicate keys in JSON text keep the LAST occurrence silently (\'{"a": 1, "a": 2}\' → {\'a\': 2}) unless you use object_pairs_hook to detect duplicates.',
      ],
    },
    {
      id: 'dict-to-lists',
      name: 'list(d) / list(d.values()) / list(d.items())',
      syntax: 'list(d)\nlist(d.keys())\nlist(d.values())\nlist(d.items())\ntuple(d.items())',
      summary:
        'Materializes a dictionary\'s keys, values, or (key, value) 2-tuples into an independent list or tuple snapshot. Essential when you need indexing (items[0]), slicing, sorting in place, or mutating the dict while iterating.',
      returns: 'A NEW list (or tuple) in insertion order. Does NOT mutate the dictionary.',
      tip: 'list(d) is the idiomatic short form of list(d.keys()) — iterating a Python dict yields its keys directly!',
      equivalent: { lang: 'js', id: 'object-to-arrays', label: 'Object.keys / values / entries' },
      args: [
        {
          name: 'd / view',
          type: 'dict | dict_keys | dict_values | dict_items',
          optional: false,
          desc: 'Passing d directly iterates its keys; passing d.values() yields values; passing d.items() yields (key, value) 2-tuples.',
          examples: [
            { code: "d = {'name': 'Ada', 'role': 'dev'}\nlist(d)", output: "['name', 'role']", note: 'Same as list(d.keys()), shorter & faster' },
            { code: "d = {'name': 'Ada', 'role': 'dev'}\nlist(d.values())", output: "['Ada', 'dev']" },
            { code: "d = {'name': 'Ada', 'role': 'dev'}\nlist(d.items())", output: "[('name', 'Ada'), ('role', 'dev')]", note: 'List of 2-tuples (not 2-item lists)' },
            { code: "tuple({'b': 2, 'a': 1}.items())", output: "(('b', 2), ('a', 1))", note: 'Immutable tuple of pairs (hashable if values are hashable!)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe snapshot so you can delete keys while looping',
          code: "scores = {'a': 40, 'b': 85, 'c': 30}\nfor k in list(scores):\n    if scores[k] < 50:\n        del scores[k]\nscores",
          output: "{'b': 85}",
        },
      ],
      gotchas: [
        'd.keys()[0] raises TypeError: \'dict_keys\' object is not subscriptable — wrap in list(d)[0] (or next(iter(d)) for O(1) first key without copying the whole dict).',
        'Python preserves exact insertion order EVEN for integer keys ({2: "x", 1: "y"} → [2, 1]), unlike JavaScript which auto-sorts numeric string keys!',
      ],
    },
    {
      id: 'urlencode',
      name: 'urllib.parse.urlencode()',
      syntax: 'from urllib.parse import urlencode, quote\nurlencode(query, doseq=False, quote_via=quote_plus)',
      summary:
        'Converts a mapping (dict) or sequence of (key, value) 2-tuples into a percent-encoded URL query string. Pass doseq=True when values are lists/tuples of multiple values for the same key.',
      returns: 'A NEW URL-encoded str. Does NOT mutate the dictionary.',
      tip: 'urlencode(d) ≈ JS new URLSearchParams(obj).toString() — both encode spaces as "+" by default.',
      equivalent: { lang: 'js', id: 'url-search-params', label: 'new URLSearchParams(obj).toString()' },
      args: [
        {
          name: 'query',
          type: 'Mapping | Sequence[tuple[Any, Any]]',
          optional: false,
          desc: 'Dict or sequence of (key, value) pairs. Keys and values are converted with str() and percent-encoded.',
          examples: [
            { code: "from urllib.parse import urlencode\nurlencode({'q': 'hello world', 'page': 2})", output: "'q=hello+world&page=2'" },
            { code: "from urllib.parse import urlencode\nurlencode({})", output: "''" },
            { code: "from urllib.parse import urlencode\nurlencode({'a': None})", output: "'a=None'", note: 'None becomes literal "None" — filter None values first!' },
          ],
        },
        {
          name: 'doseq',
          type: 'bool',
          optional: true,
          default: 'False',
          desc: 'When True, sequence values (like lists or tuples) expand into repeated key=item parameters instead of stringifying the whole Python list.',
          examples: [
            { code: "from urllib.parse import urlencode\nurlencode({'tag': ['js', 'py']}, doseq=True)", output: "'tag=js&tag=py'", note: 'Expands sequence into repeated keys' },
            { code: "from urllib.parse import urlencode\nurlencode({'tag': ['js', 'py']})", output: "'tag=%5B%27js%27%2C+%27py%27%5D'", note: 'Without doseq=True, str(["js", "py"]) is encoded literally!' },
          ],
        },
        {
          name: 'quote_via',
          type: 'Callable',
          optional: true,
          default: 'urllib.parse.quote_plus',
          desc: 'Encoding function: defaults to quote_plus (spaces → "+"). Pass urllib.parse.quote to encode spaces as "%20".',
          examples: [
            { code: "from urllib.parse import urlencode, quote\nurlencode({'q': 'a b'}, quote_via=quote)", output: "'q=a%20b'", note: '%20 instead of +' },
            { code: "from urllib.parse import urlencode\nurlencode({'q': 'a+b'})", output: "'q=a%2Bb'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Strip None values before encoding',
          code: "from urllib.parse import urlencode\nparams = {'q': 'books', 'cursor': None, 'limit': 20}\nurlencode({k: v for k, v in params.items() if v is not None})",
          output: "'q=books&limit=20'",
        },
      ],
      gotchas: [
        'Forgetting doseq=True on list values turns [\'a\', \'b\'] into the garbled string "%5B%27a%27%2C+%27b%27%5D".',
        'Like JS URLSearchParams, None is NOT omitted automatically — {\'x\': None} produces "x=None".',
      ],
    },
    {
      id: 'simple-namespace',
      name: 'types.SimpleNamespace(**d)',
      syntax: 'from types import SimpleNamespace\nns = SimpleNamespace(**d)\nvars(ns)  # convert back to dict',
      summary:
        'Unpacks a string-keyed dictionary into a lightweight mutable object supporting clean attribute dot-access (ns.host instead of d["host"]), nice repr output, and value equality.',
      returns: 'A NEW SimpleNamespace instance whose __dict__ holds the unpacked key-value pairs. Does NOT mutate d.',
      tip: 'Gives Python dicts JS-style dot access (ns.key)! Convert back to a plain dict anytime with vars(ns).',
      equivalent: null,
      args: [
        {
          name: '**d',
          type: 'dict[str, Any]',
          optional: false,
          desc: 'Keyword-unpacked dictionary whose keys MUST all be strings. Valid Python identifiers can be read and assigned with ns.key.',
          examples: [
            { code: "from types import SimpleNamespace\nns = SimpleNamespace(**{'host': 'localhost', 'port': 5432})\n(ns.host, ns.port)", output: "('localhost', 5432)" },
            { code: "from types import SimpleNamespace\nns = SimpleNamespace(a=1)\nns.b = 2\nvars(ns)", output: "{'a': 1, 'b': 2}", note: 'Mutable — vars(ns) returns the underlying dict' },
            { code: 'from types import SimpleNamespace\nSimpleNamespace(**{1: "bad"})', output: 'TypeError: keywords must be strings', note: 'Non-string keys cannot be **-unpacked' },
          ],
        },
      ],
      examples: [
        {
          title: 'Value equality works out of the box on SimpleNamespace',
          code: 'from types import SimpleNamespace\nSimpleNamespace(a=1, b=2) == SimpleNamespace(b=2, a=1)',
          output: 'True',
        },
      ],
      gotchas: [
        'Conversion is SHALLOW: nested dicts inside d remain plain dicts (ns.db["port"], not ns.db.port) unless converted recursively or via json.loads(..., object_hook=lambda d: SimpleNamespace(**d)).',
        'Keys with hyphens or spaces like {"first-name": "Ada"} still unpack into SimpleNamespace, but ns.first-name is a syntax error (subtraction!) — only valid identifiers work with dot syntax.',
        'Accessing a missing attribute raises AttributeError (not KeyError), and subscripting ns["host"] raises TypeError.',
      ],
    },
  ],
};
