// JavaScript Object vs Python dict — creating, copying & specialized constructors

export default {
  js: [
    {
      id: 'object-literal',
      name: '{ k: v }',
      syntax: '{ key: value, ... }\n{ x, y }\n{ [expr]: value }\n{ greet() { ... } }',
      summary:
        'Creates a new plain JavaScript object inline using curly braces. ES6+ adds clean shortcuts for variable-named properties ({ x, y }), dynamic computed keys ({ [expr]: val }), and concise methods ({ fn() {} }).',
      returns: 'A brand-new plain Object inheriting from Object.prototype.',
      tip: '{ a: 1 } ≈ Python {"a": 1} — JS leaves identifier keys unquoted, whereas Python requires quotes around string keys!',
      equivalent: { lang: 'python', id: 'dict-literal', label: "{'k': v}" },
      args: [
        {
          name: 'key: value',
          type: 'identifier | string | number : any',
          optional: true,
          desc: 'Standard key-value pairs. Valid JS identifiers do not need quotes; keys with spaces or hyphens must be quoted. All non-Symbol keys (even numbers!) are coerced to strings.',
          examples: [
            { code: "const user = { name: 'Ada', age: 36 };\nuser", output: "{ name: 'Ada', age: 36 }", note: 'Unquoted identifier keys' },
            { code: "({ 'first-name': 'Ada', 1: 'one' })", output: "{ '1': 'one', 'first-name': 'Ada' }", note: 'Numeric key becomes string "1" and sorts first' },
            { code: '({})', output: '{}', note: 'Empty object literal' },
          ],
        },
        {
          name: 'x (property shorthand)',
          type: 'identifier',
          optional: true,
          desc: 'When a property name matches an existing variable name, write { x, y } instead of { x: x, y: y }.',
          examples: [
            { code: "const host = 'localhost', port = 8080;\n({ host, port })", output: "{ host: 'localhost', port: 8080 }" },
            { code: '({ missingVar })', output: 'ReferenceError: missingVar is not defined', note: 'Variable must exist in scope' },
          ],
        },
        {
          name: '[expr]: value (computed key)',
          type: '[string | symbol] : any',
          optional: true,
          desc: 'Square brackets evaluate any JavaScript expression (or Symbol) to compute the property key dynamically at creation time.',
          examples: [
            { code: "const field = 'score';\n({ [field]: 99, ['level_' + 2]: true })", output: '{ score: 99, level_2: true }' },
            { code: "const sym = Symbol('id');\nconst o = { [sym]: 42 };\no[sym]", output: '42', note: 'Required syntax for Symbol keys' },
          ],
        },
        {
          name: 'method() { ... }',
          type: 'function',
          optional: true,
          desc: 'Concise method syntax attaches a function property without writing : function (). Supports async and generator (*gen()) methods too.',
          examples: [
            { code: 'const counter = { n: 0, inc() { return ++this.n; } };\ncounter.inc()', output: '1' },
            { code: "const math = { add(a, b) { return a + b; } };\nmath.add(3, 4)", output: '7' },
          ],
        },
      ],
      examples: [
        {
          title: 'Returning an object literal from an arrow function',
          code: 'const makePoint = (x, y) => ({ x, y });\nmakePoint(3, 4)',
          output: '{ x: 3, y: 4 }',
        },
        {
          title: 'Duplicate keys — last key wins',
          code: '({ a: 1, b: 2, a: 99 })',
          output: '{ a: 99, b: 2 }',
        },
      ],
      gotchas: [
        'In arrow functions, x => { a: 1 } parses { } as a function body with a label and returns undefined! Always wrap object literals in parentheses: x => ({ a: 1 }).',
        'Forgetting [ ] around a dynamic key variable writes the literal variable name: const k = "id"; { k: 1 } creates { k: 1 }, NOT { id: 1 }!',
        'Plain object keys can ONLY be strings or Symbols — writing { [objKey]: 1 } converts objKey to "[object Object]". Use new Map() for object keys.',
        'Integer-like keys ("0", "1", "2") always iterate in ascending numeric order BEFORE insertion-ordered string keys.',
      ],
    },
    {
      id: 'object-create',
      name: 'Object.create()',
      syntax: 'Object.create(proto)\nObject.create(proto, descriptors)',
      summary:
        'Creates a brand-new object whose internal [[Prototype]] points directly to proto. Passing null creates a pure dictionary object with ZERO inherited properties (no toString, valueOf, or __proto__).',
      returns: 'A NEW object inheriting from proto (or from nothing when proto is null).',
      tip: 'Object.create(null) ≈ Python dict — a true clean lookup table where keys like "toString" or "constructor" do not collide with Object.prototype!',
      equivalent: null,
      args: [
        {
          name: 'proto',
          type: 'object | null',
          optional: false,
          desc: 'The object to use as the prototype of the newly created object, or null for a prototype-free dictionary. Passing undefined or primitives throws TypeError.',
          examples: [
            { code: "const dict = Object.create(null);\n['toString' in dict, Object.getPrototypeOf(dict)]", output: '[false, null]', note: 'Pure dictionary — zero inherited keys!' },
            { code: "const base = { role: 'guest' };\nconst u = Object.create(base);\n[u.role, Object.hasOwn(u, 'role')]", output: "['guest', false]", note: 'Inherited via prototype, not an own property' },
            { code: 'Object.create(undefined)', output: 'TypeError: Object prototype may only be an Object or null: undefined' },
          ],
        },
        {
          name: 'propertiesObject',
          type: 'PropertyDescriptorMap',
          optional: true,
          desc: 'Optional map of property descriptors (value, writable, enumerable, configurable, get, set). Note that descriptor flags default to false when omitted!',
          examples: [
            { code: 'const o = Object.create(null, {\n  id: { value: 1, enumerable: true }\n});\nObject.keys(o)', output: "['id']" },
            { code: 'const o = Object.create({}, { hidden: { value: 42 } });\n[o.hidden, Object.keys(o)]', output: '[42, []]', note: 'enumerable defaults to false in descriptors!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe word frequency map (even for "constructor" or "toString")',
          code: "const counts = Object.create(null);\nfor (const w of ['toString', 'constructor', 'toString']) {\n  counts[w] = (counts[w] ?? 0) + 1;\n}\ncounts.toString",
          output: '2',
        },
      ],
      gotchas: [
        'Objects created with Object.create(null) do NOT have .hasOwnProperty() or .toString()! Use Object.hasOwn(dict, key) instead of dict.hasOwnProperty(key).',
        'In a regular { }, counts["toString"] starts out as a function, not undefined — Object.create(null) (or Map) avoids prototype pollution bugs.',
      ],
    },
    {
      id: 'object-constructor',
      name: 'Object() / new Object()',
      syntax: 'new Object()\nObject()\nObject(value)',
      summary:
        'Creates an empty plain object when called with no arguments, null, or undefined, or wraps a primitive/returns an existing object as-is. In everyday code, prefer the shorter { } literal.',
      returns: 'A NEW empty Object when given null/undefined/no args; a wrapper object for primitives; or the SAME object reference if passed an existing object.',
      tip: 'Object() ≈ Python dict() for creating an empty object, EXCEPT passing an existing object to Object(obj) returns the SAME reference (Python dict(d) makes a copy!).',
      equivalent: { lang: 'python', id: 'dict-constructor', label: 'dict()' },
      args: [
        {
          name: 'value',
          type: 'any',
          optional: true,
          desc: 'If omitted, null, or undefined, returns a fresh {}. If already an object, returns that exact object unchanged! If a primitive, boxes it (e.g. Number, String).',
          examples: [
            { code: '[new Object(), Object(), Object(null)]', output: '[{}, {}, {}]', note: 'Empty, null, or undefined → fresh {}' },
            { code: 'const orig = { a: 1 };\nObject(orig) === orig', output: 'true', note: 'Does NOT copy! Returns same reference!' },
            { code: 'typeof Object(42)', output: "'object'", note: 'Boxes primitive 42 into a Number wrapper object' },
          ],
        },
      ],
      examples: [
        {
          title: 'Check whether a value is non-primitive (an object or function)',
          code: 'const isObject = (v) => Object(v) === v;\n[isObject({}), isObject([]), isObject(null), isObject(42)]',
          output: '[true, true, false, false]',
        },
      ],
      gotchas: [
        'BIG Python trap: in Python, dict(existing_dict) creates a shallow COPY. In JavaScript, Object(existingObj) returns the EXACT SAME object without copying!',
        'Avoid new Object() in normal code — {} is faster to read, shorter, and idiomatic.',
      ],
    },
    {
      id: 'from-entries',
      name: 'Object.fromEntries()',
      syntax: 'Object.fromEntries(iterable)',
      summary:
        'Builds a new plain object from any iterable of [key, value] pairs — such as an Array of pairs or a Map. It is the exact inverse of Object.entries() and the go-to tool for filtering or transforming objects.',
      returns: 'A NEW plain Object built from the [key, value] pairs. Does NOT mutate the input iterable.',
      tip: 'Object.fromEntries(pairs) ≈ Python dict(pairs) (and Object.fromEntries(arr.map(...)) ≈ Python {k: v for ...} dict comprehensions!).',
      equivalent: { lang: 'python', id: 'dict-constructor', label: 'dict(pairs)' },
      args: [
        {
          name: 'iterable',
          type: 'Iterable<[string | symbol, any]>',
          optional: false,
          desc: 'Any iterable (Array, Map, Set of pairs, generator, URLSearchParams) yielding 2-element [key, value] objects. Duplicate keys overwrite earlier ones.',
          examples: [
            { code: "Object.fromEntries([['a', 1], ['b', 2]])", output: '{ a: 1, b: 2 }' },
            { code: "Object.fromEntries(new Map([['x', 10], ['y', 20]]))", output: '{ x: 10, y: 20 }', note: 'Convert a Map into a plain Object' },
            { code: "Object.fromEntries([['k', 1], ['k', 2]])", output: '{ k: 2 }', note: 'Duplicate key → last pair wins' },
            { code: 'Object.fromEntries(123)', output: 'TypeError: number 123 is not iterable (cannot read property Symbol(Symbol.iterator))' },
          ],
        },
      ],
      examples: [
        {
          title: 'Python-style dict comprehension: double every value',
          code: 'const prices = { apple: 2, banana: 1 };\nObject.fromEntries(Object.entries(prices).map(([k, v]) => [k, v * 2]))',
          output: '{ apple: 4, banana: 2 }',
        },
        {
          title: 'Parse query string parameters into an object',
          code: "Object.fromEntries(new URLSearchParams('page=2&sort=asc'))",
          output: "{ page: '2', sort: 'asc' }",
        },
      ],
      gotchas: [
        'Non-string/Symbol keys in pairs are silently stringified: Object.fromEntries([[1, "a"]]) produces { "1": "a" }.',
        'Passing an array of primitives like Object.fromEntries(["ab"]) throws TypeError: Iterator value ab is not an entry object (unlike Python dict(["ab"]) which unpacks 2-char strings!).',
      ],
    },
    {
      id: 'spread-copy',
      name: '{ ...obj } (spread)',
      syntax: '{ ...obj }\n{ ...defaults, ...overrides }',
      summary:
        'Copies all enumerable own properties (including Symbol keys) from one or more source objects into a brand-new plain object. Today this is the cleanest, most idiomatic way to shallow-copy or combine objects in JavaScript.',
      returns: 'A NEW plain Object (shallow copy). Does NOT mutate the source object(s).',
      tip: '{ ...obj } ≈ Python {**d} (or d.copy()) — both create a shallow copy where later keys win.',
      equivalent: { lang: 'python', id: 'dict-unpacking', label: '{**d}' },
      args: [
        {
          name: '...source',
          type: 'object | null | undefined',
          optional: false,
          desc: 'Object whose own enumerable properties are copied into the new object. Surprisingly, null, undefined, booleans, and numbers are silently ignored when spread into {}!',
          examples: [
            { code: 'const a = { x: 1, y: 2 };\nconst b = { ...a };\n[b, b === a]', output: '[{ x: 1, y: 2 }, false]', note: 'Distinct new object' },
            { code: '({ ...{ a: 1, b: 2 }, ...{ b: 99, c: 3 } })', output: '{ a: 1, b: 99, c: 3 }', note: 'Rightmost spread wins on collisions' },
            { code: '({ ...null, ...undefined, ok: true })', output: '{ ok: true }', note: 'null & undefined are safely ignored inside { ... }!' },
            { code: "({ ...'hi' })", output: "{ '0': 'h', '1': 'i' }", note: 'Spreading a string enumerates its character indexes!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Shallow copy warning: nested objects stay shared!',
          code: 'const orig = { tags: [1, 2] };\nconst copy = { ...orig };\ncopy.tags.push(3);\norig.tags',
          output: '[1, 2, 3]',
        },
      ],
      gotchas: [
        '{ ...obj } is a SHALLOW copy — nested objects and arrays are still shared by reference! Use structuredClone(obj) for a deep copy.',
        'Prototype methods, getters (invoked once as plain values), and non-enumerable properties are NOT preserved as descriptors in the copy.',
        'Notice the difference: [...null] in an array throws TypeError, whereas {...null} in an object silently evaluates to {}!',
      ],
    },
    {
      id: 'object-assign-copy',
      name: 'Object.assign({}, ...)',
      syntax: 'Object.assign({}, source)\nObject.assign({}, source1, source2)',
      summary:
        'Copies all enumerable own properties from one or more source objects onto the first argument (target) and returns target. Passing a fresh {} as the first argument creates a shallow copy without mutating the sources.',
      returns: 'The first argument (target) — which is a NEW object ONLY when you pass {} as the first argument! Mutates target in place.',
      tip: 'Object.assign({}, d) ≈ Python d.copy(). Always remember the leading {} if you want a copy instead of mutating your original object!',
      equivalent: { lang: 'python', id: 'copy', label: 'd.copy()' },
      args: [
        {
          name: 'target',
          type: 'object',
          optional: false,
          desc: 'Destination object that receives properties (and gets mutated!). Pass {} to build a brand-new object.',
          examples: [
            { code: 'const src = { a: 1 };\nconst copy = Object.assign({}, src);\n[copy, copy === src]', output: '[{ a: 1 }, false]' },
            { code: 'Object.assign(null, { a: 1 })', output: 'TypeError: Cannot convert undefined or null to object', note: 'target cannot be null/undefined' },
          ],
        },
        {
          name: '...sources',
          type: 'object | null | undefined',
          optional: true,
          desc: 'Zero or more source objects applied left-to-right. Later sources overwrite earlier ones; null and undefined sources are ignored.',
          examples: [
            { code: 'Object.assign({}, { a: 1, b: 2 }, { b: 20, c: 3 })', output: '{ a: 1, b: 20, c: 3 }' },
            { code: 'Object.assign({}, null, undefined, { x: 5 })', output: '{ x: 5 }', note: 'Nullish sources skipped safely' },
          ],
        },
      ],
      examples: [
        {
          title: 'Merge default options with caller options',
          code: "const defaults = { retries: 3, timeout: 1000 };\nconst opts = Object.assign({}, defaults, { timeout: 5000 });\n[defaults.timeout, opts.timeout]",
          output: '[1000, 5000]',
        },
      ],
      gotchas: [
        '#1 bug: writing Object.assign(defaults, userOpts) WITHOUT a leading {} mutates defaults permanently!',
        'Like { ...spread }, Object.assign is SHALLOW — nested objects are shared between the copy and the source.',
        'Subtle difference vs { ...obj }: Object.assign triggers setters on target (including Object.prototype setters), whereas { ...obj } defines own data properties.',
      ],
    },
    {
      id: 'structured-clone',
      name: 'structuredClone()',
      syntax: 'structuredClone(value)\nstructuredClone(value, { transfer })',
      summary:
        'Built-in global function (ES2022+) that creates a true DEEP copy of nested objects, arrays, Maps, Sets, Dates, RegExps, and even circular references — completely replacing the lossy JSON.parse(JSON.stringify(obj)) hack.',
      returns: 'A brand-new, deeply independent clone of value. Does NOT mutate the original.',
      tip: 'structuredClone(obj) ≈ Python copy.deepcopy(d) — native deep cloning with circular reference support and no imports needed in JS!',
      equivalent: { lang: 'python', id: 'deepcopy', label: 'copy.deepcopy(d)' },
      args: [
        {
          name: 'value',
          type: 'structured-cloneable value',
          optional: false,
          desc: 'Any plain object, Array, Map, Set, Date, RegExp, typed array, or circular graph. Functions, DOM nodes, and Symbol values throw DataCloneError.',
          examples: [
            { code: 'const orig = { nested: { scores: [1, 2] } };\nconst deep = structuredClone(orig);\ndeep.nested.scores.push(99);\norig.nested.scores', output: '[1, 2]', note: 'Original nested array is untouched!' },
            { code: 'const d = structuredClone({ when: new Date(0) });\nd.when instanceof Date', output: 'true', note: 'Preserves Date (unlike JSON.stringify!)' },
            { code: 'const a = { name: "loop" };\na.self = a;\nconst c = structuredClone(a);\nc.self === c && c !== a', output: 'true', note: 'Handles circular references!' },
            { code: 'structuredClone({ fn: () => {} })', output: 'DataCloneError: () => {} could not be cloned.', note: 'Functions cannot be cloned' },
          ],
        },
        {
          name: 'options',
          type: '{ transfer?: Transferable[] }',
          optional: true,
          desc: 'Optional object with a transfer array of ArrayBuffers/MessagePorts to move zero-copy instead of duplicating.',
          examples: [
            { code: 'const buf = new ArrayBuffer(8);\nconst clone = structuredClone({ buf }, { transfer: [buf] });\n[buf.byteLength, clone.buf.byteLength]', output: '[0, 8]', note: 'Original buffer detached after transfer' },
            { code: 'structuredClone({ a: 1 }, {})', output: '{ a: 1 }' },
          ],
        },
      ],
      examples: [
        {
          title: 'Why structuredClone beats JSON.parse(JSON.stringify())',
          code: 'const data = { undef: undefined, nan: NaN, set: new Set([1, 2]) };\nconst cloned = structuredClone(data);\n[cloned.undef, Number.isNaN(cloned.nan), cloned.set.has(2)]',
          output: '[undefined, true, true]',
        },
      ],
      gotchas: [
        'Throws DataCloneError if the object contains functions, methods, DOM nodes, or Symbol keys/values.',
        'Class instances lose their custom prototype chain — structuredClone resets custom class instances to plain Objects and discards getters/setters.',
      ],
    },
    {
      id: 'object-group-by',
      name: 'Object.groupBy()',
      syntax: 'Object.groupBy(items, callbackFn)',
      summary:
        'Added in ES2024: iterates any iterable and buckets elements into arrays keyed by the string/Symbol returned from callbackFn(element, index). Returns a null-prototype object so group names like "constructor" are completely safe.',
      returns: 'A NEW null-prototype Object whose values are Arrays of grouped items. Does NOT mutate items.',
      tip: 'Object.groupBy(items, fn) ≈ Python defaultdict(list) loop (or itertools.groupby, WITHOUT requiring sorted input!).',
      equivalent: { lang: 'python', id: 'defaultdict', label: 'defaultdict(list)' },
      args: [
        {
          name: 'items',
          type: 'Iterable<T>',
          optional: false,
          desc: 'Any iterable (Array, Set, generator, etc.) of elements to partition into groups.',
          examples: [
            { code: "Object.groupBy([1, 2, 3, 4], n => (n % 2 === 0 ? 'even' : 'odd'))", output: "[Object: null prototype] { odd: [1, 3], even: [2, 4] }" },
            { code: 'Object.groupBy([], x => x)', output: '[Object: null prototype] {}', note: 'Empty iterable → empty null-prototype object' },
          ],
        },
        {
          name: 'callbackFn',
          type: '(element: T, index: number) => string | symbol',
          optional: false,
          desc: 'Called for each element with (element, index). Its return value is coerced to a property key (string or Symbol) naming that element’s bucket.',
          examples: [
            { code: "const users = [{ role: 'admin', name: 'Ada' }, { role: 'user', name: 'Bob' }];\nObject.groupBy(users, u => u.role).admin.length", output: '1' },
            { code: "Object.groupBy(['a', 'b', 'c'], (_, i) => (i < 2 ? 'head' : 'tail')).head", output: "['a', 'b']", note: 'Second callback parameter is index' },
          ],
        },
      ],
      examples: [
        {
          title: 'Group products by stock status',
          code: "const items = [{ name: 'Pen', qty: 5 }, { name: 'Book', qty: 0 }];\nconst grouped = Object.groupBy(items, p => (p.qty > 0 ? 'inStock' : 'soldOut'));\n[grouped.inStock[0].name, grouped.soldOut[0].name]",
          output: "['Pen', 'Book']",
        },
      ],
      gotchas: [
        'The returned object has a null prototype (Object.getPrototypeOf(res) === null), so res.hasOwnProperty is undefined! Use Object.hasOwn(res, key) or res[key]?.length.',
        'Missing buckets evaluate to undefined (NOT []): always read with grouped.vip ?? [] before calling array methods.',
        'Need non-string keys (like booleans or object references)? Use Map.groupBy(items, fn) instead!',
      ],
    },
  ],

  python: [
    {
      id: 'dict-literal',
      name: "{'k': v}",
      syntax: "{key: value, ...}\n{}",
      summary:
        'Creates a Python dictionary inline using curly braces. Unlike JavaScript objects (whose keys are always strings/Symbols), Python dict keys can be ANY hashable object — strings, ints, floats, booleans, or immutable tuples — and insertion order is guaranteed since Python 3.7.',
      returns: 'A brand-new dict object preserving key insertion order.',
      tip: "{'a': 1} ≈ JS { a: 1 } — remember to quote string keys in Python (unquoted {a: 1} looks up variable a and raises NameError!).",
      equivalent: { lang: 'js', id: 'object-literal', label: '{ k: v }' },
      args: [
        {
          name: 'key: value',
          type: 'Hashable : Any',
          optional: true,
          desc: 'Zero or more key-value pairs. Keys must be hashable (immutable): str, int, tuple of hashables, etc. Mutable keys like list, dict, or set raise TypeError.',
          examples: [
            { code: "user = {'name': 'Ada', 'age': 36}\nuser", output: "{'name': 'Ada', 'age': 36}", note: 'String keys MUST be quoted' },
            { code: "grid = {(0, 0): 'origin', 1: 'int key'}\ngrid[(0, 0)]", output: "'origin'", note: 'Tuples and ints stay true typed keys (not stringified!)' },
            { code: '[type({}), type({1})]', output: "[<class 'dict'>, <class 'set'>]", note: '{} is an empty dict, NOT an empty set!' },
            { code: "{[1, 2]: 'bad'}", output: "TypeError: unhashable type: 'list'", note: 'Lists are mutable → cannot be dict keys' },
          ],
        },
      ],
      examples: [
        {
          title: 'Duplicate keys — last value wins, FIRST position stays!',
          code: "{'a': 1, 'b': 2, 'a': 99}",
          output: "{'a': 99, 'b': 2}",
        },
        {
          title: 'Expression keys work automatically (no [ ] needed like JS!)',
          code: "prefix = 'env'\n{prefix + '_mode': 'prod', 2 + 2: 'four'}",
          output: "{'env_mode': 'prod', 4: 'four'}",
        },
      ],
      gotchas: [
        'Classic JS-to-Python mistake: writing {name: "Ada"} without quotes raises NameError: name "name" is not defined because Python evaluates every key as an expression!',
        'Famous Python quirk: {True: "yes", 1: "one", 1.0: "float"} collapses to {True: "float"}! Because True == 1 == 1.0 with identical hashes, Python keeps the FIRST key (True) and overwrites its value with the LAST ("float").',
        'Unlike JS, integer key 1 and string key "1" are completely distinct in Python: {1: "int", "1": "str"} has length 2!',
      ],
    },
    {
      id: 'dict-constructor',
      name: 'dict()',
      syntax: 'dict()\ndict(a=1, b=2)\ndict(iterable_of_pairs)\ndict(mapping, **kwargs)',
      summary:
        'Built-in constructor that creates an empty dict, builds one from keyword arguments (unquoted identifier keys!), converts any iterable of (key, value) pairs, or shallow-copies an existing mapping.',
      returns: 'A NEW dict instance (even when passed an existing dict — unlike JS Object(obj)!).',
      tip: 'dict(pairs) ≈ JS Object.fromEntries(pairs), while dict(a=1, b=2) gives JS-style unquoted keys for valid Python identifiers!',
      equivalent: { lang: 'js', id: 'from-entries', label: 'Object.fromEntries()' },
      args: [
        {
          name: 'mapping_or_iterable',
          type: 'Mapping | Iterable[tuple[K, V]]',
          optional: true,
          desc: 'An existing mapping to shallow-copy, or any iterable yielding 2-item (key, value) pairs (e.g. list of tuples, zip()).',
          examples: [
            { code: 'dict()', output: '{}', note: 'Empty dict' },
            { code: "dict([('a', 1), ('b', 2)])", output: "{'a': 1, 'b': 2}", note: 'From list of 2-tuples' },
            { code: "dict(zip(['x', 'y'], [10, 20]))", output: "{'x': 10, 'y': 20}", note: 'Pair keys & values with zip()' },
            { code: "dict(['abc'])", output: 'ValueError: dictionary update sequence element #0 has length 3; 2 is required' },
          ],
        },
        {
          name: '**kwargs',
          type: 'keyword arguments',
          optional: true,
          desc: 'Keyword arguments become string keys in the new dict (and override matching keys from mapping_or_iterable). Keys must be valid non-keyword Python identifiers.',
          examples: [
            { code: "dict(name='Ada', age=36)", output: "{'name': 'Ada', 'age': 36}", note: 'Clean unquoted identifier keys' },
            { code: "dict({'a': 1, 'b': 2}, b=99, c=3)", output: "{'a': 1, 'b': 99, 'c': 3}", note: 'Copy + override in one call' },
          ],
        },
      ],
      examples: [
        {
          title: 'Shallow copy check (unlike JS Object(d)!)',
          code: "orig = {'a': 1}\ncopy = dict(orig)\n[copy == orig, copy is orig]",
          output: '[True, False]',
        },
      ],
      gotchas: [
        'Keyword keys cannot be Python reserved words or contain hyphens: dict(class="A") and dict(first-name="Ada") are SyntaxErrors — use {"class": "A"} instead.',
        'Two-character strings ARE 2-element iterables, so dict(["a1", "b2"]) surprisingly returns {"a": "1", "b": "2"}!',
      ],
    },
    {
      id: 'dict-comprehension',
      name: '{k: v for ...}',
      syntax: '{key_expr: val_expr for item in iterable}\n{key_expr: val_expr for item in iterable if cond}',
      summary:
        'Python’s super-expressive syntax for building, transforming, filtering, or inverting dictionaries in a single readable expression — no map()/filter()/fromEntries() ceremony required.',
      returns: 'A NEW dict containing the generated key-value pairs. Does NOT mutate the source iterable.',
      tip: '{k: v * 2 for k, v in d.items()} ≈ JS Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v * 2])).',
      equivalent: { lang: 'js', id: 'from-entries', label: 'Object.fromEntries(arr.map(...))' },
      args: [
        {
          name: 'key_expr: val_expr',
          type: 'Hashable : Any',
          optional: false,
          desc: 'Expressions evaluated for each kept iteration. Watch out: omitting the colon ({x for x in ...}) creates a set comprehension instead of a dict!',
          examples: [
            { code: '{n: n ** 2 for n in range(4)}', output: '{0: 0, 1: 1, 2: 4, 3: 9}' },
            { code: "{w: len(w) for w in ['hi', 'python']}", output: "{'hi': 2, 'python': 6}" },
          ],
        },
        {
          name: 'for ... if cond',
          type: 'comprehension clauses',
          optional: true,
          desc: 'One or more for clauses plus optional if filters to keep only matching items.',
          examples: [
            { code: "scores = {'ada': 95, 'bob': 42, 'cat': 88}\n{k: v for k, v in scores.items() if v >= 80}", output: "{'ada': 95, 'cat': 88}", note: 'Filter a dict cleanly' },
            { code: '{k: v for k in [1, 1] for v in [10, 20]}', output: '{1: 20}', note: 'Duplicate generated keys overwrite earlier values' },
          ],
        },
      ],
      examples: [
        {
          title: 'Invert a dictionary (swap keys and values)',
          code: "codes = {'US': 1, 'UK': 44}\n{code: country for country, code in codes.items()}",
          output: "{1: 'US', 44: 'UK'}",
        },
      ],
      gotchas: [
        'Inverting a dict silently drops entries when values are not unique (the last key with that value wins), and raises TypeError if any value is unhashable (e.g. a list).',
        'Forgetting : value inside { ... for x in items } silently creates a set instead of a dict!',
      ],
    },
    {
      id: 'fromkeys',
      name: 'dict.fromkeys()',
      syntax: 'dict.fromkeys(iterable)\ndict.fromkeys(iterable, value)',
      summary:
        'Class method that builds a new dictionary using every element of iterable as a key, all initialized to the same starting value (None by default). Ideal for deduplicating a list while preserving order!',
      returns: 'A NEW dict with keys from iterable mapped to value.',
      tip: 'dict.fromkeys(keys, 0) ≈ JS Object.fromEntries(keys.map(k => [k, 0])) — and list(dict.fromkeys(lst)) is Python’s canonical order-preserving dedupe!',
      equivalent: { lang: 'js', id: 'from-entries', label: 'Object.fromEntries(keys.map(...))' },
      args: [
        {
          name: 'iterable',
          type: 'Iterable[Hashable]',
          optional: false,
          desc: 'Sequence or iterable of hashable keys. Duplicate keys are collapsed while keeping first-seen order.',
          examples: [
            { code: "dict.fromkeys(['a', 'b', 'c'])", output: "{'a': None, 'b': None, 'c': None}" },
            { code: "list(dict.fromkeys([3, 1, 3, 2, 1]))", output: '[3, 1, 2]', note: 'Order-preserving deduplication!' },
            { code: "dict.fromkeys('aba', 0)", output: "{'a': 0, 'b': 0}", note: 'Strings iterate character by character!' },
          ],
        },
        {
          name: 'value',
          type: 'Any',
          optional: true,
          default: 'None',
          desc: 'Single object reference assigned to EVERY key. Safe for immutables (0, False, None, ""), dangerous for mutable lists/dicts!',
          examples: [
            { code: "dict.fromkeys(['x', 'y'], 0)", output: "{'x': 0, 'y': 0}" },
            { code: "bad = dict.fromkeys(['a', 'b'], [])\nbad['a'].append(1)\nbad", output: "{'a': [1], 'b': [1]}", note: 'TRAP: both keys share the EXACT same list!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe separate mutable lists per key (use comprehension instead!)',
          code: "good = {k: [] for k in ['a', 'b']}\ngood['a'].append(1)\ngood",
          output: "{'a': [1], 'b': []}",
        },
      ],
      gotchas: [
        'CLASSIC PYTHON TRAP: dict.fromkeys(["a", "b"], []) does NOT create two separate lists — every key points to the SAME list in memory! Always use {k: [] for k in keys} for mutable defaults.',
        'Passing a single string like dict.fromkeys("admin") splits it into {"a": None, "d": None, "m": None, "i": None, "n": None}! Wrap single strings in a list: ["admin"].',
      ],
    },
    {
      id: 'dict-unpacking',
      name: '{**d} (unpacking)',
      syntax: '{**d}\n{**defaults, **overrides, "extra": 1}',
      summary:
        'Unpacks key-value pairs from one or more mappings into a brand-new dictionary literal using double-star **. Later keys overwrite earlier ones, making it super clean for combining dicts with inline overrides.',
      returns: 'A NEW dict (shallow copy). Does NOT mutate unpacked source dicts.',
      tip: '{**d1, **d2} ≈ JS { ...d1, ...d2 } (in Python 3.9+, d1 | d2 is an even cleaner twin!).',
      equivalent: { lang: 'js', id: 'spread-copy', label: '{ ...obj }' },
      args: [
        {
          name: '**mapping',
          type: 'Mapping',
          optional: false,
          desc: 'Any mapping object (dict, defaultdict, Counter). Unlike JS { ...null }, unpacking None or non-mappings in Python immediately raises TypeError!',
          examples: [
            { code: "a = {'x': 1, 'y': 2}\nb = {**a}\n[b, b is a]", output: "[{'x': 1, 'y': 2}, False]" },
            { code: "{**{'a': 1, 'b': 2}, **{'b': 99}, 'c': 3}", output: "{'a': 1, 'b': 99, 'c': 3}" },
            { code: '{**None}', output: "TypeError: 'NoneType' object is not a mapping", note: 'Unlike JS {...null}, None raises TypeError!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Non-string keys survive {**d} literal unpacking!',
          code: "d = {1: 'one', (2, 3): 'pair'}\n{**d, 4: 'four'}",
          output: "{1: 'one', (2, 3): 'pair', 4: 'four'}",
        },
      ],
      gotchas: [
        '{**d} is a SHALLOW copy — nested lists or dicts inside d are shared references. Use copy.deepcopy(d) for deep copies.',
        'Notice: {**{1: "a"}} works with integer keys inside a dict literal, whereas calling func(**{1: "a"}) raises TypeError: keywords must be strings!',
      ],
    },
    {
      id: 'copy',
      name: 'd.copy()',
      syntax: 'd.copy()',
      summary:
        'Built-in dict method that returns a shallow copy of the dictionary. Top-level key additions or deletions on the copy will not affect the original, though nested mutable values remain shared.',
      returns: 'A NEW dict containing the same key-value references (shallow copy). Does NOT mutate d.',
      tip: 'd.copy() ≈ JS { ...obj } or Object.assign({}, obj) — Python gives dicts a dedicated .copy() method!',
      equivalent: { lang: 'js', id: 'spread-copy', label: '{ ...obj }' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Takes zero arguments. Passing any argument raises TypeError.',
          examples: [
            { code: "orig = {'a': 1, 'b': 2}\nc = orig.copy()\n[c, c is orig]", output: "[{'a': 1, 'b': 2}, False]" },
            { code: '{}.copy()', output: '{}' },
            { code: "{'a': 1}.copy(True)", output: 'TypeError: dict.copy() takes no arguments (1 given)' },
          ],
        },
      ],
      examples: [
        {
          title: 'Shallow copy shares nested lists',
          code: "orig = {'tags': [1, 2]}\nc = orig.copy()\nc['tags'].append(3)\norig['tags']",
          output: '[1, 2, 3]',
        },
      ],
      gotchas: [
        'Writing c = orig does NOT copy anything — both variables point to the exact same dict! Use orig.copy() or dict(orig).',
        'Because d.copy() is shallow, mutating nested lists/dicts in the copy mutates them in the original too — reach for copy.deepcopy(d) when nesting.',
      ],
    },
    {
      id: 'deepcopy',
      name: 'copy.deepcopy()',
      syntax: 'import copy\ncopy.deepcopy(d)',
      summary:
        'Recursively clones a dictionary and every nested list, dict, set, or custom object inside it, keeping a memo table so even self-referential circular structures clone cleanly without infinite recursion.',
      returns: 'A completely independent DEEP copy of d. Does NOT mutate the original.',
      tip: 'copy.deepcopy(d) ≈ JS structuredClone(obj) — requires import copy in Python, and works even on custom class instances!',
      equivalent: { lang: 'js', id: 'structured-clone', label: 'structuredClone(obj)' },
      args: [
        {
          name: 'x (d)',
          type: 'Any',
          optional: false,
          desc: 'Dictionary (or any compound object) to recursively clone. Uncloneable OS resources like open files or locks raise TypeError.',
          examples: [
            { code: "import copy\norig = {'nested': {'nums': [1, 2]}}\ndeep = copy.deepcopy(orig)\ndeep['nested']['nums'].append(99)\norig['nested']['nums']", output: '[1, 2]', note: 'Original nested list stays untouched' },
            { code: "import copy\na = {}\na['self'] = a\nc = copy.deepcopy(a)\nc['self'] is c and c is not a", output: 'True', note: 'Circular references handled via internal memo dict' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe template state cloning per user',
          code: "import copy\ntemplate = {'prefs': {'theme': 'dark'}, 'history': []}\nu1 = copy.deepcopy(template)\nu1['history'].append('login')\ntemplate['history']",
          output: '[]',
        },
      ],
      gotchas: [
        'deepcopy() is noticeably slower and uses more memory than d.copy() — only use it when your dict actually holds nested mutable objects.',
        'Do not forget import copy first (dicts do NOT have a d.deepcopy() method!).',
      ],
    },
    {
      id: 'defaultdict',
      name: 'collections.defaultdict',
      syntax: 'from collections import defaultdict\ndefaultdict(default_factory, ...)',
      summary:
        'A dict subclass that calls default_factory() with zero arguments to manufacture and insert a default value whenever you read a missing key. Eliminates repetitive if k not in d checks when grouping or counting!',
      returns: 'A NEW defaultdict instance (a true subclass of dict — isinstance(dd, dict) is True).',
      tip: 'defaultdict(list) ≈ JS Object.groupBy() for grouping, or (obj[k] ??= []) on write (JS plain objects have no auto-create on read without Proxy).',
      equivalent: { lang: 'js', id: 'object-group-by', label: 'Object.groupBy()' },
      args: [
        {
          name: 'default_factory',
          type: 'Callable[[], V] | None',
          optional: true,
          default: 'None',
          desc: 'Zero-argument callable like list (→ []), int (→ 0), set (→ set()), or lambda: ... Pass the callable ITSELF without ()! If None, missing keys still raise KeyError.',
          examples: [
            { code: "from collections import defaultdict\ndd = defaultdict(list)\ndd['fruits'].append('apple')\ndict(dd)", output: "{'fruits': ['apple']}", note: 'list() creates a fresh [] per missing key' },
            { code: "from collections import defaultdict\ndd = defaultdict(int)\ndd['hits'] += 1\ndd['hits']", output: '1', note: 'int() returns 0' },
            { code: "from collections import defaultdict\ndefaultdict(0)", output: 'TypeError: first argument must be callable or None', note: 'Pass int or lambda: 0, NOT 0!' },
          ],
        },
        {
          name: '... (init args)',
          type: 'Mapping | Iterable | **kwargs',
          optional: true,
          desc: 'Any additional positional or keyword arguments are forwarded straight to dict() to pre-populate initial items.',
          examples: [
            { code: "from collections import defaultdict\ndd = defaultdict(int, a=10)\n[dd['a'], dd['missing']]", output: '[10, 0]' },
            { code: "from collections import defaultdict\ndd = defaultdict(None)\ndd['missing']", output: "KeyError: 'missing'", note: 'None factory behaves like normal dict' },
          ],
        },
      ],
      examples: [
        {
          title: 'Group words by their first letter',
          code: "from collections import defaultdict\ngroups = defaultdict(list)\nfor w in ['apple', 'ant', 'bat']:\n    groups[w[0]].append(w)\ndict(groups)",
          output: "{'a': ['apple', 'ant'], 'b': ['bat']}",
        },
      ],
      gotchas: [
        'Watch out: simply READING dd["typo"] MUTATES the defaultdict by inserting "typo"! Use dd.get("typo") or "typo" in dd to check without inserting.',
        'Write defaultdict(list), NOT defaultdict(list()) — calling list() passes [] instead of the factory and raises TypeError!',
      ],
    },
    {
      id: 'counter',
      name: 'collections.Counter',
      syntax: 'from collections import Counter\nCounter(iterable_or_mapping)',
      summary:
        'A battery-included dict subclass built specifically for tallying hashable items. Missing keys return 0 WITHOUT inserting themselves, and .most_common(n) gives instant top-N rankings!',
      returns: 'A NEW Counter instance (subclass of dict mapping items → integer counts).',
      tip: 'Counter(items) has no built-in JS twin — in JS you write items.reduce((acc, x) => ((acc[x] = (acc[x] ?? 0) + 1), acc), {}).',
      equivalent: null,
      args: [
        {
          name: 'iterable_or_mapping',
          type: 'Iterable[Hashable] | Mapping[Hashable, int]',
          optional: true,
          desc: 'Any sequence/iterable to count (strings count characters, lists count items), an existing mapping of counts, or keyword args.',
          examples: [
            { code: "from collections import Counter\nCounter(['a', 'b', 'a', 'c', 'a'])", output: "Counter({'a': 3, 'b': 1, 'c': 1})" },
            { code: "from collections import Counter\nCounter('banana').most_common(2)", output: "[('a', 3), ('n', 2)]", note: 'Top 2 most frequent items' },
            { code: "from collections import Counter\nc = Counter(['x'])\n[c['missing'], 'missing' in c]", output: '[0, False]', note: 'Returns 0 WITHOUT inserting missing key!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Check if two words are anagrams in one expression',
          code: "from collections import Counter\nCounter('listen') == Counter('silent')",
          output: 'True',
        },
        {
          title: 'Counter multiset math (+ and - drop zero/negative counts)',
          code: "from collections import Counter\ndict(Counter(a=3, b=1) - Counter(a=1, b=5))",
          output: "{'a': 2}",
        },
      ],
      gotchas: [
        'Unlike defaultdict(int), reading c["missing"] returns 0 WITHOUT adding "missing" to the Counter!',
        'c.total() (Python 3.10+) returns the sum of all counts, whereas len(c) returns the number of UNIQUE keys.',
      ],
    },
  ],
};
