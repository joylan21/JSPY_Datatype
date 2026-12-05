// Property descriptors, freezing/sealing & prototypes (JS Object vs Python dict)
// Python dicts are pure hash tables with NO descriptors, prototypes, or freeze/seal — python is empty with pyEmptyNote.

export default {
  js: [
    {
      id: 'object-freeze',
      name: 'Object.freeze()',
      syntax: 'Object.freeze(obj)\nObject.isFrozen(obj)',
      summary:
        'Locks an object IN PLACE so new properties cannot be added, existing properties cannot be deleted, and own data property values/descriptors cannot be changed. Crucially, freezing is SHALLOW — nested objects inside it remain mutable unless frozen recursively!',
      returns: 'The EXACT SAME object that was passed in (mutates its internal extensibility and property descriptors in place — does NOT return a copy).',
      tip: 'Closest Python read-only dict wrapper is types.MappingProxyType(d) (which wraps d in a read-only view rather than locking d itself) or @dataclass(frozen=True).',
      equivalent: null,
      args: [
        {
          name: 'obj',
          type: 'object',
          optional: false,
          desc: 'The object to freeze in place. Marks obj non-extensible, sets configurable: false on all own properties, and sets writable: false on all own data properties.',
          examples: [
            {
              code: "'use strict';\nconst cfg = Object.freeze({ port: 8080 });\ncfg.port = 9000",
              output: "TypeError: Cannot assign to read only property 'port' of object '#<Object>'",
              note: 'Throws TypeError in strict mode (and all ES modules!)',
            },
            {
              code: "'use strict';\nconst cfg = Object.freeze({ port: 8080 });\ncfg.host = 'localhost'",
              output: 'TypeError: Cannot add property host, object is not extensible',
            },
            {
              code: 'const cfg = Object.freeze({ port: 8080 });\nObject.isFrozen(cfg)',
              output: 'true',
            },
            {
              code: 'const user = Object.freeze({ profile: { role: "guest" } });\nuser.profile.role = "admin";\nuser.profile.role',
              output: "'admin'",
              note: 'SHALLOW! Nested objects are still mutable unless frozen too',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Recursive deepFreeze helper for nested config objects',
          code: 'function deepFreeze(obj) {\n  if (obj && typeof obj === "object" && !Object.isFrozen(obj)) {\n    Object.freeze(obj);\n    for (const v of Object.values(obj)) deepFreeze(v);\n  }\n  return obj;\n}\nconst cfg = deepFreeze({ db: { port: 5432 } });\nObject.isFrozen(cfg.db)',
          output: 'true',
        },
      ],
      gotchas: [
        'In non-strict ("sloppy") mode, writing to a frozen property (cfg.port = 9000) does NOT throw — it silently fails and leaves cfg.port as 8080! Always use ES modules or "use strict".',
        'There is NO Object.unfreeze(obj)! Once frozen, the only way to modify data is to clone it into a new object ({ ...cfg, port: 9000 }).',
        'Object.freeze(new Map()) or Object.freeze(new Set()) does NOT freeze Map/Set contents — map.set("a", 1) still mutates internal slots!',
      ],
    },
    {
      id: 'seal-prevent-extensions',
      name: 'Object.seal() / preventExtensions()',
      syntax: 'Object.seal(obj)\nObject.isSealed(obj)\nObject.preventExtensions(obj)\nObject.isExtensible(obj)',
      summary:
        'Lighter in-place locks than Object.freeze(): Object.seal(obj) locks the SHAPE of an object (no adding or deleting keys, no reconfiguring descriptors) while STILL allowing existing writable property values to be reassigned! Object.preventExtensions(obj) only blocks adding new own keys while still allowing reassignment and delete.',
      returns: 'The EXACT SAME object passed in (locked in place).',
      tip: 'Think of the 3 lock levels: preventExtensions (no +keys) → seal (no +keys, no -keys, values mutable) → freeze (nothing changes).',
      equivalent: null,
      args: [
        {
          name: 'obj (Object.seal)',
          type: 'object',
          optional: false,
          desc: 'Prevents adding or deleting properties (configurable: false on every own property), while writable properties keep writable: true so their values CAN be updated.',
          examples: [
            {
              code: "'use strict';\nconst user = Object.seal({ name: 'Ada', score: 10 });\nuser.score = 25;\nuser",
              output: "{ name: 'Ada', score: 25 }",
              note: 'Updating an existing key SUCCEEDS on a sealed object!',
            },
            {
              code: "'use strict';\nconst user = Object.seal({ name: 'Ada' });\ndelete user.name",
              output: "TypeError: Cannot delete property 'name' of #<Object>",
              note: 'Deleting an existing key throws TypeError',
            },
            {
              code: "'use strict';\nconst user = Object.seal({ name: 'Ada' });\nuser.age = 30",
              output: 'TypeError: Cannot add property age, object is not extensible',
              note: 'Adding a new key throws TypeError',
            },
          ],
        },
        {
          name: 'obj (Object.preventExtensions)',
          type: 'object',
          optional: false,
          desc: 'Blocks adding new own properties and blocks changing the object\'s prototype, while existing properties can still be modified AND deleted.',
          examples: [
            {
              code: "'use strict';\nconst box = Object.preventExtensions({ a: 1, b: 2 });\ndelete box.a;\n[box, Object.isExtensible(box)]",
              output: '[{ b: 2 }, false]',
              note: 'Deleting and editing still work; only adding new keys is blocked',
            },
            {
              code: 'Object.isSealed(Object.preventExtensions({}))',
              output: 'true',
              note: 'An empty non-extensible object has no configurable keys, so isSealed & isFrozen are true!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Fixed-schema state object that rejects typo property writes',
          code: "'use strict';\nconst state = Object.seal({ count: 0, loading: false });\nstate.count += 1;\n[state.count, Object.isSealed(state), Object.isFrozen(state)]",
          output: '[1, true, false]',
        },
      ],
      gotchas: [
        'Like Object.freeze(), both Object.seal() and Object.preventExtensions() are SHALLOW and irreversible, and mutations fail silently in sloppy mode unless "use strict" (or an ES module) is active.',
      ],
    },
    {
      id: 'define-property',
      name: 'Object.defineProperty()',
      syntax: 'Object.defineProperty(obj, prop, descriptor)\nObject.defineProperties(obj, descriptors)',
      summary:
        'Defines a new property or reconfigures an existing property on an object with exact control over hidden per-property flags: writable (can value change?), enumerable (shows up in Object.keys / for...in / spread?), configurable (can be deleted or reconfigured?), or getter/setter functions (get / set).',
      returns: 'The EXACT SAME object passed in (mutates obj in place).',
      tip: 'Plain assignment obj.a = 1 sets writable, enumerable & configurable to true; Object.defineProperty defaults any omitted boolean flags to FALSE!',
      equivalent: null,
      args: [
        {
          name: 'obj',
          type: 'object',
          optional: false,
          desc: 'Target object on which to define or modify the property (throws TypeError if not an object).',
          examples: [
            { code: 'Object.defineProperty(null, "a", { value: 1 })', output: 'TypeError: Object.defineProperty called on non-object' },
            { code: 'const o = {};\nObject.defineProperty(o, "id", { value: 42 }) === o', output: 'true', note: 'Mutates and returns the same object' },
          ],
        },
        {
          name: 'prop',
          type: 'string | symbol',
          optional: false,
          desc: 'Name or Symbol of the property to define or modify.',
          examples: [
            { code: 'const o = { visible: 1 };\nObject.defineProperty(o, "_secret", { value: "xyz", enumerable: false });\n[Object.keys(o), o._secret]', output: "[['visible'], 'xyz']", note: 'Non-enumerable key hides from Object.keys, JSON.stringify & { ...o }!' },
            { code: 'const sym = Symbol("meta");\nconst o = Object.defineProperty({}, sym, { value: 99, enumerable: true });\no[sym]', output: '99' },
          ],
        },
        {
          name: 'descriptor',
          type: '{ value?, writable?, enumerable?, configurable? } | { get?, set?, enumerable?, configurable? }',
          optional: false,
          desc: 'Either a DATA descriptor (value + writable) or an ACCESSOR descriptor (get + set) — never both at once! Omitted flags on a brand-new property default to false / undefined.',
          examples: [
            {
              code: 'const rect = { w: 4, h: 5 };\nObject.defineProperty(rect, "area", {\n  get() { return this.w * this.h; },\n  enumerable: true,\n});\n[rect.area, (rect.w = 10, rect.area)]',
              output: '[20, 50]',
              note: 'Live computed getter property',
            },
            {
              code: 'Object.defineProperty({}, "bad", { value: 1, get() { return 1; } })',
              output: 'TypeError: Invalid property descriptor. Cannot both specify accessors and a value or writable attribute, #<Object>',
              note: 'Cannot mix value/writable with get/set!',
            },
            {
              code: 'const o = Object.defineProperty({}, "locked", { value: 1 });\nObject.defineProperty(o, "locked", { enumerable: true })',
              output: 'TypeError: Cannot redefine property: locked',
              note: 'configurable defaulted to false, so it can NEVER be reconfigured or deleted!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Define multiple properties at once with Object.defineProperties()',
          code: 'const user = Object.defineProperties({}, {\n  id: { value: 1, enumerable: true },\n  internalToken: { value: "tok_9", enumerable: false },\n});\nJSON.stringify(user)',
          output: '\'{"id":1}\'',
        },
      ],
      gotchas: [
        '#1 beginner trap: Object.defineProperty({}, "x", { value: 10 }) makes x read-only (writable: false), invisible to Object.keys/JSON.stringify (enumerable: false), and undeletable (configurable: false)!',
        'For simple getters/setters on new objects, object literal syntax { get area() { return this.w * this.h; } } is cleaner and makes the property enumerable & configurable by default.',
      ],
    },
    {
      id: 'get-own-property-descriptor',
      name: 'Object.getOwnPropertyDescriptor()',
      syntax: 'Object.getOwnPropertyDescriptor(obj, prop)\nObject.getOwnPropertyDescriptors(obj)',
      summary:
        'Inspects the underlying metadata object ({ value, writable, enumerable, configurable } or { get, set, enumerable, configurable }) for an own property — or all own properties at once with getOwnPropertyDescriptors(obj). Returns undefined if the property does not exist as an OWN property.',
      returns: 'A NEW descriptor object (or undefined if prop is missing or inherited from the prototype). Does NOT mutate obj.',
      tip: 'Object.defineProperties({}, Object.getOwnPropertyDescriptors(src)) clones getters/setters and non-enumerable keys that { ...src } loses!',
      equivalent: null,
      args: [
        {
          name: 'obj',
          type: 'object',
          optional: false,
          desc: 'The object to inspect.',
          examples: [
            { code: 'Object.getOwnPropertyDescriptor({ a: 1 }, "a")', output: '{ value: 1, writable: true, enumerable: true, configurable: true }', note: 'Plain literal properties have all 3 flags set to true' },
            { code: 'Object.getOwnPropertyDescriptors({ get x() { return 7; } }).x.enumerable', output: 'true', note: 'Inspects accessor descriptors without invoking the getter!' },
          ],
        },
        {
          name: 'prop',
          type: 'string | symbol',
          optional: false,
          desc: 'Own property key to inspect (omitted when calling plural Object.getOwnPropertyDescriptors(obj)).',
          examples: [
            { code: 'Object.getOwnPropertyDescriptor({ a: 1 }, "missing")', output: 'undefined' },
            { code: 'Object.getOwnPropertyDescriptor({ a: 1 }, "toString")', output: 'undefined', note: 'Inherited prototype methods are NOT own properties → undefined' },
          ],
        },
      ],
      examples: [
        {
          title: 'Preserve getters when shallow-cloning ({ ...src } evaluates getters to static values!)',
          code: 'const src = { n: 2, get double() { return this.n * 2; } };\nconst spreadCopy = { ...src };\nconst exactCopy = Object.defineProperties({}, Object.getOwnPropertyDescriptors(src));\nspreadCopy.n = 10;\nexactCopy.n = 10;\n[spreadCopy.double, exactCopy.double]',
          output: '[4, 20]',
        },
      ],
      gotchas: [
        '{ ...src } and Object.assign({}, src) invoke getters once and copy only their returned value as a plain data property; use Object.getOwnPropertyDescriptors(src) to copy actual getters/setters, Symbol keys, and non-enumerable properties.',
      ],
    },
    {
      id: 'prototype-and-null-proto',
      name: 'Object.getPrototypeOf() / Object.create(null)',
      syntax: 'Object.getPrototypeOf(obj)\nObject.create(proto)\nObject.create(null)',
      summary:
        'Every normal {} literal inherits methods like toString, valueOf, and hasOwnProperty from Object.prototype. Object.getPrototypeOf(obj) inspects that prototype link, while Object.create(null) builds a pure, prototype-free dictionary where keys like "toString", "constructor", or "__proto__" cannot collide with built-in methods!',
      returns: 'getPrototypeOf returns the prototype object or null (no mutation). Object.create(proto) returns a brand-NEW empty object with [[Prototype]] set to proto.',
      tip: 'Object.create(null) behaves much closer to a Python dict: "toString" in Object.create(null) is false!',
      equivalent: null,
      args: [
        {
          name: 'obj (Object.getPrototypeOf)',
          type: 'object',
          optional: false,
          desc: 'Returns the internal [[Prototype]] of obj (Object.prototype for {}, Array.prototype for [], or null for null-prototype objects).',
          examples: [
            { code: 'Object.getPrototypeOf({}) === Object.prototype', output: 'true' },
            { code: 'Object.getPrototypeOf(Object.create(null))', output: 'null' },
            { code: 'Object.getPrototypeOf(null)', output: 'TypeError: Cannot convert undefined or null to object' },
          ],
        },
        {
          name: 'proto (Object.create)',
          type: 'object | null',
          optional: false,
          desc: 'The object to use as the new object\'s prototype, or null for a completely clean dictionary with zero inherited properties.',
          examples: [
            { code: "const normal = {};\nconst bare = Object.create(null);\n['toString' in normal, 'toString' in bare]", output: '[true, false]', note: 'Normal {} inherits "toString"; Object.create(null) is truly empty!' },
            { code: 'const parent = { greet() { return "hi"; } };\nconst child = Object.create(parent);\n[child.greet(), Object.hasOwn(child, "greet")]', output: "['hi', false]", note: 'child delegates greet() through its prototype' },
            { code: 'Object.create(undefined)', output: 'TypeError: Object prototype may only be an Object or null: undefined', note: 'Must pass an object or null — undefined throws!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe word-frequency counter that handles "constructor" & "toString"',
          code: 'const freq = Object.create(null);\nfor (const w of ["toString", "constructor", "toString"]) {\n  freq[w] = (freq[w] ?? 0) + 1;\n}\n[freq.toString, freq.constructor]',
          output: '[2, 1]',
        },
      ],
      gotchas: [
        'On a normal {} counter, freq["toString"] = (freq["toString"] || 0) + 1 produces "function toString() { [native code] }1" because {}.toString is truthy! Object.create(null) (or Map) prevents this completely.',
        'Object.create(null) has NO inherited methods — calling bare.hasOwnProperty("a") or bare.toString() throws TypeError: bare.hasOwnProperty is not a function! Always use static Object.hasOwn(bare, "a").',
        'Avoid Object.setPrototypeOf(obj, proto) or mutating obj.__proto__ on existing objects — engines de-optimize property lookups heavily; create objects with the right prototype upfront via Object.create(proto).',
      ],
    },
  ],
  python: [],
  pyEmptyNote:
    'Python dicts are pure hash tables — they have NO prototype chain, NO per-key writable/enumerable/getter descriptor flags, and NO in-place freeze() or seal() methods on dict. Use these Pythonic tools instead:\n' +
    '• Read-only live view of a dict → from types import MappingProxyType; ro = MappingProxyType(d)   (blocks ro[k] = v, del ro[k], and ro.pop() with TypeError while automatically reflecting live changes made through d)\n' +
    '• Computed / validated attributes or read-only fields → @property on a class, or @dataclass(frozen=True) for an immutable structured record with fixed attributes\n' +
    '• Fixed-key memory-locked object (like Object.seal on a class) → define __slots__ = ("a", "b") on a class so arbitrary new attributes raise AttributeError\n' +
    '• Hashable frozen key-value pairs (usable as a dict key or set item) → tuple(sorted(d.items()))   (or frozenset(d.items()) when key order does not matter and all values are hashable)',
};
