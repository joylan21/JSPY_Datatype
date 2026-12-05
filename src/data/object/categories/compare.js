// JavaScript Object vs Python dict — type checks, reference identity, shallow & deep equality

export default {
  js: [
    {
      id: 'is-plain-object',
      name: 'Plain-object check',
      syntax: "typeof x === 'object' && x !== null && !Array.isArray(x)\nx !== null && typeof x === 'object' && (Object.getPrototypeOf(x) === Object.prototype || Object.getPrototypeOf(x) === null)\nx?.constructor === Object",
      summary:
        'JavaScript has NO built-in Object.isPlainObject(x), and typeof alone is a famous trap because typeof null === "object" (a 1995 engine type-tag bug) and typeof [] === "object" (arrays, Dates, Maps, and RegExps are all objects!). Combine typeof, null, and Array/prototype checks depending on how strict you need to be.',
      returns: 'A boolean (true or false). Does NOT mutate x.',
      tip: 'x !== null && typeof x === "object" && !Array.isArray(x) ≈ Python isinstance(x, dict); checking prototype/constructor ≈ Python type(x) is dict.',
      equivalent: { lang: 'python', id: 'isinstance-dict', label: 'isinstance(x, dict)' },
      args: [
        {
          name: 'x (broad non-array object check)',
          type: 'any',
          optional: false,
          desc: 'typeof x === "object" && x !== null && !Array.isArray(x) rejects primitives, null, functions, and Arrays, though special built-ins like new Date(), /re/, or new Map() still pass.',
          examples: [
            { code: "const isObj = x => typeof x === 'object' && x !== null && !Array.isArray(x);\n[isObj({ a: 1 }), isObj(null), isObj([1, 2])]", output: '[true, false, false]', note: 'Correctly rejects null and arrays' },
            { code: 'typeof null', output: "'object'", note: 'Historic 1995 bug: null had a 0x00 pointer matching the 000 object tag!' },
            { code: 'typeof [1, 2, 3]', output: "'object'", note: 'Arrays are exotic objects in JS — use Array.isArray() to exclude them' },
            { code: "typeof new Date()", output: "'object'", note: 'Built-in class instances still have typeof === "object"' },
          ],
        },
        {
          name: 'x (strict plain-object check)',
          type: 'any',
          optional: false,
          desc: 'Checking Object.getPrototypeOf(x) === Object.prototype || Object.getPrototypeOf(x) === null (or the quick x?.constructor === Object) rejects Date, Map, Set, RegExp, and custom class instances too.',
          examples: [
            {
              code: 'const isPlain = x => x !== null && typeof x === "object" && [Object.prototype, null].includes(Object.getPrototypeOf(x));\n[isPlain({}), isPlain(Object.create(null)), isPlain(new Date()), isPlain(new Map())]',
              output: '[true, true, false, false]',
              note: 'Gold-standard plain-object check (handles Object.create(null) too!)',
            },
            { code: 'const x = { a: 1 };\nx?.constructor === Object', output: 'true', note: 'Short idiom for {} literals' },
            { code: 'Object.create(null)?.constructor === Object', output: 'false', note: 'Null-prototype dicts have NO .constructor property (undefined)!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe recursive walker guard',
          code: 'const isPlainObject = v =>\n  v !== null && typeof v === "object" && (Object.getPrototypeOf(v) === Object.prototype || Object.getPrototypeOf(v) === null);\n[isPlainObject({ ok: 1 }), isPlainObject(/abc/), isPlainObject(() => {})]',
          output: '[true, false, false]',
        },
      ],
      gotchas: [
        'x instanceof Object is NOT a plain-object check: arrays ([] instanceof Object), functions ((() => {}) instanceof Object), and Dates all return true, while Object.create(null) instanceof Object returns false (and fails across iframes/realms)!',
        'x?.constructor === Object can be fooled if an object has an own property literally named { constructor: ... } from untrusted JSON.',
      ],
    },
    {
      id: 'reference-identity',
      name: 'a === b / Object.is()',
      syntax: 'obj1 === obj2\nobj1 !== obj2\nObject.is(obj1, obj2)',
      summary:
        'Compares two objects by REFERENCE (memory address), NOT by their contents! Even two empty object literals {} === {} evaluate to false because each {} allocates a brand-new object in memory.',
      returns: 'true ONLY if both operands point to the exact same object in memory; otherwise false. Does NOT mutate either object.',
      tip: 'JS obj1 === obj2 is Python d1 is d2 — NEVER Python d1 == d2! JavaScript has no operator for value equality on objects.',
      equivalent: { lang: 'python', id: 'is-identity', label: 'd1 is d2' },
      args: [
        {
          name: 'obj1, obj2',
          type: 'object',
          optional: false,
          desc: 'Two object references to compare. Loose equality (==) does the EXACT same reference check when both sides are objects — { a: 1 } == { a: 1 } is ALSO false!',
          examples: [
            { code: '({ a: 1 }) === ({ a: 1 })', output: 'false', note: 'Two distinct objects in memory → false!' },
            { code: '({}) === ({})', output: 'false', note: 'Even two empty literals are distinct objects' },
            { code: 'const a = { x: 1 };\nconst b = a;\na === b', output: 'true', note: 'Both variables point to the same object' },
            { code: 'Object.is({ a: 1 }, { a: 1 })', output: 'false', note: 'Object.is also checks reference identity on objects' },
          ],
        },
      ],
      examples: [
        {
          title: 'React / Redux immutability pattern relies on fast O(1) === checks',
          code: 'const prev = { count: 1 };\nconst next = { ...prev, count: 2 };\nprev !== next',
          output: 'true',
        },
      ],
      gotchas: [
        'Mutating an object in place keeps the same reference (prev.count = 2; prev === prev is true), which causes React state updates and memoized selectors to skip re-rendering!',
        'Object.is(x, y) only differs from x === y for primitives: Object.is(NaN, NaN) is true (vs false) and Object.is(+0, -0) is false (vs true). On two objects, === and Object.is are 100% identical.',
        'Relational operators (<, <=, >, >=) on objects coerce both sides via .toString() to "[object Object]", so ({ a: 1 } <= { b: 99 }) weirdly returns true!',
      ],
    },
    {
      id: 'shallow-equal',
      name: 'Shallow equality (keys + every)',
      syntax: 'function shallowEqual(a, b) {\n  if (Object.is(a, b)) return true;\n  const ka = Object.keys(a), kb = Object.keys(b);\n  return ka.length === kb.length && ka.every(k => Object.hasOwn(b, k) && Object.is(a[k], b[k]));\n}',
      summary:
        'Checks whether two plain objects have the exact same own enumerable keys and top-level values (using Object.is), regardless of key insertion order. Nested objects or arrays are still compared by reference.',
      returns: 'true if all top-level own enumerable key-value pairs match; otherwise false. Does NOT mutate either object.',
      tip: 'Covers flat dicts like Python d1 == d2, in O(n) time — the exact algorithm used by React.memo for props.',
      equivalent: { lang: 'python', id: 'value-equality', label: 'd1 == d2' },
      args: [
        {
          name: 'a, b',
          type: 'object',
          optional: false,
          desc: 'Two plain objects to compare one level deep. Always check Object.hasOwn(b, k) — not just a[k] === b[k] — so undefined values do not fool the check!',
          examples: [
            {
              code: 'const shallowEq = (a, b) => {\n  const ka = Object.keys(a), kb = Object.keys(b);\n  return ka.length === kb.length && ka.every(k => Object.hasOwn(b, k) && Object.is(a[k], b[k]));\n};\nshallowEq({ a: 1, b: 2 }, { b: 2, a: 1 })',
              output: 'true',
              note: 'Key order does NOT matter!',
            },
            {
              code: 'const shallowEq = (a, b) => {\n  const ka = Object.keys(a), kb = Object.keys(b);\n  return ka.length === kb.length && ka.every(k => Object.hasOwn(b, k) && Object.is(a[k], b[k]));\n};\nshallowEq({ a: undefined }, { b: 1 })',
              output: 'false',
              note: 'Object.hasOwn catches missing keys even when a[k] is undefined',
            },
            {
              code: 'const shallowEq = (a, b) => {\n  const ka = Object.keys(a), kb = Object.keys(b);\n  return ka.length === kb.length && ka.every(k => Object.hasOwn(b, k) && Object.is(a[k], b[k]));\n};\nshallowEq({ nested: { x: 1 } }, { nested: { x: 1 } })',
              output: 'false',
              note: 'Nested objects have different references → false',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Handles NaN values accurately thanks to Object.is',
          code: 'const shallowEq = (a, b) => {\n  const ka = Object.keys(a), kb = Object.keys(b);\n  return ka.length === kb.length && ka.every(k => Object.hasOwn(b, k) && Object.is(a[k], b[k]));\n};\nshallowEq({ score: NaN }, { score: NaN })',
          output: 'true',
        },
      ],
      gotchas: [
        'If you write ka.every(k => a[k] === b[k]) WITHOUT Object.hasOwn(b, k), shallowEq({ a: undefined }, { b: undefined }) matches by accident only when keys match, AND shallowEq({ a: undefined }, { b: 1 }) wait — b["a"] is undefined so a["a"] === b["a"] returns TRUE even though the keys differ!',
        'Guard against null or primitives at the start (if (typeof a !== "object" || a === null || typeof b !== "object" || b === null) return false;) before calling Object.keys.',
      ],
    },
    {
      id: 'deep-equal',
      name: 'Deep equality (isDeepStrictEqual / recursive)',
      syntax: "import { isDeepStrictEqual } from 'node:util';\nisDeepStrictEqual(a, b)\n// Or portable recursive deepEqual(a, b) in browsers",
      summary:
        'Recursively compares two objects, arrays, and nested structures by value regardless of key order. In Node.js / Bun / Deno, node:util\'s built-in isDeepStrictEqual handles nested objects, Maps, Sets, Dates, NaN, and circular references; in browsers, write a small recursive helper or use a library like dequal.',
      returns: 'true if both values are deeply structurally equal; otherwise false. Does NOT mutate either object.',
      tip: 'isDeepStrictEqual(a, b) ≈ Python d1 == d2 (which does deep key-order-independent comparison out of the box!).',
      equivalent: { lang: 'python', id: 'value-equality', label: 'd1 == d2' },
      args: [
        {
          name: 'val1, val2',
          type: 'any',
          optional: false,
          desc: 'Any two JavaScript values to compare recursively by structure, prototype, and strict leaf values.',
          examples: [
            {
              code: "import { isDeepStrictEqual } from 'node:util';\nisDeepStrictEqual({ a: 1, b: { x: [10, 20] } }, { b: { x: [10, 20] }, a: 1 })",
              output: 'true',
              note: 'Nested objects & arrays compared deeply, key order ignored',
            },
            {
              code: "import { isDeepStrictEqual } from 'node:util';\nisDeepStrictEqual({ a: undefined }, { b: undefined })",
              output: 'false',
              note: 'Checks actual own keys, unlike JSON.stringify',
            },
            {
              code: 'JSON.stringify({ a: 1, b: 2 }) === JSON.stringify({ b: 2, a: 1 })',
              output: 'false',
              note: 'TRAP: JSON.stringify fails whenever key insertion order differs!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Portable browser recursive deepEqual for JSON-like data & arrays',
          code: 'function deepEqual(a, b) {\n  if (Object.is(a, b)) return true;\n  if (typeof a !== "object" || a === null || typeof b !== "object" || b === null) return false;\n  if (Array.isArray(a) !== Array.isArray(b)) return false;\n  const ka = Object.keys(a), kb = Object.keys(b);\n  return ka.length === kb.length && ka.every(k => Object.hasOwn(b, k) && deepEqual(a[k], b[k]));\n}\ndeepEqual({ u: { id: 1, tags: ["a", "b"] } }, { u: { tags: ["a", "b"], id: 1 } })',
          output: 'true',
        },
      ],
      gotchas: [
        'NEVER rely on JSON.stringify(a) === JSON.stringify(b) for equality: { a: 1, b: 2 } vs { b: 2, a: 1 } gives false, { a: undefined } vs {} gives true ("{}" === "{}"), { x: NaN } vs { x: null } gives true, and circular references throw TypeError!',
        'A naive recursive helper without a WeakMap/Set of seen pairs will throw RangeError: Maximum call stack size exceeded on circular objects (node:util isDeepStrictEqual handles cycles safely).',
      ],
    },
  ],
  python: [
    {
      id: 'isinstance-dict',
      name: 'isinstance(x, dict)',
      syntax: 'isinstance(x, dict)\nfrom collections.abc import Mapping\nisinstance(x, Mapping)',
      summary:
        'Cleanly checks whether x is a dictionary (or a dict subclass such as defaultdict, OrderedDict, or Counter). Use collections.abc.Mapping when you also want to accept read-only or custom dict-like mappings such as MappingProxyType.',
      returns: 'A bool (True or False). Does NOT mutate x.',
      tip: 'No null or array traps like JS typeof! isinstance(None, dict) and isinstance([], dict) are cleanly False.',
      equivalent: { lang: 'js', id: 'is-plain-object', label: 'typeof & !Array.isArray' },
      args: [
        {
          name: 'x',
          type: 'Any',
          optional: false,
          desc: 'Any Python object to inspect.',
          examples: [
            { code: '[isinstance({"a": 1}, dict), isinstance(None, dict), isinstance([1, 2], dict)]', output: '[True, False, False]' },
            { code: 'from collections import defaultdict\nisinstance(defaultdict(int), dict)', output: 'True', note: 'defaultdict, OrderedDict & Counter subclass dict' },
          ],
        },
        {
          name: 'classinfo',
          type: 'type | tuple[type, ...]',
          optional: false,
          desc: 'dict for built-in dicts and subclasses, collections.abc.Mapping for any mapping protocol object (or a tuple of types like (dict, list)).',
          examples: [
            { code: 'from collections.abc import Mapping\nfrom types import MappingProxyType\nproxy = MappingProxyType({"a": 1})\n(isinstance(proxy, dict), isinstance(proxy, Mapping))', output: '(False, True)', note: 'MappingProxyType is a Mapping, NOT a dict subclass!' },
            { code: 'isinstance({"a": 1}, (dict, list))', output: 'True', note: 'Tuple of types checks if x matches ANY of them' },
          ],
        },
      ],
      examples: [
        {
          title: 'Recursive walker using Mapping to support custom read-only dicts',
          code: 'from collections.abc import Mapping\ndef count_leaves(node):\n    if isinstance(node, Mapping):\n        return sum(count_leaves(v) for v in node.values())\n    return 1\ncount_leaves({"a": 1, "b": {"c": 2, "d": 3}})',
          output: '3',
        },
      ],
      gotchas: [
        'Prefer isinstance(x, dict) (or Mapping) over type(x) is dict in library functions so callers can pass defaultdict, Counter, or OrderedDict seamlessly.',
        'Passing a non-type as the 2nd argument (like isinstance(x, {})) raises TypeError: isinstance() arg 2 must be a type, a tuple of types, or a union.',
      ],
    },
    {
      id: 'type-is-dict',
      name: 'type(x) is dict',
      syntax: 'type(x) is dict\ntype(x) is not dict',
      summary:
        'Checks that x is an EXACT built-in dict instance and NOT a subclass (rejecting defaultdict, Counter, OrderedDict, and custom dict subclasses). Useful in serializers or strict validators where subclass behavior could surprise you.',
      returns: 'True ONLY if x\'s exact runtime class is dict; otherwise False. Does NOT mutate x.',
      tip: 'type(x) is dict ≈ JS Object.getPrototypeOf(x) === Object.prototype — exact class match, no subclasses.',
      equivalent: { lang: 'js', id: 'is-plain-object', label: 'x?.constructor === Object' },
      args: [
        {
          name: 'x',
          type: 'Any',
          optional: false,
          desc: 'Value whose exact class is compared against the built-in dict type object using identity (is).',
          examples: [
            { code: 'type({"a": 1}) is dict', output: 'True' },
            { code: 'from collections import defaultdict, Counter\n(type(defaultdict(list)) is dict, type(Counter("ab")) is dict)', output: '(False, False)', note: 'Rejects dict subclasses!' },
            { code: 'type([]) is dict', output: 'False' },
          ],
        },
      ],
      examples: [
        {
          title: 'Contrast isinstance() vs type() is dict on Counter',
          code: 'from collections import Counter\nc = Counter("banana")\n(isinstance(c, dict), type(c) is dict)',
          output: '(True, False)',
        },
      ],
      gotchas: [
        'Write type(x) is dict (identity check on singleton type objects), rather than type(x) == dict (style convention PEP 8 E721, and immune to perverse __eq__ overrides on metaclasses).',
        'Over-using type(x) is dict breaks duck typing when a user passes an OrderedDict or defaultdict — reach for isinstance(x, dict) unless subclasses truly must be excluded.',
      ],
    },
    {
      id: 'value-equality',
      name: 'd1 == d2',
      syntax: 'd1 == d2\nd1 != d2',
      summary:
        'Python\'s == operator performs full DEEP, KEY-ORDER-INDEPENDENT value equality on dictionaries out of the box! Two dicts are equal when they have the exact same set of keys and every d1[k] == d2[k] recursively — while ordering operators (<, <=, >, >=) raise TypeError.',
      returns: 'True if both dicts have equal keys and recursively equal values; otherwise False. Does NOT mutate either dict.',
      tip: "{'a': 1, 'b': 2} == {'b': 2, 'a': 1} is True in Python! In JS, ({ a: 1 }) === ({ a: 1 }) is FALSE.",
      equivalent: { lang: 'js', id: 'deep-equal', label: 'isDeepStrictEqual(a, b)' },
      args: [
        {
          name: 'd1, d2',
          type: 'dict',
          optional: false,
          desc: 'Two dictionaries (or mappings) to compare deeply by key-value content. Key insertion order is ignored for plain dicts!',
          examples: [
            { code: "{'a': 1, 'b': 2} == {'b': 2, 'a': 1}", output: 'True', note: 'Key order does NOT affect == on plain dicts!' },
            { code: "{'u': {'tags': [1, 2]}} == {'u': {'tags': [1, 2]}}", output: 'True', note: 'Deep recursive check across nested dicts & lists' },
            { code: "{'a': 1} != {'a': 2}", output: 'True' },
            { code: "{'a': 1} < {'a': 2}", output: "TypeError: '<' not supported between instances of 'dict' and 'dict'", note: 'Dicts cannot be ordered with <, <=, >, >=' },
          ],
        },
      ],
      examples: [
        {
          title: 'Order-sensitive equality when insertion order DOES matter',
          code: "d1 = {'a': 1, 'b': 2}\nd2 = {'b': 2, 'a': 1}\n(d1 == d2, list(d1.items()) == list(d2.items()))",
          output: '(True, False)',
        },
      ],
      gotchas: [
        'Relational operators (<, <=, >, >=) are NOT defined on dicts and raise TypeError: \'<\' not supported between instances of \'dict\' and \'dict\' (note: < and <= DO work on d1.keys() <= d2.keys() for subset checks!).',
        'Because 1 == True and 1 == 1.0 in Python, {1: 1} == {True: 1.0} evaluates to True!',
        'collections.OrderedDict IS order-sensitive when compared against another OrderedDict (OrderedDict(a=1, b=2) == OrderedDict(b=2, a=1) is False), whereas plain dict == dict ignores order.',
        'float("nan") != float("nan"), yet inside the SAME float object reference Python short-circuits identity first: x = float("nan"); {"k": x} == {"k": x} is True, whereas {"k": float("nan")} == {"k": float("nan")} is False!',
      ],
    },
    {
      id: 'is-identity',
      name: 'd1 is d2',
      syntax: 'd1 is d2\nd1 is not d2',
      summary:
        'Tests REFERENCE identity (id(d1) == id(d2)): returns True only when d1 and d2 point to the exact same dictionary object in memory, not merely two separate dicts with identical contents.',
      returns: 'True if both variables reference the exact same dict in memory; otherwise False. Does NOT mutate either dict.',
      tip: 'Python d1 is d2 === JS obj1 === obj2. Use == in Python when you want to compare contents!',
      equivalent: { lang: 'js', id: 'reference-identity', label: 'a === b' },
      args: [
        {
          name: 'd1, d2',
          type: 'dict | Any',
          optional: false,
          desc: 'Two object references whose memory addresses (id()) are compared in O(1) time.',
          examples: [
            { code: "a = {'x': 1}\nb = {'x': 1}\n(a == b, a is b)", output: '(True, False)', note: 'Same contents (==), different objects in memory (is)' },
            { code: '{} is {}', output: 'False', note: 'Each {} creates a distinct dict instance' },
            { code: "a = {'x': 1}\nalias = a\na is alias", output: 'True', note: 'Both names bind to the exact same dict' },
            { code: 'd = {}\nd is not None', output: 'True', note: 'Idiomatic PEP 8 check against None' },
          ],
        },
      ],
      examples: [
        {
          title: 'Verify shallow .copy() created a new outer dict (while sharing nested dicts)',
          code: "orig = {'nested': {'v': 1}}\nclone = orig.copy()\n(orig is clone, orig['nested'] is clone['nested'])",
          output: '(False, True)',
        },
      ],
      gotchas: [
        'NEVER use is to check if two dicts have the same key-value pairs — use d1 == d2. Reserve is for singleton checks (x is None) or verifying aliasing / mutation bugs.',
      ],
    },
  ],
};
