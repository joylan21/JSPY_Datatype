// JavaScript Object vs Python dict — keys, values, entries & live views

export default {
  js: [
    {
      id: 'object-keys',
      name: 'Object.keys()',
      syntax: 'Object.keys(obj)',
      summary:
        'Returns a static SNAPSHOT Array of an object’s own enumerable string property names. Because it builds a real Array up front, mutating obj later never changes an already-created keys array (and vice versa).',
      returns:
        'A NEW static Array of strings (own enumerable string keys). Does NOT mutate obj.',
      tip: 'Object.keys(obj) returns a static Array snapshot — unlike Python d.keys(), which returns a dynamic LIVE view that updates when d changes!',
      equivalent: { lang: 'python', id: 'keys', label: 'd.keys()' },
      args: [
        {
          name: 'obj',
          type: 'Object',
          optional: false,
          desc: 'Object whose own enumerable string keys are collected. Non-null primitives are coerced to wrapper objects (e.g. strings yield index strings, numbers/booleans yield []), whereas null or undefined throws TypeError.',
          examples: [
            {
              code: "Object.keys({ name: 'Ada', role: 'admin' })",
              output: "['name', 'role']",
              note: 'Own enumerable string keys as a real Array',
            },
            {
              code: "Object.keys({ b: 1, 10: 'x', 2: 'y', a: 2 })",
              output: "['2', '10', 'b', 'a']",
              note: 'Array-index keys sort numerically FIRST, then insertion order!',
            },
            {
              code: "Object.keys('hi')",
              output: "['0', '1']",
              note: 'Strings coerce to String wrapper with index keys',
            },
            {
              code: 'Object.keys(null)',
              output: 'TypeError: Cannot convert undefined or null to object',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Static snapshot: mutating obj later does NOT affect keys',
          code: 'const d = { a: 1 };\nconst keys = Object.keys(d);\nd.b = 2;\n[keys, Object.keys(d)]',
          output: "[['a'], ['a', 'b']]",
        },
        {
          title: 'Count own enumerable keys (JS length equivalent)',
          code: 'const user = { id: 7, name: "Ada", active: true };\nObject.keys(user).length',
          output: '3',
        },
      ],
      gotchas: [
        'Integer-index ordering trap: non-negative integer strings ("0", "2", "10") ALWAYS appear first in ascending numeric order, regardless of insertion order! Python dicts strictly keep insertion order even for int keys.',
        'Object.keys() skips inherited prototype properties (unlike for...in), non-enumerable properties, and ALL Symbol keys.',
        'Every call allocates a fresh O(n) Array in memory — unlike Python d.keys() which creates a lightweight O(1) view.',
      ],
    },
    {
      id: 'object-values',
      name: 'Object.values()',
      syntax: 'Object.values(obj)',
      summary:
        'Returns a static SNAPSHOT Array of an object’s own enumerable string-keyed property values, in the exact same order that Object.keys(obj) produces.',
      returns:
        'A NEW static Array containing the property values. Does NOT mutate obj.',
      tip: 'Object.values(obj) ≈ list(d.values()) in Python — a static Array ready for .map(), .reduce(), or Math.max(...values), whereas Python d.values() is a live view.',
      equivalent: { lang: 'python', id: 'values', label: 'd.values()' },
      args: [
        {
          name: 'obj',
          type: 'Object',
          optional: false,
          desc: 'Object whose own enumerable string-keyed values are extracted. Throws TypeError on null or undefined.',
          examples: [
            {
              code: 'Object.values({ math: 95, science: 88, art: 92 })',
              output: '[95, 88, 92]',
            },
            {
              code: "Object.values({ b: 'last', 2: 'second', 1: 'first' })",
              output: "['first', 'second', 'last']",
              note: 'Follows JS key order (integer keys first!)',
            },
            {
              code: 'Object.values({})',
              output: '[]',
            },
            {
              code: 'Object.values(undefined)',
              output: 'TypeError: Cannot convert undefined or null to object',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Sum all numeric values in an object',
          code: 'const cart = { apples: 4, bread: 3, milk: 5 };\nObject.values(cart).reduce((sum, price) => sum + price, 0)',
          output: '12',
        },
        {
          title: 'Static snapshot vs later updates',
          code: 'const scores = { a: 10 };\nconst snap = Object.values(scores);\nscores.a = 99;\n[snap, Object.values(scores)]',
          output: '[[10], [99]]',
        },
      ],
      gotchas: [
        'Values stored under Symbol keys or non-enumerable properties are NOT included.',
        'The returned Array is a shallow snapshot: primitive values are copied, so changing obj.a = 99 does not affect snap, but mutating a nested object inside snap[0] mutates both!',
      ],
    },
    {
      id: 'object-entries',
      name: 'Object.entries()',
      syntax: 'Object.entries(obj)',
      summary:
        'Returns a static SNAPSHOT Array of [key, value] 2-element arrays for all own enumerable string-keyed properties. Pairs seamlessly with destructuring in for...of, array methods, Object.fromEntries(), and new Map().',
      returns:
        'A NEW static Array of [keyString, value] pairs. Does NOT mutate obj.',
      tip: 'Object.entries(obj) ≈ list(d.items()) in Python — JS yields 2-element Arrays [k, v] in a static snapshot, while Python yields (k, v) tuples in a live view.',
      equivalent: { lang: 'python', id: 'items', label: 'd.items()' },
      args: [
        {
          name: 'obj',
          type: 'Object',
          optional: false,
          desc: 'Object whose own enumerable string-keyed [key, value] pairs are returned. Throws TypeError on null or undefined.',
          examples: [
            {
              code: "Object.entries({ host: 'localhost', port: 8080 })",
              output: "[['host', 'localhost'], ['port', 8080]]",
            },
            {
              code: 'Object.entries({})',
              output: '[]',
            },
            {
              code: "const sym = Symbol('s');\nObject.entries({ a: 1, [sym]: 2 })",
              output: "[['a', 1]]",
              note: 'Symbol keys are ignored',
            },
            {
              code: 'Object.entries(null)',
              output: 'TypeError: Cannot convert undefined or null to object',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Convert a plain Object into a real ES6 Map',
          code: "const map = new Map(Object.entries({ en: 'Hello', es: 'Hola' }));\n[map.size, map.get('es')]",
          output: "[2, 'Hola']",
        },
        {
          title: 'Transform values with Object.entries() + Object.fromEntries()',
          code: 'const prices = { book: 10, pen: 2 };\nObject.fromEntries(Object.entries(prices).map(([k, v]) => [k, v * 2]))',
          output: '{ book: 20, pen: 4 }',
        },
      ],
      gotchas: [
        'All keys in Object.entries() are strings — even if you wrote { 1: "one" }, the entry is ["1", "one"], not [1, "one"]!',
        'Static snapshot: adding or deleting keys on obj while iterating over Object.entries(obj) never causes a runtime error and never alters the in-progress array.',
      ],
    },
    {
      id: 'get-own-property-names',
      name: 'Object.getOwnPropertyNames()',
      syntax: 'Object.getOwnPropertyNames(obj)',
      summary:
        'Returns a static SNAPSHOT Array of ALL own string property names on obj — both enumerable AND non-enumerable! Useful when inspecting built-in objects, class prototypes, or hidden properties created with Object.defineProperty().',
      returns:
        'A NEW static Array of all own string keys (enumerable + non-enumerable, excluding Symbols). Does NOT mutate obj.',
      tip: 'Like Object.keys(obj) plus hidden non-enumerable string keys (such as arr.length or Error.prototype.message). Python dicts have no hidden/non-enumerable keys.',
      equivalent: null,
      args: [
        {
          name: 'obj',
          type: 'Object',
          optional: false,
          desc: 'Object to inspect for all own string keys. Non-null primitives are coerced to wrapper objects; null or undefined throws TypeError.',
          examples: [
            {
              code: "Object.getOwnPropertyNames(['x', 'y'])",
              output: "['0', '1', 'length']",
              note: 'Includes non-enumerable "length" (which Object.keys hides!)',
            },
            {
              code: "const o = { visible: 1 };\nObject.defineProperty(o, 'secret', { value: 42, enumerable: false });\n[Object.keys(o), Object.getOwnPropertyNames(o)]",
              output: "[['visible'], ['visible', 'secret']]",
            },
            {
              code: 'Object.getOwnPropertyNames(null)',
              output: 'TypeError: Cannot convert undefined or null to object',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Inspect methods on a built-in prototype (all non-enumerable)',
          code: "Object.getOwnPropertyNames(Map.prototype).includes('clear')",
          output: 'true',
        },
      ],
      gotchas: [
        'Still excludes Symbol keys (use Object.getOwnPropertySymbols() or Reflect.ownKeys() to see Symbols) and still excludes inherited prototype keys.',
        'For everyday data dictionaries, prefer Object.keys() so you do not accidentally serialize internal non-enumerable metadata.',
      ],
    },
    {
      id: 'get-own-property-symbols',
      name: 'Object.getOwnPropertySymbols()',
      syntax: 'Object.getOwnPropertySymbols(obj)',
      summary:
        'Returns a static SNAPSHOT Array of every own Symbol property key on obj (both enumerable and non-enumerable). Because Object.keys(), for...in, and JSON.stringify() completely ignore Symbols, this is the dedicated way to discover them.',
      returns:
        'A NEW static Array of own Symbol keys (in insertion order). Does NOT mutate obj.',
      tip: 'Unique to JS — Python has no Symbol primitive (all hashable keys in a Python dict show up directly in d.keys()).',
      equivalent: null,
      args: [
        {
          name: 'obj',
          type: 'Object',
          optional: false,
          desc: 'Object to inspect for own Symbol keys. Returns [] on plain objects without Symbols; throws TypeError on null or undefined.',
          examples: [
            {
              code: "const id = Symbol('id');\nconst o = { name: 'Ada', [id]: 101 };\n[Object.keys(o), Object.getOwnPropertySymbols(o).map(String)]",
              output: "[['name'], ['Symbol(id)']]",
              note: 'Finds Symbol keys that Object.keys() hides',
            },
            {
              code: 'Object.getOwnPropertySymbols({ a: 1, b: 2 })',
              output: '[]',
              note: 'Empty array when no Symbol keys exist',
            },
            {
              code: 'Object.getOwnPropertySymbols(undefined)',
              output: 'TypeError: Cannot convert undefined or null to object',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Read hidden metadata stored under Symbol keys',
          code: "const meta = Symbol('meta');\nconst doc = { title: 'Guide', [meta]: { rev: 3 } };\nconst syms = Object.getOwnPropertySymbols(doc);\ndoc[syms[0]]",
          output: '{ rev: 3 }',
        },
      ],
      gotchas: [
        'Includes BOTH enumerable and non-enumerable own Symbols! Filter with Object.prototype.propertyIsEnumerable.call(obj, sym) if you only want enumerable ones (like {...obj} spread copies).',
      ],
    },
    {
      id: 'reflect-own-keys',
      name: 'Reflect.ownKeys()',
      syntax: 'Reflect.ownKeys(target)',
      summary:
        'Returns a static SNAPSHOT Array of EVERY own property key on target — enumerable + non-enumerable string keys AND enumerable + non-enumerable Symbol keys combined! Equivalent to Object.getOwnPropertyNames(target).concat(Object.getOwnPropertySymbols(target)).',
      returns:
        'A NEW static Array of strings and Symbols (integer strings first, then other strings in insertion order, then Symbols in insertion order). Does NOT mutate target.',
      tip: 'Reflect.ownKeys(obj) is the ultimate "give me 100% of own keys" snapshot in JS — nothing own is hidden from it.',
      equivalent: null,
      args: [
        {
          name: 'target',
          type: 'Object',
          optional: false,
          desc: 'Target object to inspect. Stricter than Object.keys(): passing ANY primitive (even a string or number) immediately throws TypeError instead of boxing!',
          examples: [
            {
              code: "const s = Symbol('tag');\nconst o = { b: 1, 2: 'two', [s]: true };\nObject.defineProperty(o, 'hidden', { value: 0 });\nReflect.ownKeys(o).map(String)",
              output: "['2', 'b', 'hidden', 'Symbol(tag)']",
              note: 'Integer keys → string keys (incl. non-enumerable) → Symbols',
            },
            {
              code: 'Reflect.ownKeys([])',
              output: "['length']",
            },
            {
              code: "Reflect.ownKeys('hi')",
              output: 'TypeError: Reflect.ownKeys called on non-object',
              note: 'Throws on primitives (unlike Object.keys("hi"))!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Check if an object is TRULY empty (including hidden & Symbol keys)',
          code: "const sneaky = {};\n sneaky[Symbol('k')] = 1;\n[Object.keys(sneaky).length === 0, Reflect.ownKeys(sneaky).length === 0]",
          output: '[true, false]',
        },
      ],
      gotchas: [
        'Throws TypeError on primitives like Reflect.ownKeys("abc") or Reflect.ownKeys(123), whereas Object.keys(123) quietly returns [].',
        'Still inspects OWN properties only — inherited prototype properties are never included.',
      ],
    },
  ],

  python: [
    {
      id: 'keys',
      name: 'd.keys()',
      syntax: 'd.keys()\nlist(d.keys())',
      summary:
        'Returns a dynamic LIVE view object (dict_keys) of the dictionary’s keys in insertion order. Unlike JS Object.keys() (which copies keys into a static Array), any addition or deletion on d immediately appears in existing d.keys() views — and keys views support O(1) membership tests and set math (& | - ^)!',
      returns:
        'A dynamic dict_keys LIVE view object (NOT a list!). Does NOT mutate d. Wrap in list(d.keys()) or list(d) when you need a static snapshot list.',
      tip: 'd.keys() is a LIVE set-like view (O(1) creation, O(1) "k in view", supports & | - ^); wrap in list(d) if you want a static array like JS Object.keys(obj)!',
      equivalent: { lang: 'js', id: 'object-keys', label: 'Object.keys()' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Takes zero arguments. Returns a lightweight dict_keys view supporting len(), iter(), reversed(), O(1) "in", and set operators (&, |, -, ^) with any iterable/set.',
          examples: [
            {
              code: "d = {'a': 1, 'b': 2}\nv = d.keys()\nd['c'] = 3\nlist(v)",
              output: "['a', 'b', 'c']",
              note: 'LIVE view automatically reflects d["c"] = 3!',
            },
            {
              code: "a = {'x': 1, 'y': 2}\nb = {'y': 9, 'z': 3}\n[a.keys() & b.keys(), a.keys() - b.keys()]",
              output: "[{'y'}, {'x'}]",
              note: 'Built-in set intersection & difference on keys!',
            },
            {
              code: "d = {'first': 1, 'second': 2}\n[len(d.keys()), list(reversed(d.keys()))]",
              output: "[2, ['second', 'first']]",
              note: 'Supports O(1) len() and reversed() (Python 3.8+)',
            },
            {
              code: "{'a': 1, 'b': 2}.keys()[0]",
              output: "TypeError: 'dict_keys' object is not subscriptable",
              note: 'Views cannot be indexed — use list(d)[0] or next(iter(d))!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Take a static snapshot with list(d) before mutating in a loop',
          code: "d = {'a': 1, 'b': 0, 'c': 2}\nfor k in list(d.keys()):  # snapshot prevents RuntimeError!\n    if d[k] == 0:\n        del d[k]\nd",
          output: "{'a': 1, 'c': 2}",
        },
        {
          title: 'Strict insertion order even for integer keys (unlike JS!)',
          code: "list({10: 'ten', 2: 'two', 1: 'one'}.keys())",
          output: '[10, 2, 1]',
        },
      ],
      gotchas: [
        'd.keys() is NOT a list: d.keys()[0] raises TypeError! Write list(d) (or list(d.keys())) for indexing/slicing, or next(iter(d)) for just the first key.',
        'Because d.keys() is a live view, adding or deleting keys in d while iterating over for k in d.keys(): raises RuntimeError: dictionary changed size during iteration. Wrap in list(d.keys()) first for a snapshot!',
        'When simply looping or testing membership, prefer for k in d: and k in d — they do the exact same thing as d.keys() with less visual noise.',
      ],
    },
    {
      id: 'values',
      name: 'd.values()',
      syntax: 'd.values()\nlist(d.values())',
      summary:
        'Returns a dynamic LIVE view object (dict_values) of the dictionary’s values in key insertion order. Changes to d immediately show up in existing views without re-calling d.values(); wrap in list(d.values()) whenever you need an indexable static snapshot.',
      returns:
        'A dynamic dict_values LIVE view object. Does NOT mutate d.',
      tip: 'd.values() is a LIVE view (unlike JS Object.values(obj) which allocates a static Array); wrap in list(d.values()) for indexing or a frozen snapshot.',
      equivalent: { lang: 'js', id: 'object-values', label: 'Object.values()' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Takes zero arguments. Supports len(), iteration, reversed(), O(n) membership testing (val in d.values()), and .mapping (read-only proxy back to d in Python 3.10+).',
          examples: [
            {
              code: "scores = {'math': 90, 'art': 85}\nvals = scores.values()\nscores['math'] = 100\nlist(vals)",
              output: '[100, 85]',
              note: 'LIVE view immediately sees updated values!',
            },
            {
              code: "prices = {'book': 12, 'pen': 3, 'bag': 25}\n[sum(prices.values()), max(prices.values())]",
              output: '[40, 25]',
              note: 'Works directly with sum(), min(), max(), any(), all()',
            },
            {
              code: "list(reversed({'a': 10, 'b': 20, 'c': 30}.values()))",
              output: '[30, 20, 10]',
              note: 'Supports reversed() without copying to a list',
            },
            {
              code: "{'a': 1}.values()[0]",
              output: "TypeError: 'dict_values' object is not subscriptable",
              note: 'Not indexable — wrap in list(d.values()) first!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Live view vs static list(d.values()) snapshot',
          code: "d = {'x': 1}\nlive = d.values()\nsnap = list(d.values())\nd['y'] = 2\n[list(live), snap]",
          output: '[[1, 2], [1]]',
        },
      ],
      gotchas: [
        'Unlike d.keys() and d.items(), d.values() does NOT support set operators (& | - ^) and two dict_values views never compare equal with == (even on identical dicts: {1: 2}.values() == {1: 2}.values() is False!). Compare list(d1.values()) == list(d2.values()) instead.',
        'val in d.values() is an O(n) linear scan, whereas key in d.keys() is an O(1) hash lookup.',
      ],
    },
    {
      id: 'items',
      name: 'd.items()',
      syntax: 'd.items()\nlist(d.items())',
      summary:
        'Returns a dynamic LIVE view object (dict_items) yielding (key, value) 2-tuples in insertion order. Updates to d appear immediately in the view, (k, v) in d.items() runs in O(1) time when k is hashable, and set operators (& | - ^) work whenever all values are hashable!',
      returns:
        'A dynamic dict_items LIVE view of (key, value) tuples. Does NOT mutate d.',
      tip: 'd.items() ≈ JS Object.entries(obj), except Python returns a LIVE set-like view of (k, v) tuples instead of a static Array of [k, v] arrays! Use list(d.items()) for a snapshot.',
      equivalent: { lang: 'js', id: 'object-entries', label: 'Object.entries()' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Takes zero arguments. Supports unpacking in for k, v in d.items():, len(), reversed(), O(1) pair lookup, and set operations (when values are hashable).',
          examples: [
            {
              code: "d = {'host': 'localhost', 'port': 5432}\nview = d.items()\nd['ssl'] = True\nlist(view)",
              output: "[('host', 'localhost'), ('port', 5432), ('ssl', True)]",
              note: 'LIVE view reflects new entries immediately',
            },
            {
              code: "d = {'a': 1, 'b': 2}\n[('a', 1) in d.items(), ('a', 99) in d.items()]",
              output: '[True, False]',
              note: 'O(1) exact (key, value) pair lookup!',
            },
            {
              code: "old = {'a': 1, 'b': 2}\nnew = {'a': 1, 'b': 99, 'c': 3}\nnew.items() - old.items()",
              output: "{('b', 99), ('c', 3)}",
              note: 'Set diff finds added or changed pairs when values are hashable!',
            },
            {
              code: "{'a': [1, 2]}.items() & {('a', 1)}",
              output: "TypeError: unhashable type: 'list'",
              note: 'Set operators (& | - ^) require hashable values',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Invert keys and values with d.items()',
          code: "codes = {'ok': 200, 'not_found': 404}\n{v: k for k, v in codes.items()}",
          output: "{200: 'ok', 404: 'not_found'}",
        },
        {
          title: 'Snapshot with list(d.items()) to safely mutate d while looping',
          code: "prices = {'pen': 2, 'bag': 30}\nfor k, v in list(prices.items()):\n    if v < 5:\n        prices[k + '_sale'] = v\nprices",
          output: "{'pen': 2, 'bag': 30, 'pen_sale': 2}",
        },
      ],
      gotchas: [
        'd.items() is NOT subscriptable (d.items()[0] raises TypeError) — wrap in list(d.items()) when you need indexing, slicing, or a static snapshot so you can add/delete keys during iteration.',
        'Set operators like d1.items() & d2.items() raise TypeError if any value is unhashable (such as a list or nested dict), even though ("a", [1, 2]) in d.items() still works!',
      ],
    },
  ],
};
