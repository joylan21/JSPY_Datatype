// JavaScript Object vs Python dict — adding, updating, merging & default-inserting keys

export default {
  js: [
    {
      id: 'property-assignment',
      name: 'obj.k = v / obj[k] = v',
      syntax: 'obj.key = value\nobj[expr] = value',
      summary:
        'Adds a brand-new property if the key does not exist yet, or overwrites the existing value in place if it does. Use dot syntax for known identifier names and square brackets for dynamic variables, Symbols, or special characters.',
      returns: 'The assigned right-hand value (assignment is an expression in JS!). MUTATES obj in place.',
      tip: 'obj.k = v / obj[k] = v ≈ Python d["k"] = v — remember Python ONLY allows bracket assignment d["k"] = v on dicts (never d.k = v!), and Python assignments are statements, not expressions.',
      equivalent: { lang: 'python', id: 'item-assignment', label: 'd[k] = v' },
      args: [
        {
          name: 'key / [expr]',
          type: 'identifier | [string | symbol]',
          optional: false,
          desc: 'Target property name. Dot notation uses the literal identifier; bracket notation evaluates expr and converts non-Symbols to strings.',
          examples: [
            { code: "const u = { name: 'Ada' };\nu.role = 'admin';\nu.name = 'Grace';\nu", output: "{ name: 'Grace', role: 'admin' }", note: 'Updates existing & adds new key' },
            { code: "const field = 'score';\nconst o = {};\no[field] = 100;\no", output: '{ score: 100 }', note: 'Dynamic key requires brackets' },
          ],
        },
        {
          name: 'value',
          type: 'any',
          optional: false,
          desc: 'Value to store on the property. Assigning to a frozen/read-only object throws TypeError in strict mode (including all ES modules).',
          examples: [
            { code: 'const o = {};\nconst res = (o.x = 42);\n[res, o]', output: '[42, { x: 42 }]', note: 'Assignment expression evaluates to 42' },
            { code: "'use strict';\nconst frozen = Object.freeze({ a: 1 });\nfrozen.a = 2;", output: "TypeError: Cannot assign to read only property 'a' of object '#<Object>'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Increment a counter safely with ??',
          code: "const hits = { home: 2 };\nhits.home = (hits.home ?? 0) + 1;\nhits.about = (hits.about ?? 0) + 1;\nhits",
          output: '{ home: 3, about: 1 }',
        },
      ],
      gotchas: [
        'Setting obj.k = undefined does NOT delete the key! Both "k" in obj and Object.keys(obj) still report "k" — use delete obj.k (or destructuring omit) to truly remove a key.',
        'Security trap: assigning user-controlled keys like obj["__proto__"] = ... on a normal object can mutate its prototype! Guard untrusted keys or use Object.create(null) / Map.',
        'const obj = {} prevents reassigning the variable obj, NOT mutating its properties — obj.a = 1 still works unless you call Object.freeze(obj).',
      ],
    },
    {
      id: 'spread-update',
      name: '{ ...obj, k: v }',
      syntax: '{ ...obj, key: newValue }\n{ ...obj1, ...obj2 }\n{ defaultKey: 0, ...obj }',
      summary:
        'Creates a brand-new object with added or updated properties WITHOUT mutating the original — the cornerstone pattern for immutable state updates in React, Redux, and modern functional JavaScript.',
      returns: 'A NEW plain Object (shallow copy with overrides). Does NOT mutate obj.',
      tip: '{ ...d1, ...d2 } ≈ Python d1 | d2 (or {**d1, **d2}) — ORDER MATTERS: properties written AFTER ...obj override it; properties BEFORE ...obj act as defaults!',
      equivalent: { lang: 'python', id: 'merge-operator', label: 'd1 | d2' },
      args: [
        {
          name: '...obj & overrides',
          type: 'spread + key-value pairs',
          optional: false,
          desc: 'Evaluated strictly left-to-right: whichever key appears LAST inside { ... } wins.',
          examples: [
            { code: "const u = { name: 'Ada', role: 'user' };\nconst admin = { ...u, role: 'admin', active: true };\n[u.role, admin]", output: "['user', { name: 'Ada', role: 'admin', active: true }]" },
            { code: 'const userOpts = { retries: 5 };\n({ retries: 3, timeout: 1000, ...userOpts })', output: '{ retries: 5, timeout: 1000 }', note: 'Defaults BEFORE ...userOpts let userOpts win!' },
            { code: "const k = 'theme';\n({ ...{ lang: 'en' }, [k]: 'dark' })", output: "{ lang: 'en', theme: 'dark' }", note: 'Works with [computed] keys too' },
          ],
        },
      ],
      examples: [
        {
          title: 'Immutable nested update (React state pattern)',
          code: "const state = { user: { name: 'Ada', prefs: { dark: false } } };\nconst next = {\n  ...state,\n  user: { ...state.user, prefs: { ...state.user.prefs, dark: true } },\n};\n[state.user.prefs.dark, next.user.prefs.dark]",
          output: '[false, true]',
        },
      ],
      gotchas: [
        'Order bug: writing { role: "admin", ...user } lets user.role OVERWRITE "admin"! Put overrides AFTER ...user and fallback defaults BEFORE ...user.',
        'Explicit undefined STILL overwrites earlier keys: { a: 1, ...{ a: undefined } } produces { a: undefined }, NOT { a: 1 }!',
        'Performance trap: doing acc = { ...acc, [k]: v } inside a big loop is O(n²) because it copies the entire object every iteration — mutate a fresh local object in the loop instead.',
      ],
    },
    {
      id: 'object-assign',
      name: 'Object.assign()',
      syntax: 'Object.assign(target, source)\nObject.assign(target, source1, source2)',
      summary:
        'Copies all enumerable own properties (string and Symbol keys) from one or more source objects directly onto target IN PLACE, overwriting matching keys left-to-right, and returns target.',
      returns: 'The mutated target object itself (same reference as the 1st argument!). MUTATES target in place.',
      tip: 'Object.assign(target, src) ≈ Python d.update(src) (or d |= src) — except Object.assign returns target, whereas Python d.update() returns None!',
      equivalent: { lang: 'python', id: 'update', label: 'd.update(other)' },
      args: [
        {
          name: 'target',
          type: 'object',
          optional: false,
          desc: 'Object to mutate in place and return. Cannot be null or undefined.',
          examples: [
            { code: 'const target = { a: 1, b: 2 };\nconst ret = Object.assign(target, { b: 99, c: 3 });\n[target, ret === target]', output: '[{ a: 1, b: 99, c: 3 }, true]', note: 'Mutates & returns target!' },
            { code: 'Object.assign(undefined, { a: 1 })', output: 'TypeError: Cannot convert undefined or null to object' },
          ],
        },
        {
          name: '...sources',
          type: 'object | null | undefined',
          optional: true,
          desc: 'One or more source objects whose own enumerable keys are assigned onto target in order. Null and undefined sources are safely skipped.',
          examples: [
            { code: 'const cfg = { a: 1 };\nObject.assign(cfg, { b: 2 }, { a: 10, c: 3 });\ncfg', output: '{ a: 10, b: 2, c: 3 }', note: 'Rightmost source wins' },
            { code: 'const cfg = { a: 1 };\nObject.assign(cfg, null, undefined);\ncfg', output: '{ a: 1 }', note: 'Nullish sources ignored' },
          ],
        },
      ],
      examples: [
        {
          title: 'Assign multiple properties onto a class instance in constructor',
          code: 'class Point {\n  constructor(x, y) { Object.assign(this, { x, y }); }\n}\nnew Point(3, 4)',
          output: 'Point { x: 3, y: 4 }',
        },
      ],
      gotchas: [
        'Object.assign uses [[Set]] assignment (triggering setters on target), whereas { ...spread } uses [[DefineOwnProperty]] (ignoring setters on Object.prototype).',
        'Shallow merge only: nested objects in sources overwrite nested objects on target completely rather than deep-merging them!',
      ],
    },
    {
      id: 'nullish-assignment',
      name: 'obj[k] ??= defaultVal',
      syntax: 'obj.key ??= defaultValue\nobj[key] ??= defaultValue',
      summary:
        'Logical nullish assignment (ES2021): checks whether obj[k] is null or undefined; ONLY if so, evaluates defaultVal, assigns it to obj[k], and returns the resulting value! It is JavaScript’s direct, concise answer to Python’s dict.setdefault().',
      returns: 'The existing value of obj[k] (if non-nullish), or the newly assigned defaultVal. MUTATES obj ONLY when obj[k] was null or undefined.',
      tip: '(obj[k] ??= []).push(x) ≈ Python d.setdefault(k, []).append(x) — EVEN BETTER than setdefault because JS lazily skips creating [] when obj[k] already exists!',
      equivalent: { lang: 'python', id: 'setdefault', label: 'd.setdefault(k, default)' },
      args: [
        {
          name: 'obj[k] (target)',
          type: 'property reference',
          optional: false,
          desc: 'Property read once. If its current value is NOT null and NOT undefined (even if 0, "", or false!), nothing is assigned and any setter is NOT called.',
          examples: [
            { code: 'const cfg = { retries: 0, host: null };\ncfg.retries ??= 3;\ncfg.host ??= "localhost";\ncfg.port ??= 8080;\ncfg', output: "{ retries: 0, host: 'localhost', port: 8080 }", note: '0 is preserved; null and missing get defaults!' },
            { code: 'const o = { flag: false };\no.flag ||= true;\no.flag', output: 'true', note: 'TRAP with ||=: overwrites false! Prefer ??=.' },
          ],
        },
        {
          name: 'defaultVal',
          type: 'any (lazily evaluated)',
          optional: false,
          desc: 'Short-circuiting expression: ONLY evaluated when obj[k] is null or undefined!',
          examples: [
            { code: "const groups = {};\n(groups.even ??= []).push(2);\n(groups.even ??= []).push(4);\ngroups", output: '{ even: [2, 4] }', note: 'One-liner bucket append!' },
            { code: 'let runs = 0;\nconst cache = { hit: 42 };\ncache.hit ??= (++runs, 99);\n[cache.hit, runs]', output: '[42, 0]', note: 'Right side never evaluated on cache hit!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Memoize / lazy-cache results per key on an object',
          code: 'const cache = Object.create(null);\nconst square = (n) => (cache[n] ??= n * n);\n[square(5), square(5), cache]',
          output: "[25, 25, [Object: null prototype] { '5': 25 }]",
        },
      ],
      gotchas: [
        'Subtle difference vs Python d.setdefault(k, def): if obj = { k: null }, obj.k ??= "x" overwrites null with "x"! In Python, {"k": None}.setdefault("k", "x") keeps None because key "k" already exists.',
        'Do NOT confuse ??= (null/undefined only) with ||= (which overwrites 0, "", and false!).',
      ],
    },
    {
      id: 'define-property',
      name: 'Object.defineProperty()',
      syntax: 'Object.defineProperty(obj, prop, descriptor)',
      summary:
        'Low-level meta-programming method that adds or reconfigures a property with fine-grained control over whether it is writable, visible in loops (enumerable), deletable/reconfigurable (configurable), or backed by getter/setter functions.',
      returns: 'The modified obj passed as the first argument. MUTATES obj in place.',
      tip: 'Python dicts have no per-key read-only/hidden flags (in Python, descriptors like @property live on classes, not dict entries!).',
      equivalent: null,
      args: [
        {
          name: 'obj',
          type: 'object',
          optional: false,
          desc: 'Target object on which to define or modify the property.',
          examples: [
            { code: "const o = {};\nObject.defineProperty(o, 'id', { value: 1, enumerable: true });\no", output: '{ id: 1 }' },
            { code: "Object.defineProperty(null, 'id', { value: 1 })", output: 'TypeError: Object.defineProperty called on non-object' },
          ],
        },
        {
          name: 'prop',
          type: 'string | symbol',
          optional: false,
          desc: 'Name or Symbol of the property to define or update.',
          examples: [
            { code: "const sym = Symbol('tag');\nconst o = Object.defineProperty({}, sym, { value: 'v1' });\no[sym]", output: "'v1'" },
            { code: "const o = Object.defineProperty({}, 'pi', { value: 3.14, enumerable: true });\no.pi", output: '3.14' },
          ],
        },
        {
          name: 'descriptor',
          type: '{ value?, writable?, enumerable?, configurable?, get?, set? }',
          optional: false,
          desc: 'Either a data descriptor (value / writable) OR an accessor descriptor (get / set) — NEVER both at once! Crucial trap: omitted boolean flags default to false on new properties!',
          examples: [
            { code: "const o = { visible: 1 };\nObject.defineProperty(o, 'secret', { value: 'xyz' });\n[o.secret, Object.keys(o)]", output: "['xyz', ['visible']]", note: 'enumerable defaults to false → hidden from Object.keys!' },
            { code: "'use strict';\nconst o = Object.defineProperty({}, 'id', { value: 1 });\no.id = 2;", output: "TypeError: Cannot assign to read only property 'id' of object '#<Object>'", note: 'writable defaults to false!' },
            { code: "Object.defineProperty({}, 'x', { value: 1, get() { return 1; } })", output: 'TypeError: Invalid property descriptor. Cannot both specify accessors and a value or writable attribute, #<Object>' },
          ],
        },
      ],
      examples: [
        {
          title: 'Define a live computed getter property on an object',
          code: 'const rect = { w: 4, h: 5 };\nObject.defineProperty(rect, "area", {\n  get() { return this.w * this.h; },\n  enumerable: true,\n});\n[rect.area, (rect.w = 10, rect.area)]',
          output: '[20, 50]',
        },
      ],
      gotchas: [
        'HUGE descriptor default trap: normal obj.x = 1 sets writable: true, enumerable: true, configurable: true. Object.defineProperty(obj, "x", { value: 1 }) defaults ALL THREE to false (read-only, hidden from Object.keys/JSON.stringify, and non-deletable)!',
        'Once configurable is false, you can never delete the property or flip enumerable/configurable back to true.',
      ],
    },
  ],

  python: [
    {
      id: 'item-assignment',
      name: 'd[k] = v',
      syntax: 'd[key] = value\nd[outer][inner] = value',
      summary:
        'Inserts a new key-value pair into the dictionary (at the end of insertion order) if key is absent, or replaces its value in place (keeping its existing position!) if key is already present.',
      returns: 'None — assignment in Python is a statement, NOT an expression! MUTATES d in place.',
      tip: 'd["k"] = v ≈ JS obj.k = v / obj["k"] = v — NEVER write d.k = v on a Python dict (that raises AttributeError: "dict" object has no attribute "k"!).',
      equivalent: { lang: 'js', id: 'property-assignment', label: 'obj[k] = v' },
      args: [
        {
          name: 'key',
          type: 'Hashable',
          optional: false,
          desc: 'Any hashable object (str, int, tuple, etc.). Assigning an unhashable key like a list raises TypeError.',
          examples: [
            { code: "u = {'name': 'Ada'}\nu['role'] = 'admin'\nu['name'] = 'Grace'\nu", output: "{'name': 'Grace', 'role': 'admin'}" },
            { code: "d = {}\nd[(2, 3)] = 'point'\nd", output: "{(2, 3): 'point'}", note: 'Tuple coordinates work great as dict keys!' },
            { code: "d = {}\nd[[1, 2]] = 'bad'", output: "TypeError: unhashable type: 'list'" },
          ],
        },
        {
          name: 'value',
          type: 'Any',
          optional: false,
          desc: 'Any Python object (mutable or immutable) to store under key.',
          examples: [
            { code: "d = {'a': 1, 'b': 2}\nd['a'] = 99\nlist(d.keys())", output: "['a', 'b']", note: 'Overwriting keeps original insertion order!' },
            { code: "d = {}\nd.name = 'Ada'", output: "AttributeError: 'dict' object has no attribute 'name'", note: 'Dot assignment fails on dicts!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Adding or removing keys while iterating raises RuntimeError!',
          code: "d = {'a': 1, 'b': 2}\nfor k in list(d):  # wrap in list(d) to snapshot keys safely!\n    d[k + '_2'] = d[k] * 2\nd",
          output: "{'a': 1, 'b': 2, 'a_2': 2, 'b_2': 4}",
        },
      ],
      gotchas: [
        'Mutating keys during iteration (for k in d: d["new"] = 1) raises RuntimeError: dictionary changed size during iteration! Iterate over list(d) if you need to add/remove keys.',
        'Watch out for key equality collisions: d = {1: "int"}; d[True] = "bool" results in {1: "bool"} (keeps key 1, overwrites value)!',
      ],
    },
    {
      id: 'update',
      name: 'd.update()',
      syntax: 'd.update(other_mapping)\nd.update(iterable_of_pairs)\nd.update(**kwargs)',
      summary:
        'Merges key-value pairs from another mapping, any iterable of (key, value) pairs, and/or keyword arguments directly into d IN PLACE — overwriting existing keys.',
      returns: 'None! MUTATES d in place (classic Python convention: mutating methods return None so you never confuse them with copying!).',
      tip: 'd.update(other) ≈ JS Object.assign(d, other) — HUGE return-value trap: Object.assign returns the mutated object, whereas d.update() returns None!',
      equivalent: { lang: 'js', id: 'object-assign', label: 'Object.assign(target, ...sources)' },
      args: [
        {
          name: 'other',
          type: 'Mapping | Iterable[tuple[K, V]]',
          optional: true,
          desc: 'Another dict/mapping, OR any iterable of 2-element (key, value) pairs such as a list of tuples or zip().',
          examples: [
            { code: "d = {'a': 1, 'b': 2}\nres = d.update({'b': 99, 'c': 3})\n[res, d]", output: "[None, {'a': 1, 'b': 99, 'c': 3}]", note: 'Returns None and mutates d!' },
            { code: "d = {'x': 1}\nd.update([('y', 2), ('z', 3)])\nd", output: "{'x': 1, 'y': 2, 'z': 3}", note: 'Accepts iterable of (key, val) pairs too!' },
            { code: '{}.update(None)', output: "TypeError: 'NoneType' object is not iterable", note: 'Unlike JS Object.assign(d, null), None raises TypeError!' },
          ],
        },
        {
          name: '**kwargs',
          type: 'keyword arguments',
          optional: true,
          desc: 'Extra string-keyed overrides applied after other.',
          examples: [
            { code: "d = {'host': 'localhost', 'port': 80}\nd.update(port=8080, tls=True)\nd", output: "{'host': 'localhost', 'port': 8080, 'tls': True}" },
            { code: "d = {'a': 1}\nd.update({'a': 2}, a=3)\nd", output: "{'a': 3}", note: 'kwargs override keys from other' },
          ],
        },
      ],
      examples: [
        {
          title: 'Batch-apply overrides from zip() pairs',
          code: "cfg = {'a': 0, 'b': 0}\ncfg.update(zip(['b', 'c'], [20, 30]))\ncfg",
          output: "{'a': 0, 'b': 20, 'c': 30}",
        },
      ],
      gotchas: [
        '#1 Python bug for JS devs: writing merged = d1.update(d2) sets merged to None! Either mutate d1.update(d2) on its own line, or write merged = d1 | d2 for a new dict.',
        'Shallow merge only: nested dicts inside other replace nested dicts in d instead of merging recursively.',
      ],
    },
    {
      id: 'ior-merge',
      name: 'd |= other',
      syntax: 'd |= other_mapping\nd |= iterable_of_pairs',
      summary:
        'Added in Python 3.9 (PEP 584): the in-place union/merge operator updates d with keys and values from other (matching keys win on the right), behaving just like d.update(other) in sleek operator form.',
      returns: 'Mutates d IN PLACE (augmented assignment rebinds d to the mutated dict).',
      tip: 'd |= other ≈ d.update(other) ≈ JS Object.assign(d, other) — like .update(), |= EVEN accepts iterables of (key, value) pairs!',
      equivalent: { lang: 'js', id: 'object-assign', label: 'Object.assign(target, source)' },
      args: [
        {
          name: 'other',
          type: 'Mapping | Iterable[tuple[K, V]]',
          optional: false,
          desc: 'Another dictionary/mapping OR any iterable of (key, value) 2-tuples (unlike non-mutating d1 | d2, which requires a true dict/mapping!).',
          examples: [
            { code: "d = {'a': 1, 'b': 2}\nd |= {'b': 20, 'c': 3}\nd", output: "{'a': 1, 'b': 20, 'c': 3}" },
            { code: "d = {'a': 1}\nd |= [('b', 2), ('c', 3)]\nd", output: "{'a': 1, 'b': 2, 'c': 3}", note: '|= accepts key-value pair iterables (just like .update())!' },
            { code: "d = {'a': 1}\nalias = d\nd |= {'b': 2}\nalias", output: "{'a': 1, 'b': 2}", note: 'Mutates existing dict in place — aliases see the change!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Layer config overrides in place cleanly',
          code: "config = {'debug': False, 'port': 3000}\nconfig |= {'port': 8080}\nconfig",
          output: "{'debug': False, 'port': 8080}",
        },
      ],
      gotchas: [
        'Watch the asymmetry between |= and |: d |= [("b", 2)] works with a list of pairs, whereas d | [("b", 2)] raises TypeError!',
        'Remember d |= other MUTATES d in place — any other variable referencing d sees the mutation! Use d = d | other if you must keep old references untouched.',
      ],
    },
    {
      id: 'merge-operator',
      name: 'd1 | d2',
      syntax: 'd1 | d2\ndefaults | user_opts | overrides',
      summary:
        'Added in Python 3.9 (PEP 584): merges two dictionaries into a BRAND-NEW dictionary without mutating either input! When keys collide, the right-hand dictionary’s value wins.',
      returns: 'A NEW dict containing all entries from d1 and d2 (shallow merge). Does NOT mutate d1 or d2.',
      tip: 'd1 | d2 ≈ JS { ...d1, ...d2 } — Python’s cleanest modern way to merge dicts immutably (even cleaner than {**d1, **d2}!).',
      equivalent: { lang: 'js', id: 'spread-update', label: '{ ...d1, ...d2 }' },
      args: [
        {
          name: 'd1, d2',
          type: 'dict | Mapping',
          optional: false,
          desc: 'Both operands must be dicts (or compatible dict subclasses). Unlike d |= pairs, non-mutating | rejects lists of tuples with TypeError.',
          examples: [
            { code: "d1 = {'a': 1, 'b': 2}\nd2 = {'b': 99, 'c': 3}\n[d1 | d2, d1]", output: "[{'a': 1, 'b': 99, 'c': 3}, {'a': 1, 'b': 2}]", note: 'd1 is completely untouched!' },
            { code: "{'host': 'localhost', 'port': 80} | {'port': 443} | {'tls': True}", output: "{'host': 'localhost', 'port': 443, 'tls': True}", note: 'Chain multiple | left-to-right' },
            { code: "{'a': 1} | [('b', 2)]", output: "TypeError: unsupported operand type(s) for |: 'dict' and 'list'", note: '| requires dicts on both sides (unlike |=)!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Immutable single-key update (like JS { ...d, k: v })',
          code: "user = {'name': 'Ada', 'role': 'viewer'}\nadmin = user | {'role': 'admin'}\n[user['role'], admin['role']]",
          output: "['viewer', 'admin']",
        },
      ],
      gotchas: [
        'd1 | d2 is NOT commutative! {"a": 1} | {"a": 2} is {"a": 2}, whereas {"a": 2} | {"a": 1} is {"a": 1} (right side always wins on value, while keeping left side’s key position!).',
        'Like JS { ...d1, ...d2 }, | performs a SHALLOW merge — nested dicts are overwritten wholesale rather than merged recursively.',
      ],
    },
    {
      id: 'setdefault',
      name: 'd.setdefault()',
      syntax: 'd.setdefault(key)\nd.setdefault(key, default)',
      summary:
        'Two-in-one lookup-or-insert method: if key is already in d, returns d[key] untouched; if key is missing, inserts d[key] = default (None by default) AND returns that default value — ideal for one-line grouping into lists or nested dicts!',
      returns: 'The existing value d[key] if present, else the newly inserted default. MUTATES d ONLY when key was absent.',
      tip: 'd.setdefault(k, []).append(x) ≈ JS (obj[k] ??= []).push(x) — watch out: Python evaluates [] eagerly on EVERY call, whereas JS ??= only evaluates [] on a miss!',
      equivalent: { lang: 'js', id: 'nullish-assignment', label: 'obj[k] ??= default' },
      args: [
        {
          name: 'key',
          type: 'Hashable',
          optional: false,
          desc: 'Key to look up (and insert if missing).',
          examples: [
            { code: "d = {'a': 10}\n[d.setdefault('a', 99), d.setdefault('b', 99), d]", output: "[10, 99, {'a': 10, 'b': 99}]" },
            { code: "d = {}\n[d.setdefault('missing'), d]", output: "[None, {'missing': None}]", note: 'Omitting default inserts None into d!' },
          ],
        },
        {
          name: 'default',
          type: 'Any',
          optional: true,
          default: 'None',
          desc: 'Value inserted and returned when key is not in d. Evaluated EAGERLY before setdefault() is called!',
          examples: [
            { code: "groups = {}\ngroups.setdefault('odd', []).append(1)\ngroups.setdefault('odd', []).append(3)\ngroups", output: "{'odd': [1, 3]}", note: 'Classic one-line list bucket append' },
            { code: "d = {'k': None}\nd.setdefault('k', 'fallback')\nd", output: "{'k': None}", note: 'Key "k" ALREADY exists, so None is kept (unlike JS ??=)!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Build a 2-level nested dictionary on the fly',
          code: "tree = {}\ntree.setdefault('us', {})['ny'] = 8_300_000\ntree",
          output: "{'us': {'ny': 8300000}}",
        },
      ],
      gotchas: [
        'Do NOT confuse d.get(k, x) (NEVER mutates d) with d.setdefault(k, x) (INSERTS k: x into d when missing)!',
        'Performance note: d.setdefault(k, []) allocates and discards an unused [] on every hit, and d.setdefault(k, expensive()) runs expensive() EVERY time! Prefer collections.defaultdict(list) or if k not in d: in hot loops.',
      ],
    },
    {
      id: 'defaultdict-auto',
      name: 'defaultdict[k] auto-insert',
      syntax: 'from collections import defaultdict\ndd = defaultdict(list)\ndd[key].append(val)',
      summary:
        'When a collections.defaultdict is indexed with d[key] for a missing key, its __missing__(key) hook automatically calls default_factory(), stores the result at d[key], and returns it — making grouping, counting, and graph adjacency lists effortless!',
      returns: 'The existing value, or the freshly manufactured and inserted default_factory() value. MUTATES dd whenever a missing key is read via dd[k]!',
      tip: 'dd[k].append(x) ≈ JS (obj[k] ??= []).push(x) — cleaner at every call site in Python, though remember even plain reads dd[k] mutate dd!',
      equivalent: { lang: 'js', id: 'nullish-assignment', label: '(obj[k] ??= []).push(x)' },
      args: [
        {
          name: 'key (via dd[key])',
          type: 'Hashable',
          optional: false,
          desc: 'Square-bracket lookup triggers __missing__(key) on misses. By contrast, dd.get(key) and key in dd do NOT trigger auto-insertion!',
          examples: [
            { code: "from collections import defaultdict\ngraph = defaultdict(set)\ngraph['A'].add('B')\ngraph['A'].add('C')\nsorted(graph['A'])", output: "['B', 'C']", note: 'Auto-creates a fresh set() on first access' },
            { code: "from collections import defaultdict\ndd = defaultdict(int)\nfor ch in 'mississippi':\n    dd[ch] += 1\ndd['s']", output: '4', note: 'dd[ch] += 1 auto-initializes missing keys to 0!' },
            { code: "from collections import defaultdict\ndd = defaultdict(list)\n_ = dd['accidental_read']\ndict(dd)", output: "{'accidental_read': []}", note: 'TRAP: just reading dd[k] inserts the key!' },
            { code: "from collections import defaultdict\ndd = defaultdict(list)\n[dd.get('safe_peek'), dict(dd)]", output: '[None, {}]', note: '.get() checks WITHOUT auto-inserting!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Nested auto-vivifying tree (infinite-depth dict)',
          code: "from collections import defaultdict\ntree = lambda: defaultdict(tree)\nroot = tree()\nroot['db']['primary']['port'] = 5432\nroot['db']['primary']['port']",
          output: '5432',
        },
      ],
      gotchas: [
        'Subtle bug in APIs/templates: checking if dd["admin"]: inserts "admin": [] (or 0) into dd as a side effect! Always write if "admin" in dd: or dd.get("admin") when reading without wanting to insert.',
        'Wait: set output order in Python is hash-randomized per process — convert sets with sorted() if deterministic display order matters.',
      ],
    },
  ],
};
