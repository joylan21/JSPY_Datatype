// JavaScript Object vs Python dict — mapping, filtering, merging & transforming

export default {
  js: [
    {
      id: 'map-entries',
      name: 'Object.fromEntries(...map())',
      syntax:
        'Object.fromEntries(\n  Object.entries(obj).map(([key, value]) => [newKey, newValue])\n)',
      summary:
        'JavaScript plain objects have no built-in .map() method, so the standard functional idiom is a 3-step pipeline: turn the object into [key, value] pairs with Object.entries(), transform each pair with .map(), and rebuild a brand-new object with Object.fromEntries().',
      returns:
        'A NEW plain object built from the mapped [key, value] pairs. Does NOT mutate the original object.',
      tip: 'Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, fn(v)])) ≈ Python {k: fn(v) for k, v in d.items()}.',
      equivalent: { lang: 'python', id: 'dict-comp-map', label: '{k: fn(v) for k, v in d.items()}' },
      args: [
        {
          name: 'obj',
          type: 'object',
          optional: false,
          desc: 'Source object whose own enumerable string-keyed entries are read via Object.entries(obj).',
          examples: [
            {
              code: 'const prices = { apple: 2, banana: 5 };\nObject.fromEntries(\n  Object.entries(prices).map(([k, v]) => [k, v * 2])\n)',
              output: '{ apple: 4, banana: 10 }',
              note: 'Transform values while keeping keys',
            },
            {
              code: 'const raw = { FirstName: "Ada", Role: "Admin" };\nObject.fromEntries(\n  Object.entries(raw).map(([k, v]) => [k.toLowerCase(), v])\n)',
              output: "{ firstname: 'Ada', role: 'Admin' }",
              note: 'Transform keys (or both keys and values)',
            },
          ],
        },
        {
          name: 'mapFn([key, value], index)',
          type: 'function → [newKey, newValue]',
          optional: false,
          desc: 'Must return a 2-element [newKey, newValue] iterable (array) for every entry. Returning a non-object primitive (like just newValue) causes Object.fromEntries() to throw a TypeError!',
          examples: [
            {
              code: 'const keys = ["a", "b", "c"];\nconst vals = [10, 20, 30];\nObject.fromEntries(keys.map((k, i) => [k, vals[i]]))',
              output: '{ a: 10, b: 20, c: 30 }',
              note: 'Zip parallel key & value arrays into an object',
            },
            {
              code: 'Object.fromEntries(\n  Object.entries({ a: 1, b: 2 }).map(([k, v]) => v * 10)\n)',
              output: 'TypeError: Iterator value 10 is not an entry object',
              note: 'TRAP: callback returned 10 instead of [k, 10]',
            },
            {
              code: 'Object.fromEntries(\n  Object.entries({ A: 1, a: 2 }).map(([k, v]) => [k.toLowerCase(), v])\n)',
              output: '{ a: 2 }',
              note: 'Colliding newKeys overwrite earlier ones (last pair wins)',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Discount every item and round to 2 decimals',
          code: 'const menu = { coffee: 4.5, cake: 6.25 };\nconst sale = Object.fromEntries(\n  Object.entries(menu).map(([item, p]) => [item, +(p * 0.8).toFixed(2)])\n);\nsale',
          output: '{ coffee: 3.6, cake: 5 }',
        },
      ],
      gotchas: [
        'Every .map() callback MUST return a [key, value] pair — returning just value throws TypeError: Iterator value ... is not an entry object.',
        'If two entries map to the same newKey, the later entry silently overwrites the earlier one.',
        'Object.entries() skips Symbol keys and non-enumerable properties, so they will not appear in the returned object.',
      ],
    },
    {
      id: 'filter-entries',
      name: 'Object.fromEntries(...filter())',
      syntax:
        'Object.fromEntries(\n  Object.entries(obj).filter(([key, value]) => condition)\n)',
      summary:
        'Builds a new object keeping only the [key, value] pairs where your predicate returns a truthy value. Ideal for stripping null/undefined fields, filtering by score thresholds, or matching key prefixes.',
      returns:
        'A NEW plain object containing only the matching entries. Does NOT mutate the original object.',
      tip: 'Object.fromEntries(Object.entries(obj).filter(([k, v]) => cond)) ≈ Python {k: v for k, v in d.items() if cond}.',
      equivalent: { lang: 'python', id: 'dict-comp-filter', label: '{k: v for k, v in d.items() if cond}' },
      args: [
        {
          name: 'predicate([key, value], index)',
          type: 'function → boolean',
          optional: false,
          desc: 'Tested on each [key, value] pair. Truthy keeps the entry; falsy drops it.',
          examples: [
            {
              code: 'const scores = { ann: 92, ben: 58, cal: 81 };\nObject.fromEntries(\n  Object.entries(scores).filter(([, score]) => score >= 80)\n)',
              output: '{ ann: 92, cal: 81 }',
              note: 'Leading comma ([, score]) skips unused key parameter',
            },
            {
              code: 'const query = { q: "books", page: 0, tag: null, sort: undefined };\nObject.fromEntries(\n  Object.entries(query).filter(([, v]) => v != null)\n)',
              output: "{ q: 'books', page: 0 }",
              note: 'v != null drops null & undefined while keeping falsy 0 and ""!',
            },
            {
              code: 'const env = { API_URL: "x", API_KEY: "y", HOME: "/root" };\nObject.fromEntries(\n  Object.entries(env).filter(([k]) => k.startsWith("API_"))\n)',
              output: "{ API_URL: 'x', API_KEY: 'y' }",
              note: 'Filter by key name',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Chain .filter() + .map() in one pipeline',
          code: 'const stock = { pen: 10, tape: 0, book: 4 };\nObject.fromEntries(\n  Object.entries(stock)\n    .filter(([, qty]) => qty > 0)\n    .map(([item, qty]) => [item, `${qty} in stock`])\n)',
          output: "{ pen: '10 in stock', book: '4 in stock' }",
        },
      ],
      gotchas: [
        'Using .filter(([, v]) => Boolean(v)) to strip empty fields will accidentally delete legitimate falsy values like 0, false, or ""! Use v != null to remove only null and undefined.',
        'Kept nested object values are copied by reference (shallow copy), not deep-cloned.',
      ],
    },
    {
      id: 'spread-merge',
      name: '{ ...a, ...b }',
      syntax:
        '{ ...objA, ...objB }\n{ ...defaults, ...userOptions, debug: false }',
      summary:
        'Object spread (ES2018+) copies own enumerable properties from each source object into a brand-new object literal from left to right. When two sources share the same key, the RIGHTMOST property wins.',
      returns:
        'A NEW plain object (shallow merge). Does NOT mutate any of the source objects.',
      tip: '{ ...a, ...b } ≈ Python d1 | d2 or {**d1, **d2} — rightmost key wins in both languages!',
      equivalent: { lang: 'python', id: 'merge-union', label: 'd1 | d2 / {**d1, **d2}' },
      args: [
        {
          name: '...source',
          type: 'object | null | undefined',
          optional: false,
          desc: 'Copies own enumerable string AND Symbol properties into the new object literal. Uniquely, spreading null, undefined, false, or numbers inside { ...x } is safely ignored (no error!).',
          examples: [
            {
              code: 'const defaults = { theme: "light", retries: 3 };\nconst custom = { theme: "dark" };\n({ ...defaults, ...custom })',
              output: "{ theme: 'dark', retries: 3 }",
              note: 'Rightmost key ("dark") overrides earlier key ("light")',
            },
            {
              code: 'const extra = null;\nconst includeDebug = false;\n({ a: 1, ...extra, ...(includeDebug && { debug: true }) })',
              output: '{ a: 1 }',
              note: 'Conditional spread idiom: ...null and ...false safely add nothing!',
            },
            {
              code: '({ ..."hi" })',
              output: "{ '0': 'h', '1': 'i' }",
              note: 'TRAP: spreading a string splits characters into index keys!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Shallow merge gotcha: nested objects replace instead of deep-merging',
          code: 'const a = { user: { name: "Ada", role: "admin" } };\nconst b = { user: { role: "editor" } };\n({ ...a, ...b })',
          output: "{ user: { role: 'editor' } }",
        },
        {
          title: 'Shallow-merge one level deeper explicitly',
          code: 'const a = { user: { name: "Ada", role: "admin" } };\nconst b = { user: { role: "editor" } };\n({ ...a, ...b, user: { ...a.user, ...b.user } })',
          output: "{ user: { name: 'Ada', role: 'editor' } }",
        },
      ],
      gotchas: [
        '{ ...a, ...b } is SHALLOW: if both a and b have a nested object under the same key, b\'s nested object completely replaces a\'s instead of merging nested keys.',
        'If b has { theme: undefined }, spreading { ...defaults, ...b } WILL overwrite defaults.theme with undefined! Filter out undefined keys first if you want defaults preserved.',
        'Unlike Object.assign(target, src) (which mutates target and triggers setters), { ...a, ...b } always creates a fresh object and defines plain data properties.',
      ],
    },
    {
      id: 'invert-entries',
      name: 'Invert keys ↔ values',
      syntax:
        'Object.fromEntries(\n  Object.entries(obj).map(([key, value]) => [value, key])\n)',
      summary:
        'Swaps every key with its value so you can do fast reverse lookups (for example, turning { USD: "$" } into { $: "USD" }). Because plain JS object keys are strings, every value is coerced with String(value).',
      returns:
        'A NEW plain object with [String(value), key] pairs. Does NOT mutate obj.',
      tip: 'Object.fromEntries(Object.entries(obj).map(([k, v]) => [v, k])) ≈ Python {v: k for k, v in d.items()}.',
      equivalent: { lang: 'python', id: 'invert-dict', label: '{v: k for k, v in d.items()}' },
      args: [
        {
          name: 'obj',
          type: 'object',
          optional: false,
          desc: 'Object whose values should ideally be unique primitives (strings or numbers). Duplicate values overwrite earlier keys; object/array values stringify to "[object Object]" or comma-joined strings!',
          examples: [
            {
              code: 'const codes = { ok: 200, notFound: 404 };\nObject.fromEntries(\n  Object.entries(codes).map(([k, v]) => [v, k])\n)',
              output: "{ '200': 'ok', '404': 'notFound' }",
              note: 'Numeric values become string keys "200", "404"',
            },
            {
              code: 'const roles = { alice: "admin", bob: "user", carol: "admin" };\nObject.fromEntries(\n  Object.entries(roles).map(([k, v]) => [v, k])\n)',
              output: "{ admin: 'carol', user: 'bob' }",
              note: 'TRAP: duplicate value "admin" overwrites "alice" with "carol"!',
            },
            {
              code: 'const bad = { a: { id: 1 }, b: { id: 2 } };\nObject.fromEntries(\n  Object.entries(bad).map(([k, v]) => [v, k])\n)',
              output: "{ '[object Object]': 'b' }",
              note: 'TRAP: plain object values both coerce to "[object Object]"!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Invert without losing duplicates by grouping keys into arrays',
          code: 'const roles = { alice: "admin", bob: "user", carol: "admin" };\nconst byRole = {};\nfor (const [user, role] of Object.entries(roles)) {\n  (byRole[role] ??= []).push(user);\n}\nbyRole',
          output: "{ admin: ['alice', 'carol'], user: ['bob'] }",
        },
      ],
      gotchas: [
        'Duplicate values silently clobber earlier keys — the last key with that value wins! Group into arrays if values aren\'t 1-to-1.',
        'All values are coerced to strings when becoming plain-object keys (200 and "200" collide; objects become "[object Object]"). Use new Map(Object.entries(obj).map(([k, v]) => [v, k])) if values are objects or booleans/numbers you must keep typed.',
      ],
    },
    {
      id: 'reduce-entries',
      name: 'Object.entries().reduce()',
      syntax:
        'Object.entries(obj).reduce((acc, [key, value], index) => {\n  ...\n  return acc;\n}, initialValue)',
      summary:
        'Folds an object\'s entries into ANY shape in a single pass — a transformed object, a grouped lookup table, a total number, or an HTML/query string — without allocating intermediate .filter() and .map() arrays.',
      returns:
        'Whatever final accumulator value reduce() produces (new object, number, string, array, etc.). Does NOT mutate obj.',
      tip: 'Use Object.entries(obj).reduce(...) when one input entry produces 0, 1, or many output keys, or folds into a non-object summary.',
      equivalent: null,
      args: [
        {
          name: 'reducer(acc, [key, value], index)',
          type: 'function → acc',
          optional: false,
          desc: 'Runs once per entry, updating and returning the accumulator acc. Always remember to return acc at the end of the callback!',
          examples: [
            {
              code: 'const items = { apple: 3, banana: 0, cherry: 5 };\nObject.entries(items).reduce((acc, [k, v]) => {\n  if (v > 0) acc[k.toUpperCase()] = v * 10;\n  return acc;\n}, {})',
              output: '{ APPLE: 30, CHERRY: 50 }',
              note: 'Filter + rename + transform in a single pass',
            },
            {
              code: 'const scores = { a: 10, b: 20 };\nObject.entries(scores).reduce((acc, [k, v]) => {\n  acc[k] = v * 2;\n}, {})',
              output: "TypeError: Cannot set properties of undefined (setting 'b')",
              note: 'TRAP: forgetting `return acc;` makes acc undefined on iteration 2!',
            },
          ],
        },
        {
          name: 'initialValue',
          type: 'any',
          optional: false,
          desc: 'Starting value for acc (such as {}, 0, or []). Technically optional in Array.prototype.reduce, but ALWAYS pass it when reducing Object.entries() so empty objects don\'t crash!',
          examples: [
            {
              code: 'Object.entries({}).reduce((sum, [, v]) => sum + v, 0)',
              output: '0',
              note: 'With initialValue 0, empty objects safely return 0',
            },
            {
              code: 'Object.entries({}).reduce((sum, [, v]) => sum + v)',
              output: 'TypeError: Reduce of empty array with no initial value',
              note: 'Omitting initialValue crashes on empty objects!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Partition entries into { pass, fail } buckets in one pass',
          code: 'const grades = { ann: 85, bob: 42, cal: 91 };\nObject.entries(grades).reduce(\n  (acc, [name, g]) => {\n    acc[g >= 60 ? "pass" : "fail"][name] = g;\n    return acc;\n  },\n  { pass: {}, fail: {} }\n)',
          output: '{ pass: { ann: 85, cal: 91 }, fail: { bob: 42 } }',
        },
      ],
      gotchas: [
        'Avoid ({ ...acc, [k]: v }) inside .reduce() — spreading acc on every iteration turns an O(n) loop into O(n²) allocations! Mutate the freshly created {} accumulator (acc[k] = v; return acc;) instead.',
        'Always pass initialValue (like {} or 0); otherwise an empty object throws TypeError: Reduce of empty array with no initial value.',
      ],
    },
    {
      id: 'pick-omit',
      name: 'Pick & Omit keys',
      syntax:
        '// Pick subset of keys:\nObject.fromEntries(keys.filter(k => Object.hasOwn(obj, k)).map(k => [k, obj[k]]))\n\n// Omit known keys (rest destructuring):\nconst { password, secret, ...publicUser } = user;',
      summary:
        'JavaScript has no built-in Object.pick() or Object.omit(), so two clean idioms cover every case: rest destructuring ({ bad, ...rest } = obj) omits known keys, while filtering a key whitelist with Object.hasOwn() picks only allowed keys.',
      returns:
        'A NEW shallow plain object containing only the picked (or non-omitted) own properties. Does NOT mutate obj.',
      tip: 'Picking keys ≈ Python {k: d[k] for k in keys if k in d}; omitting keys ≈ Python {k: v for k, v in d.items() if k not in drop}.',
      equivalent: { lang: 'python', id: 'dict-comp-filter', label: '{k: d[k] for k in keys if k in d}' },
      args: [
        {
          name: 'keys (for pick)',
          type: 'string[]',
          optional: false,
          desc: 'Whitelist of property names to copy if they exist as own properties on obj.',
          examples: [
            {
              code: 'const pick = (obj, keys) =>\n  Object.fromEntries(keys.filter(k => Object.hasOwn(obj, k)).map(k => [k, obj[k]]));\npick({ id: 1, name: "Ada", token: "xyz" }, ["id", "name", "missing"])',
              output: "{ id: 1, name: 'Ada' }",
              note: 'Missing keys are skipped instead of creating { missing: undefined }',
            },
            {
              code: 'const pickBad = (obj, keys) => Object.fromEntries(keys.map(k => [k, obj[k]]));\npickBad({ id: 1 }, ["id", "toString", "missing"])',
              output: '{ id: 1, toString: [Function: toString], missing: undefined }',
              note: 'TRAP without Object.hasOwn(): leaks prototype methods & adds undefined keys!',
            },
          ],
        },
        {
          name: 'excludedKeys (for omit)',
          type: 'destructuring | Set<string>',
          optional: false,
          desc: 'Use rest destructuring for static known keys, or a Set with Object.entries().filter() when the keys to omit are dynamic at runtime.',
          examples: [
            {
              code: 'const user = { id: 7, name: "Bo", password: "secret" };\nconst { password, ...safeUser } = user;\nsafeUser',
              output: "{ id: 7, name: 'Bo' }",
              note: 'Static omit via rest destructuring (creates a new object)',
            },
            {
              code: 'const omit = (obj, drop) => {\n  const set = new Set(drop);\n  return Object.fromEntries(Object.entries(obj).filter(([k]) => !set.has(k)));\n};\nomit({ a: 1, b: 2, c: 3 }, ["b", "z"])',
              output: '{ a: 1, c: 3 }',
              note: 'Dynamic omit in O(n) time using a Set',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Omit dynamic computed key via destructuring',
          code: 'const removeKey = (obj, key) => {\n  const { [key]: _, ...rest } = obj;\n  return rest;\n};\nremoveKey({ a: 1, b: 2, c: 3 }, "b")',
          output: '{ a: 1, c: 3 }',
        },
      ],
      gotchas: [
        'In pick(), checking k in obj instead of Object.hasOwn(obj, k) lets prototype keys like "toString" or "constructor" sneak through!',
        'Rest destructuring const { a, ...rest } = obj still declares local variable a in scope (causing unused-variable lint warnings unless prefixed like _a).',
      ],
    },
  ],

  python: [
    {
      id: 'dict-comp-map',
      name: '{k: fn(v) for k, v in d.items()}',
      syntax:
        '{k: fn(v) for k, v in d.items()}\n{fn_k(k): fn_v(v) for k, v in d.items()}',
      summary:
        'Python\'s dict comprehension is the built-in, ultra-readable one-liner for transforming keys, values, or both into a brand-new dictionary — no entries/fromEntries ceremony required.',
      returns:
        'A NEW dict with transformed keys/values in iteration order. Does NOT mutate d.',
      tip: '{k: v * 2 for k, v in d.items()} ≈ JS Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, v * 2])) — far more concise in Python!',
      equivalent: { lang: 'js', id: 'map-entries', label: 'Object.fromEntries(...map())' },
      args: [
        {
          name: 'key_expr: val_expr',
          type: 'key: value expressions',
          optional: false,
          desc: 'The colon : between key_expr and val_expr is what distinguishes a dict comprehension {k: v ...} from a set comprehension {x ...}!',
          examples: [
            {
              code: "prices = {'apple': 2, 'banana': 5}\n{k: v * 2 for k, v in prices.items()}",
              output: "{'apple': 4, 'banana': 10}",
              note: 'Transform every value',
            },
            {
              code: "raw = {'FirstName': 'Ada', 'Role': 'Admin'}\n{k.lower(): v.upper() for k, v in raw.items()}",
              output: "{'firstname': 'ADA', 'role': 'ADMIN'}",
              note: 'Transform both keys and values at once',
            },
            {
              code: "nums = [1, 2, 3]\n{n: n ** 2 for n in nums}",
              output: '{1: 1, 2: 4, 3: 9}',
              note: 'Build a lookup dict from any iterable (not just another dict!)',
            },
            {
              code: "{k.lower(): v for k, v in {'A': 1, 'a': 2}.items()}",
              output: "{'a': 2}",
              note: 'Colliding output keys overwrite earlier ones (last wins)',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Conditional value expression (if/else BEFORE for)',
          code: "scores = {'ann': 85, 'bob': 42}\n{name: ('pass' if s >= 60 else 'fail') for name, s in scores.items()}",
          output: "{'ann': 'pass', 'bob': 'fail'}",
        },
      ],
      gotchas: [
        'Forgetting the colon : (writing {(k, v) for k, v in d.items()}) silently creates a SET of tuples instead of a dict!',
        'Put ternary A if cond else B BEFORE for (transforms every value), whereas trailing if cond AFTER for filters entries out.',
      ],
    },
    {
      id: 'dict-comp-filter',
      name: '{k: v for ... if cond}',
      syntax:
        '{k: v for k, v in d.items() if condition}\n{k: d[k] for k in allowed_keys if k in d}   # pick\n{k: v for k, v in d.items() if k not in drop}  # omit',
      summary:
        'Appending an if clause to a dict comprehension filters entries into a new dictionary — handling value filtering, None stripping, key picking, and key omitting with one unified syntax.',
      returns:
        'A NEW dict containing only entries that satisfy condition. Does NOT mutate d.',
      tip: '{k: v for k, v in d.items() if cond} ≈ JS Object.fromEntries(Object.entries(obj).filter(([k, v]) => cond)).',
      equivalent: { lang: 'js', id: 'filter-entries', label: 'Object.fromEntries(...filter())' },
      args: [
        {
          name: 'if condition',
          type: 'boolean expression',
          optional: false,
          desc: 'Evaluated for each item; only truthy matches are inserted into the new dict.',
          examples: [
            {
              code: "scores = {'ann': 92, 'ben': 58, 'cal': 81}\n{k: v for k, v in scores.items() if v >= 80}",
              output: "{'ann': 92, 'cal': 81}",
            },
            {
              code: "query = {'q': 'books', 'page': 0, 'tag': None}\n{k: v for k, v in query.items() if v is not None}",
              output: "{'q': 'books', 'page': 0}",
              note: 'Use `v is not None` (not `if v`) so valid 0 / False / "" are preserved!',
            },
            {
              code: "user = {'id': 1, 'name': 'Ada', 'password': 'secret'}\n{k: user[k] for k in ('id', 'name', 'missing') if k in user}",
              output: "{'id': 1, 'name': 'Ada'}",
              note: 'Pick allowed keys safely without KeyError',
            },
            {
              code: "user = {'id': 1, 'name': 'Ada', 'password': 'secret'}\ndrop = {'password', 'token'}\n{k: v for k, v in user.items() if k not in drop}",
              output: "{'id': 1, 'name': 'Ada'}",
              note: 'Omit unwanted keys in O(n) using a set',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Filter AND transform in the same comprehension',
          code: "stock = {'pen': 10, 'tape': 0, 'book': 4}\n{item: f'{qty} left' for item, qty in stock.items() if qty > 0}",
          output: "{'pen': '10 left', 'book': '4 left'}",
        },
      ],
      gotchas: [
        'Writing if v instead of if v is not None drops falsy-but-valid values like 0, False, [], and "".',
        'When omitting many keys, store excluded keys in a set (drop = {"a", "b"}) rather than a list so k not in drop stays O(1).',
      ],
    },
    {
      id: 'invert-dict',
      name: '{v: k for k, v in d.items()}',
      syntax:
        '{v: k for k, v in d.items()}',
      summary:
        'Swaps keys and values in a single dict comprehension. Unlike JavaScript (which turns inverted keys into strings), Python preserves the exact type of every value (int, tuple, bool, str) — provided every value is hashable!',
      returns:
        'A NEW dict mapping each value to its key. Does NOT mutate d.',
      tip: '{v: k for k, v in d.items()} ≈ JS Object.fromEntries(Object.entries(obj).map(([k, v]) => [v, k])), except Python keeps int/tuple key types intact!',
      equivalent: { lang: 'js', id: 'invert-entries', label: 'Object.fromEntries(...map(([k, v]) => [v, k]))' },
      args: [
        {
          name: 'd',
          type: 'dict with hashable values',
          optional: false,
          desc: 'Source dictionary. Every value in d MUST be hashable (immutable), and duplicate values overwrite earlier keys.',
          examples: [
            {
              code: "codes = {'ok': 200, 'not_found': 404}\n{v: k for k, v in codes.items()}",
              output: "{200: 'ok', 404: 'not_found'}",
              note: 'Integer values stay real int keys (200, not "200"!)',
            },
            {
              code: "roles = {'alice': 'admin', 'bob': 'user', 'carol': 'admin'}\n{v: k for k, v in roles.items()}",
              output: "{'admin': 'carol', 'user': 'bob'}",
              note: 'TRAP: duplicate value "admin" silently overwrites "alice" with "carol"!',
            },
            {
              code: "tags = {'post1': ['py', 'js']}\n{v: k for k, v in tags.items()}",
              output: "TypeError: unhashable type: 'list'",
              note: 'Mutable values (list, dict, set) cannot become dict keys!',
            },
            {
              code: "flags = {'one': 1, 'yes': True}\n{v: k for k, v in flags.items()}",
              output: "{1: 'yes'}",
              note: 'SNEAKY GOTCHA: 1 == True and hash(1) == hash(True), so they collide!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Invert without losing duplicate values using setdefault()',
          code: "roles = {'alice': 'admin', 'bob': 'user', 'carol': 'admin'}\nby_role = {}\nfor user, role in roles.items():\n    by_role.setdefault(role, []).append(user)\nby_role",
          output: "{'admin': ['alice', 'carol'], 'user': ['bob']}",
        },
      ],
      gotchas: [
        'Duplicate values silently overwrite earlier entries (last key wins)! Check len(inverted) == len(d) if 1-to-1 uniqueness is required.',
        'Unhashable values like lists or dicts raise TypeError: unhashable type — convert lists to tuple(v) first if needed.',
        'In Python, True == 1 == 1.0 (and False == 0), so inverting a dict containing both 1 and True as values collapses them into a single key!',
      ],
    },
    {
      id: 'merge-union',
      name: 'd1 | d2  /  {**d1, **d2}',
      syntax:
        'merged = d1 | d2            # Python 3.9+ union operator (new dict)\nmerged = {**d1, **d2, "c": 3}  # dict unpacking (Python 3.5+, allows extra literals)\nd1 |= d2                    # IN-PLACE update (mutates d1!)',
      summary:
        'Python offers two clean ways to shallow-merge dictionaries into a new dict: the modern union operator d1 | d2 (Python 3.9+) and dict unpacking {**d1, **d2}. In both forms, when keys collide, the RIGHTMOST dictionary\'s value wins.',
      returns:
        'd1 | d2 and {**d1, **d2} return a NEW dict without mutating d1 or d2. (Note: d1 |= d2 mutates d1 in place!)',
      tip: 'd1 | d2 and {**d1, **d2} ≈ JS { ...a, ...b } — rightmost wins and nested dicts are shallow-copied.',
      equivalent: { lang: 'js', id: 'spread-merge', label: '{ ...a, ...b }' },
      args: [
        {
          name: 'd1, d2',
          type: 'dict',
          optional: false,
          desc: 'Dictionaries to combine from left to right. d1 | d2 requires both operands to be dicts; {**d1, **d2} works on any mapping and lets you mix inline key: value pairs.',
          examples: [
            {
              code: "defaults = {'theme': 'light', 'retries': 3}\ncustom = {'theme': 'dark'}\ndefaults | custom",
              output: "{'theme': 'dark', 'retries': 3}",
              note: 'Rightmost value ("dark") wins; defaults is untouched',
            },
            {
              code: "a = {1: 'one'}\nb = {2: 'two'}\n{**a, **b, 3: 'three'}",
              output: "{1: 'one', 2: 'two', 3: 'three'}",
              note: '{**a, **b} works with non-string keys too (unlike func(**d)!)',
            },
            {
              code: "{'a': 1} | [('b', 2)]",
              output: "TypeError: unsupported operand type(s) for |: 'dict' and 'list'",
              note: '| requires a dict on both sides (whereas |= accepts key-value iterables!)',
            },
            {
              code: "d1 = {'a': 1, 'b': 2}\nd2 = {'b': 99, 'a': 1}\nd1 | d2",
              output: "{'a': 1, 'b': 99}",
              note: 'Key order keeps d1\'s first-seen position ("a" stays before "b")',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Difference between d1 | d2 (new dict) and d1 |= d2 (mutates in place)',
          code: "a = {'x': 1}\nb = a | {'y': 2}    # a is still {'x': 1}\nc = {'x': 1}\nc |= [('y', 2)]     # mutates c in place, like c.update()!\n(a, b, c)",
          output: "({'x': 1}, {'x': 1, 'y': 2}, {'x': 1, 'y': 2})",
        },
      ],
      gotchas: [
        'Both d1 | d2 and {**d1, **d2} are SHALLOW merges: nested dicts under colliding keys are replaced wholesale, not recursively merged.',
        'd1 | [("b", 2)] raises TypeError, whereas augmented assignment d1 |= [("b", 2)] succeeds (because |= behaves like d1.update())!',
        'Do NOT confuse dict(d1, **d2) with {**d1, **d2}: dict(d1, **d2) crashes with TypeError if d2 has integer/tuple keys!',
      ],
    },
    {
      id: 'dict-zip',
      name: 'dict(zip(keys, values))',
      syntax:
        'dict(zip(keys, values))\ndict(zip(keys, values, strict=True))   # Python 3.10+: raises ValueError on length mismatch',
      summary:
        'Pairs up a sequence of keys and a sequence of values element-by-element into a new dictionary. Clean, fast, and heavily used when combining CSV headers with row values or parallel API arrays.',
      returns:
        'A NEW dict built from paired (key, value) tuples. Does NOT mutate keys or values.',
      tip: 'dict(zip(ks, vs)) ≈ JS Object.fromEntries(ks.map((k, i) => [k, vs[i]])).',
      equivalent: { lang: 'js', id: 'map-entries', label: 'Object.fromEntries(keys.map((k, i) => [k, vals[i]]))' },
      args: [
        {
          name: 'keys, values',
          type: 'iterables',
          optional: false,
          desc: 'Any two iterables (lists, tuples, generators, strings). Duplicate keys overwrite earlier values.',
          examples: [
            {
              code: "headers = ['id', 'name', 'role']\nrow = [42, 'Ada', 'admin']\ndict(zip(headers, row))",
              output: "{'id': 42, 'name': 'Ada', 'role': 'admin'}",
            },
            {
              code: "dict(zip(['a', 'b', 'c'], [1, 2]))",
              output: "{'a': 1, 'b': 2}",
              note: 'TRAP: default zip() silently drops extra items from the longer iterable!',
            },
          ],
        },
        {
          name: 'strict',
          type: 'bool',
          optional: true,
          default: 'False',
          desc: 'Added in Python 3.10. When strict=True, zip() raises ValueError if keys and values have different lengths instead of silently losing data.',
          examples: [
            {
              code: "dict(zip(['a', 'b', 'c'], [1, 2], strict=True))",
              output: 'ValueError: zip() argument 2 is shorter than argument 1',
              note: 'strict=True catches misaligned parallel lists immediately!',
            },
            {
              code: "dict(zip(['a', 'b'], [1, 2], strict=True))",
              output: "{'a': 1, 'b': 2}",
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Initialize keys to sequential numbers with range()',
          code: "days = ['Mon', 'Tue', 'Wed']\ndict(zip(days, range(1, 4)))",
          output: "{'Mon': 1, 'Tue': 2, 'Wed': 3}",
        },
      ],
      gotchas: [
        'Without strict=True, zip() stops at the SHORTEST iterable and silently discards leftover keys or values — pass strict=True (Python 3.10+) whenever lengths are expected to match!',
        'If keys is a generator/iterator, dict(zip(keys, values)) consumes it once.',
      ],
    },
    {
      id: 'chainmap',
      name: 'collections.ChainMap()',
      syntax:
        'from collections import ChainMap\ncm = ChainMap(cli_args, env_vars, defaults)',
      summary:
        'Groups multiple dictionaries into a single live, dict-like view WITHOUT copying or merging them in memory. Searches the maps from LEFT to RIGHT, so the FIRST dictionary containing the key wins — perfect for layered config scopes (CLI → env → defaults).',
      returns:
        'A live ChainMap view wrapping the original dicts in O(1) time. Does NOT copy or mutate the underlying dicts on creation.',
      tip: 'WATCH THE DIRECTION: ChainMap(high, low) checks LEFT-to-right (first wins), whereas low | high merges left-to-right so RIGHTMOST wins!',
      equivalent: null,
      args: [
        {
          name: '*maps',
          type: 'mapping...',
          optional: true,
          default: '{}',
          desc: 'Zero or more dictionaries ordered from highest priority (searched first) to lowest fallback priority (searched last). If omitted, starts with a single empty dict.',
          examples: [
            {
              code: "from collections import ChainMap\ncli = {'debug': True}\ndefaults = {'debug': False, 'port': 8080}\ncfg = ChainMap(cli, defaults)\n(cfg['debug'], cfg['port'])",
              output: '(True, 8080)',
              note: 'FIRST map (cli) wins on "debug"; falls back to defaults for "port"',
            },
            {
              code: "from collections import ChainMap\na = {'x': 1}\nb = {'y': 2}\ncm = ChainMap(a, b)\nb['y'] = 99\ncm['y']",
              output: '99',
              note: 'Live view: changes to underlying dicts appear immediately!',
            },
            {
              code: "from collections import ChainMap\na = {'x': 1}\nb = {'y': 2}\ncm = ChainMap(a, b)\ncm['y'] = 500\n(a, b)",
              output: "({'x': 1, 'y': 500}, {'y': 2})",
              note: 'TRAP: writes/deletes on ChainMap ALWAYS hit only maps[0] (a), never b!',
            },
            {
              code: "from collections import ChainMap\ncm = ChainMap({'a': 1}, {'b': 2})\ndel cm['b']",
              output: "KeyError: \"Key not found in the first mapping: 'b'\"",
              note: 'del cm[k] raises KeyError if k only lives in a fallback map!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Nested lexical scopes with .new_child() and .parents',
          code: "from collections import ChainMap\nroot = ChainMap({'x': 1, 'y': 10})\nchild = root.new_child({'x': 99})\n(child['x'], child['y'], child.parents['x'])",
          output: '(99, 10, 1)',
        },
      ],
      gotchas: [
        'Priority order is OPPOSITE to d1 | d2: ChainMap(override, default) puts highest priority FIRST, whereas default | override puts highest priority LAST!',
        'All mutations (cm[k] = v, del cm[k], cm.pop(k)) operate ONLY on the first dictionary (cm.maps[0]), never touching fallback dicts.',
      ],
    },
  ],
};
