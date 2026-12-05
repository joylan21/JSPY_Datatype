// JavaScript Object vs Python dict — checking keys, values & emptiness

export default {
  js: [
    {
      id: 'object-has-own',
      name: 'Object.hasOwn()',
      syntax: 'Object.hasOwn(obj, prop)',
      summary:
        'ES2022 best practice for testing whether an object directly owns a property (without walking the prototype chain). Unlike obj.hasOwnProperty(), it works safely even on null-prototype dictionaries (Object.create(null)) and objects that define their own "hasOwnProperty" key!',
      returns:
        'Boolean true if prop is an own property of obj (even when its value is undefined or non-enumerable), otherwise false. Does NOT mutate obj.',
      tip: 'Object.hasOwn(obj, k) ≈ Python k in d — ALWAYS prefer Object.hasOwn() over "k in obj" or obj.hasOwnProperty(k) for plain dictionary lookups in modern JS!',
      equivalent: { lang: 'python', id: 'in-dict', label: 'key in d' },
      args: [
        {
          name: 'obj',
          type: 'Object',
          optional: false,
          desc: 'Object to inspect. Works on plain objects, arrays, class instances, and Object.create(null). Throws TypeError if null or undefined.',
          examples: [
            {
              code: "const user = { name: 'Ada', bio: undefined };\n[Object.hasOwn(user, 'name'), Object.hasOwn(user, 'bio')]",
              output: '[true, true]',
              note: 'True even when the property value is undefined!',
            },
            {
              code: "Object.hasOwn({}, 'toString')",
              output: 'false',
              note: 'Ignores inherited Object.prototype methods!',
            },
            {
              code: "const bare = Object.create(null);\nbare.ok = 1;\nObject.hasOwn(bare, 'ok')",
              output: 'true',
              note: 'Safe on Object.create(null) where .hasOwnProperty crashes',
            },
            {
              code: "Object.hasOwn(null, 'a')",
              output: 'TypeError: Cannot convert undefined or null to object',
            },
          ],
        },
        {
          name: 'prop',
          type: 'string | Symbol',
          optional: false,
          desc: 'String name or Symbol of the property to test. Non-Symbol values are coerced to strings (e.g. 0 → "0").',
          examples: [
            {
              code: "const sym = Symbol('id');\nObject.hasOwn({ [sym]: 99 }, sym)",
              output: 'true',
              note: 'Works with Symbol keys too',
            },
            {
              code: 'Object.hasOwn([10, 20], 1)',
              output: 'true',
              note: 'Index 1 coerced to "1" on an array',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe untrusted JSON key check (immune to "hasOwnProperty" or "toString")',
          code: 'const payload = JSON.parse(\'{"hasOwnProperty": "boom"}\');\n[Object.hasOwn(payload, "hasOwnProperty"), Object.hasOwn(payload, "toString")]',
          output: '[true, false]',
        },
      ],
      gotchas: [
        'Returns true for non-enumerable own properties too (e.g. Object.hasOwn([], "length") is true).',
        'Throws TypeError on null or undefined — guard with obj != null && Object.hasOwn(obj, k) when obj may be nullable.',
      ],
    },
    {
      id: 'has-own-property',
      name: 'obj.hasOwnProperty()',
      syntax: 'obj.hasOwnProperty(prop)\nObject.prototype.hasOwnProperty.call(obj, prop)',
      summary:
        'The classic pre-ES2022 method inherited from Object.prototype that checks whether prop is a direct own property on obj. Superseded in modern JavaScript by the safer static Object.hasOwn(obj, prop).',
      returns:
        'Boolean true if prop is an own property of obj, otherwise false. Does NOT mutate obj.',
      tip: 'Legacy version of Object.hasOwn(obj, k) (≈ Python k in d). Prefer Object.hasOwn() in ES2022+ code!',
      equivalent: { lang: 'python', id: 'in-dict', label: 'key in d' },
      args: [
        {
          name: 'prop',
          type: 'string | Symbol',
          optional: false,
          desc: 'Name or Symbol of the own property to check. Ignores inherited properties on the prototype chain.',
          examples: [
            {
              code: "const cfg = { debug: false };\n[cfg.hasOwnProperty('debug'), cfg.hasOwnProperty('toString')]",
              output: '[true, false]',
            },
            {
              code: "const bare = Object.create(null);\nbare.a = 1;\nbare.hasOwnProperty('a')",
              output: 'TypeError: bare.hasOwnProperty is not a function',
              note: 'CRASHES on Object.create(null)!',
            },
            {
              code: "const poisoned = { hasOwnProperty: () => false, a: 1 };\n[poisoned.hasOwnProperty('a'), Object.prototype.hasOwnProperty.call(poisoned, 'a')]",
              output: '[false, true]',
              note: 'Data key named "hasOwnProperty" shadows the method!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Why ESLint no-prototype-builtins flags obj.hasOwnProperty()',
          code: "// Safe pre-ES2022 workaround vs modern ES2022:\nconst d = Object.create(null);\nd.k = 42;\n[Object.prototype.hasOwnProperty.call(d, 'k'), Object.hasOwn(d, 'k')]",
          output: '[true, true]',
        },
      ],
      gotchas: [
        'Never call untrustedInput.hasOwnProperty(k) directly: if the parsed JSON contains {"hasOwnProperty": 1} or the object was created via Object.create(null), it throws a TypeError! Use Object.hasOwn(obj, k).',
      ],
    },
    {
      id: 'in-operator',
      name: "'key' in obj",
      syntax: 'prop in obj',
      summary:
        'Tests whether a property exists EITHER directly on obj OR anywhere up its prototype chain! While it looks identical to Python’s key in d, it behaves dangerously differently on plain objects because inherited methods like "toString" and "valueOf" return true!',
      returns:
        'Boolean true if prop is an own OR inherited property of obj, otherwise false. Does NOT mutate obj.',
      tip: 'TRAP ALERT: JS "k" in obj checks the prototype chain too ("toString" in {} === true!), whereas Python k in d ONLY checks dict keys ("keys" in {} === False)! Use Object.hasOwn(obj, k) for dict-style checks.',
      equivalent: { lang: 'python', id: 'in-dict', label: 'key in d' },
      args: [
        {
          name: 'prop',
          type: 'string | Symbol | #privateField',
          optional: false,
          desc: 'Left-hand key name or Symbol (or ES2022 #private class field) to search for on obj and its prototype chain.',
          examples: [
            {
              code: "const user = { name: 'Ada' };\n['name' in user, 'age' in user]",
              output: '[true, false]',
            },
            {
              code: "['toString' in {}, 'constructor' in {}, 'valueOf' in {}]",
              output: '[true, true, true]',
              note: 'HUGE GOTCHA: inherited Object.prototype keys return true!',
            },
            {
              code: "'x' in { x: undefined }",
              output: 'true',
              note: 'True even when the property value is undefined',
            },
          ],
        },
        {
          name: 'obj',
          type: 'Object',
          optional: false,
          desc: 'Right-hand target MUST be an Object (not null, undefined, or a primitive string/number), or JS throws a TypeError.',
          examples: [
            {
              code: "'a' in 'hello'",
              output: "TypeError: Cannot use 'in' operator to search for 'a' in hello",
              note: 'Throws TypeError on primitives (use str.includes() for strings!)',
            },
            {
              code: "'toString' in Object.create(null)",
              output: 'false',
              note: 'Null-prototype objects have no inherited keys',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Where "in" shines: feature detection on DOM / class instances',
          code: "class Animal { speak() {} }\nconst dog = new Animal();\n['speak' in dog, Object.hasOwn(dog, 'speak')]",
          output: '[true, false]',
        },
      ],
      gotchas: [
        'Biggest Python → JS bug: checking if (word in counts) on a word-frequency object {} returns true for words like "constructor", "toString", and "valueOf" before you ever saw them! Use Object.hasOwn(counts, word) or a Map.',
        'On arrays, x in arr checks INDEXES (2 in ["a", "b", "c"] is true, "a" in ["a", "b"] is false!) — exact opposite of Python x in lst!',
      ],
    },
    {
      id: 'undefined-check',
      name: 'obj[key] !== undefined',
      syntax: 'obj[key] !== undefined',
      summary:
        'Reads the property and checks that its value is not undefined. Fast and common for optional config fields, but NOT a true key-existence check: it returns false when a key genuinely exists with value undefined, and true for inherited prototype methods!',
      returns:
        'Boolean true if reading obj[key] yields any value other than undefined, otherwise false. Does NOT mutate obj.',
      tip: 'Use obj[k] !== undefined when you mean "has a defined value", NOT when you mean "does this key exist" (use Object.hasOwn(obj, k) for key existence).',
      equivalent: null,
      args: [
        {
          name: 'obj[key]',
          type: 'property read',
          optional: false,
          desc: 'Evaluates obj[key] (triggering getters and walking the prototype chain) and compares strictly against undefined.',
          examples: [
            {
              code: 'const opts = { retries: 0, label: "" };\n[opts.retries !== undefined, opts.timeout !== undefined]',
              output: '[true, false]',
              note: 'Correctly keeps falsy 0 and "" (unlike if (opts.retries)!)',
            },
            {
              code: 'const state = { user: undefined };\n[state.user !== undefined, Object.hasOwn(state, "user")]',
              output: '[false, true]',
              note: 'FAILS when key exists with explicit value undefined!',
            },
            {
              code: '({})["toString"] !== undefined',
              output: 'true',
              note: 'Prototype trap: inherited methods are NOT undefined!',
            },
            {
              code: 'const maybeNull = null;\nmaybeNull?.key !== undefined',
              output: 'false',
              note: 'Combine with ?. optional chaining if obj might be null',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Patch update: distinguish "field omitted" vs "field set to undefined"',
          code: 'const patch = { bio: undefined };\n// Wrong: patch.bio !== undefined skips clearing bio!\n// Right: Object.hasOwn(patch, "bio") detects explicit key:\n[patch.bio !== undefined, Object.hasOwn(patch, "bio")]',
          output: '[false, true]',
        },
      ],
      gotchas: [
        'Fails in BOTH directions as a pure key check: false negative on { k: undefined } AND false positive on ({})["toString"]!',
        'Reading obj[key] invokes any getter defined on key (whereas Object.hasOwn(obj, key) inspects the descriptor without running getters).',
      ],
    },
    {
      id: 'values-includes',
      name: 'Object.values(obj).includes()',
      syntax: 'Object.values(obj).includes(searchValue)',
      summary:
        'Checks whether any own enumerable string-keyed property of obj holds searchValue. Runs in O(n) linear time and uses SameValueZero equality (so even NaN can be matched!).',
      returns:
        'Boolean true if searchValue matches at least one value in Object.values(obj), otherwise false. Does NOT mutate obj.',
      tip: 'Object.values(obj).includes(val) ≈ Python val in d.values() — both perform an O(n) scan across values.',
      equivalent: { lang: 'python', id: 'in-values', label: 'val in d.values()' },
      args: [
        {
          name: 'searchValue',
          type: 'any',
          optional: false,
          desc: 'Value to look for among own enumerable string-keyed values using SameValueZero (=== except NaN matches NaN; objects compare by reference, NOT deep structure!).',
          examples: [
            {
              code: "const roles = { ada: 'admin', bob: 'editor' };\n[Object.values(roles).includes('admin'), Object.values(roles).includes('guest')]",
              output: '[true, false]',
            },
            {
              code: 'Object.values({ a: 1, b: NaN }).includes(NaN)',
              output: 'true',
              note: 'SameValueZero finds NaN (even though NaN === NaN is false!)',
            },
            {
              code: 'Object.values({ item: { id: 1 } }).includes({ id: 1 })',
              output: 'false',
              note: 'Objects compare by reference in JS (unlike Python ==)!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Predicate check on values with .some() / .every()',
          code: 'const checks = { auth: true, db: true, cache: false };\n[Object.values(checks).some(Boolean), Object.values(checks).every(Boolean)]',
          output: '[true, false]',
        },
      ],
      gotchas: [
        'In JS, two separate object/array literals never match by reference ({ id: 1 } !== { id: 1 }), whereas in Python {"id": 1} in d.values() compares by structural equality and returns True! Use Object.values(obj).some(v => v.id === 1) for nested objects in JS.',
        'Allocates a temporary O(n) values array before scanning.',
      ],
    },
    {
      id: 'is-empty',
      name: 'Object.keys(obj).length === 0',
      syntax: 'Object.keys(obj).length === 0',
      summary:
        'Standard check for whether a plain JavaScript object has zero own enumerable string keys. Essential because — unlike Python! — an empty object {} is TRUTHY in JavaScript, so if (!obj) or Boolean({}) will never detect emptiness!',
      returns:
        'Boolean true if obj has no own enumerable string keys, otherwise false. Does NOT mutate obj.',
      tip: 'HUGE JS vs Python difference: Boolean({}) is true in JS vs bool({}) is False in Python! Never write if (obj) to check if a JS object is non-empty — check Object.keys(obj).length > 0.',
      equivalent: { lang: 'python', id: 'not-dict', label: 'not d / bool(d)' },
      args: [
        {
          name: 'obj',
          type: 'Object',
          optional: false,
          desc: 'Plain object to check for own enumerable string properties. Throws TypeError if null or undefined; also guard obj.constructor === Object if non-plain instances (like new Date()) might be passed!',
          examples: [
            {
              code: '[Object.keys({}).length === 0, Object.keys({ a: 1 }).length === 0]',
              output: '[true, false]',
            },
            {
              code: '[Boolean({}), !{}]',
              output: '[true, false]',
              note: 'TRAP: {} is truthy in JS — !{} is always false!',
            },
            {
              code: 'Object.keys(new Date()).length === 0',
              output: 'true',
              note: 'Watch out: Date/RegExp/Map have 0 own enumerable keys too!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Fast O(1) for...in emptiness helper (avoids allocating keys array)',
          code: 'function isEmptyPlain(obj) {\n  for (const k in obj) {\n    if (Object.hasOwn(obj, k)) return false;\n  }\n  return true;\n}\n[isEmptyPlain({}), isEmptyPlain({ a: 1 })]',
          output: '[true, false]',
        },
      ],
      gotchas: [
        'new Map(), new Set(), and new Date() have NO own enumerable properties, so Object.keys(new Map([["a", 1]])).length === 0 returns true! Check map.size === 0 on Maps/Sets, and add obj.constructor === Object when validating unknown inputs.',
        'Ignores Symbol keys and non-enumerable properties — use Reflect.ownKeys(obj).length === 0 if those count as non-empty.',
      ],
    },
  ],

  python: [
    {
      id: 'in-dict',
      name: 'key in d / key not in d',
      syntax: 'key in d\nkey not in d',
      summary:
        'Tests whether key exists in the dictionary using its hash table in O(1) average constant time. Completely clean and safe: unlike JS "key" in obj, Python’s in operator ONLY checks dictionary keys and never matches dict methods like "keys" or "get"!',
      returns:
        'Boolean True or False. Does NOT mutate d.',
      tip: 'key in d ≈ JS Object.hasOwn(obj, key) — O(1) hash lookup on keys ONLY, with zero prototype-chain traps!',
      equivalent: { lang: 'js', id: 'object-has-own', label: 'Object.hasOwn(obj, key)' },
      args: [
        {
          name: 'key',
          type: 'hashable',
          optional: false,
          desc: 'Candidate key to hash and look up in d. Passing an unhashable mutable type (like a list, set, or dict) raises TypeError.',
          examples: [
            {
              code: "user = {'name': 'Ada', 'bio': None}\n['name' in user, 'bio' in user, 'age' not in user]",
              output: '[True, True, True]',
              note: 'True even when value is None; "not in" reads like English',
            },
            {
              code: "['keys' in {}, 'get' in {}, '__str__' in {}]",
              output: '[False, False, False]',
              note: 'Safe! Never collides with dict methods (unlike JS "toString" in {})',
            },
            {
              code: '[1 in {True: "yes"}, 1.0 in {1: "one"}]',
              output: '[True, True]',
              note: 'Equal hashes + == equality match (1 == True == 1.0)!',
            },
            {
              code: "[1, 2] in {'a': 1}",
              output: "TypeError: cannot use 'list' as a dict key (unhashable type: 'list')",
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Prefer "key in d" over redundant "key in d.keys()"',
          code: "d = {'host': 'localhost', 'port': 5432}\n['port' in d, 'ssl' not in d]",
          output: '[True, True]',
        },
      ],
      gotchas: [
        'key in d ALWAYS checks KEYS, never values: "admin" in {"role": "admin"} is False! Use "admin" in d.values() to check values.',
        'Because Python hashes 1, 1.0, and True identically and 1 == True == 1.0, checking True in {1: "a"} returns True!',
        'Avoid obsolete Python 2 d.has_key(k) — it was removed in Python 3.',
      ],
    },
    {
      id: 'in-values',
      name: 'val in d.values()',
      syntax: 'val in d.values()\nval not in d.values()',
      summary:
        'Checks whether any entry in the dictionary has a value equal (==) to val. Because dictionaries are hashed by key rather than value, this performs an O(n) linear scan that stops at the first match.',
      returns:
        'Boolean True if val equals at least one value in d, otherwise False. Does NOT mutate d.',
      tip: 'val in d.values() ≈ JS Object.values(obj).includes(val) — except Python == compares nested lists/dicts by deep value equality rather than reference!',
      equivalent: { lang: 'js', id: 'values-includes', label: 'Object.values(obj).includes(val)' },
      args: [
        {
          name: 'val',
          type: 'any (hashable or unhashable)',
          optional: false,
          desc: 'Value to search for using == equality. Unlike keys, val can be an unhashable list or dict without raising TypeError!',
          examples: [
            {
              code: "roles = {'ada': 'admin', 'bob': 'editor'}\n['admin' in roles.values(), 'guest' not in roles.values()]",
              output: '[True, True]',
            },
            {
              code: "groups = {'devs': [1, 2], 'ops': [3, 4]}\n[1, 2] in groups.values()",
              output: 'True',
              note: 'Works on unhashable lists and compares structurally with ==!',
            },
            {
              code: "None in {'a': 1, 'b': None}.values()",
              output: 'True',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Find which key(s) hold a target value',
          code: "scores = {'ada': 100, 'bob': 85, 'kai': 100}\n[k for k, v in scores.items() if v == 100]",
          output: "['ada', 'kai']",
        },
      ],
      gotchas: [
        'O(n) time: if you repeatedly look up keys by value thousands of times, build a reverse dict {v: k for k, v in d.items()} (or set(d.values())) once for O(1) lookups.',
        'Uses == equality, so True in {"count": 1}.values() evaluates to True because True == 1 in Python!',
      ],
    },
    {
      id: 'in-items',
      name: '(k, v) in d.items()',
      syntax: '(key, val) in d.items()\n(key, val) not in d.items()',
      summary:
        'Tests in O(1) time whether key exists in d AND its associated value equals val. Python hashes key to jump straight to the slot and then compares the stored value with ==.',
      returns:
        'Boolean True if d contains key mapped to a value equal to val, otherwise False. Does NOT mutate d.',
      tip: '(k, v) in d.items() ≈ JS Object.hasOwn(obj, k) && obj[k] === v — one crisp expression in Python!',
      equivalent: null,
      args: [
        {
          name: '(key, val)',
          type: '2-tuple (hashable key, any val)',
          optional: false,
          desc: 'Exact (key, value) 2-tuple to check. Non-2-tuples cleanly return False; unhashable keys raise TypeError, whereas unhashable values (like lists) work fine!',
          examples: [
            {
              code: "cfg = {'mode': 'prod', 'retries': 3}\n[('mode', 'prod') in cfg.items(), ('mode', 'dev') in cfg.items()]",
              output: '[True, False]',
              note: 'Both key AND value must match',
            },
            {
              code: "data = {'tags': ['py', 'js']}\n('tags', ['py', 'js']) in data.items()",
              output: 'True',
              note: 'Even works when the value is an unhashable list!',
            },
            {
              code: "'mode' in {'mode': 'prod'}.items()",
              output: 'False',
              note: 'Checking a bare key (not a 2-tuple) against .items() is False!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Verify a subset of key-value settings with <= on items()',
          code: "required = {'ssl': True, 'port': 5432}\nactual = {'host': 'db', 'ssl': True, 'port': 5432}\nrequired.items() <= actual.items()",
          output: 'True',
        },
      ],
      gotchas: [
        'Must pass a 2-tuple (k, v) — passing a list [k, v] returns False because tuples never equal lists in Python ([k, v] != (k, v))!',
      ],
    },
    {
      id: 'not-dict',
      name: 'not d / bool(d)',
      syntax: 'not d          # True when empty\nbool(d)        # True when non-empty\nif d: ...',
      summary:
        'Idiomatic PEP 8 way to test whether a dictionary is empty or non-empty in O(1) time. In Python, an empty dict {} is FALSY and any non-empty dict is TRUTHY — the exact opposite of JavaScript!',
      returns:
        'Boolean: not d returns True when len(d) == 0; bool(d) returns True when len(d) > 0. Does NOT mutate d.',
      tip: 'not d ≈ JS Object.keys(obj).length === 0 — remember {} is falsy in Python (bool({}) == False) vs truthy in JS (Boolean({}) === true)!',
      equivalent: { lang: 'js', id: 'is-empty', label: 'Object.keys(obj).length === 0' },
      args: [
        {
          name: 'd',
          type: 'dict',
          optional: false,
          desc: 'Dictionary evaluated for truthiness via its internal length (len(d) != 0) in O(1) constant time.',
          examples: [
            {
              code: '[not {}, bool({}), not {"a": 1}, bool({"a": 1})]',
              output: '[True, False, False, True]',
            },
            {
              code: 'bool({"a": False, "b": None, "c": 0})',
              output: 'True',
              note: 'Non-empty dict is truthy even if every value inside is falsy!',
            },
            {
              code: 'd = {}\n"empty" if not d else "has items"',
              output: "'empty'",
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Watch out when d might be None vs {}',
          code: 'def describe(d=None):\n    if d is None:\n        return "missing"\n    if not d:\n        return "empty dict"\n    return "non-empty"\n[describe(), describe({}), describe({"k": 1})]',
          output: "['missing', 'empty dict', 'non-empty']",
        },
      ],
      gotchas: [
        'Both None and {} are falsy! If None and {} mean different things in your function (e.g. "argument omitted" vs "explicit empty dict"), test if d is None: explicitly before if not d:.',
        'Fallback trap: d = custom_dict or {"default": 1} replaces an intentionally passed empty {} with the default! Use custom_dict if custom_dict is not None else {"default": 1}.',
      ],
    },
    {
      id: 'any-all',
      name: 'any(d) / all(d.values())',
      syntax: 'any(d.values())\nall(d.values())\nall(v > 0 for v in d.values())',
      summary:
        'Built-in short-circuiting functions that check whether ANY item is truthy (any) or EVERY item is truthy (all). Crucial Python rule: passing d directly (any(d) / all(d)) iterates over KEYS — pass d.values() when testing values!',
      returns:
        'Boolean True or False (stops scanning as soon as the outcome is decided). Does NOT mutate d.',
      tip: 'all(d.values()) / any(d.values()) ≈ JS Object.values(obj).every(Boolean) / .some(Boolean).',
      equivalent: null,
      args: [
        {
          name: 'iterable (d.values() / generator)',
          type: 'iterable',
          optional: false,
          desc: 'Values or generator expression to test. On an empty iterable, any([]) returns False and all([]) returns True (vacuous truth!).',
          examples: [
            {
              code: "checks = {'auth': True, 'db': True, 'cache': False}\n[any(checks.values()), all(checks.values())]",
              output: '[True, False]',
            },
            {
              code: "flags = {'a': False, 'b': False}\n[all(flags), all(flags.values())]",
              output: '[True, False]',
              note: 'TRAP: all(flags) checks KEYS ("a", "b" are non-empty truthy strings)!',
            },
            {
              code: '[any({}.values()), all({}.values())]',
              output: '[False, True]',
              note: 'Empty dict: any() is False, all() is vacuously True!',
            },
            {
              code: "scores = {'ada': 92, 'bob': 75, 'kai': 88}\nall(s >= 60 for s in scores.values())",
              output: 'True',
              note: 'Short-circuiting generator expression',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Validate that no required form field is blank',
          code: "form = {'email': 'ada@lovelace.org', 'name': 'Ada', 'city': ''}\nall(bool(v.strip()) for v in form.values())",
          output: 'False',
        },
      ],
      gotchas: [
        'Classic bug: writing all(d) instead of all(d.values())! Iterating over d yields its KEYS, and non-empty string keys like "ok" are ALWAYS truthy — so all({"ok": False}) returns True!',
        'all({}.values()) returns True on an empty dictionary (vacuous truth — just like JS [].every(Boolean) === true). Add bool(d) and all(d.values()) if empty should fail.',
      ],
    },
  ],
};
