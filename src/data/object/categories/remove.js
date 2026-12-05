// JavaScript Object vs Python dict — removing keys, popping & clearing

export default {
  js: [
    {
      id: 'delete',
      name: 'delete obj.key',
      syntax: 'delete obj.key\ndelete obj[key]',
      summary:
        'Removes an own property from an object in place. Unlike setting obj.key = undefined (which leaves the key registered on the object!), delete completely erases the key so it no longer shows up in Object.keys() or the in operator.',
      returns:
        'A boolean: true if deletion succeeded OR if the property did not exist at all; false (or TypeError in strict mode) only when the own property is non-configurable. MUTATES obj in place.',
      tip: 'delete obj[k] ≈ Python del d[k] — except JS quietly returns true on missing keys, whereas Python raises KeyError!',
      equivalent: { lang: 'python', id: 'del-key', label: 'del d[key]' },
      args: [
        {
          name: 'obj.key / obj[key]',
          type: 'property reference (dot or bracket)',
          optional: false,
          desc: 'Must be a property access expression. Use dot syntax for known identifier keys or square brackets for dynamic strings/Symbols. Deleting a missing key is a safe no-op that still evaluates to true.',
          examples: [
            {
              code: "const user = { name: 'Ada', temp: true };\n[delete user.temp, user]",
              output: "[true, { name: 'Ada' }]",
              note: 'Key is completely removed in place',
            },
            {
              code: "const key = 'role';\nconst u = { name: 'Ada', role: 'admin' };\ndelete u[key];\nu",
              output: "{ name: 'Ada' }",
              note: 'Bracket form for dynamic key names',
            },
            {
              code: "const u = { name: 'Ada' };\ndelete u.nonExistent",
              output: 'true',
              note: 'Missing key still returns true (no error!)',
            },
            {
              code: "'use strict';\nconst frozen = Object.freeze({ a: 1 });\ndelete frozen.a",
              output: "TypeError: Cannot delete property 'a' of #<Object>",
              note: 'Non-configurable own property throws in strict mode',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'delete vs setting undefined (huge difference!)',
          code: "const a = { x: 1 };\na.x = undefined;\nconst b = { x: 1 };\ndelete b.x;\n['x' in a, Object.keys(a), 'x' in b, Object.keys(b)]",
          output: "[true, ['x'], false, []]",
        },
        {
          title: 'Pop-and-return idiom in JS (manual 2-step)',
          code: "const bag = { coins: 50, gems: 3 };\nconst coins = bag.coins;\ndelete bag.coins;\n[coins, bag]",
          output: '[50, { gems: 3 }]',
        },
      ],
      gotchas: [
        'Setting obj.k = undefined does NOT remove the key! Object.keys(obj), JSON.stringify, for...in, and "k" in obj still see k — only delete (or omitting into a new object) removes the key.',
        'delete only removes OWN properties — it never touches prototype properties. Calling delete ({}).toString returns true without deleting Object.prototype.toString!',
        'Never use delete arr[i] on an Array: it leaves an empty hole without shifting elements or updating arr.length. Use arr.splice(i, 1) on arrays.',
      ],
    },
    {
      id: 'rest-omit',
      name: 'const { k, ...rest } = obj',
      syntax: 'const { removed, ...rest } = obj;\nconst { [dynamicKey]: _, ...rest } = obj;',
      summary:
        'Object rest destructuring peels off one or more unwanted keys and collects every remaining own enumerable property into a brand-new plain object. It is the idiomatic immutable "omit" pattern in React/Redux codebases.',
      returns:
        'Binds variables and assigns a NEW plain Object to rest (shallow copy of remaining own enumerable string and Symbol keys). Does NOT mutate obj.',
      tip: 'const { bad, ...rest } = obj ≈ Python {k: v for k, v in d.items() if k != "bad"}.',
      equivalent: { lang: 'python', id: 'comp-filter', label: '{k: v for k, v in d.items() if ...}' },
      args: [
        {
          name: 'removed / [dynamicKey]: _',
          type: 'property pattern(s)',
          optional: false,
          desc: 'One or more keys to exclude from rest. Use computed property syntax [keyExpr]: _ when the key name lives in a variable (aliasing to _ avoids shadowing existing variables).',
          examples: [
            {
              code: "const user = { id: 1, name: 'Ada', password: 'secret' };\nconst { password, ...safeUser } = user;\nsafeUser",
              output: "{ id: 1, name: 'Ada' }",
              note: 'password is excluded; user is untouched',
            },
            {
              code: "const key = 'temp';\nconst data = { a: 1, temp: 99, b: 2 };\nconst { [key]: _, ...clean } = data;\nclean",
              output: '{ a: 1, b: 2 }',
              note: 'Computed [key]: _ omits a dynamic key',
            },
            {
              code: 'const { missing, ...copy } = { a: 1 };\n[missing, copy]',
              output: '[undefined, { a: 1 }]',
              note: 'Missing key safely becomes undefined',
            },
          ],
        },
        {
          name: '...rest',
          type: 'rest identifier',
          optional: false,
          desc: 'Must appear LAST in the destructuring pattern. Receives a fresh plain Object containing all remaining own enumerable properties (including enumerable Symbols, excluding inherited prototype keys).',
          examples: [
            {
              code: 'const orig = { a: 1, b: 2, c: 3 };\nconst { a, b, ...rest } = orig;\n[rest, orig]',
              output: '[{ c: 3 }, { a: 1, b: 2, c: 3 }]',
              note: 'Original object is completely unchanged',
            },
            {
              code: 'const { a, ...rest } = { a: 1 };\nrest',
              output: '{}',
              note: 'Omitting the last key yields an empty object',
            },
            {
              code: 'const { a } = null',
              output: "TypeError: Cannot destructure property 'a' of 'null' as it is null.",
              note: 'Throws TypeError on null or undefined',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Reusable omit(obj, key) helper',
          code: "const omit = (obj, key) => {\n  const { [key]: _, ...rest } = obj;\n  return rest;\n};\nomit({ host: 'localhost', port: 5432, debug: true }, 'debug')",
          output: "{ host: 'localhost', port: 5432 }",
        },
      ],
      gotchas: [
        'Destructuring binds the omitted key as a local variable too (e.g. password is now in scope!). Alias it to _ (const { password: _, ...safe } = user) to signal it is intentionally unused.',
        '...rest performs a SHALLOW copy: nested objects/arrays inside rest are still shared references with the original object.',
        '...rest must always be the final element in { ... } — writing { ...rest, a } is a SyntaxError.',
      ],
    },
    {
      id: 'reflect-delete',
      name: 'Reflect.deleteProperty()',
      syntax: 'Reflect.deleteProperty(target, propertyKey)',
      summary:
        'Function form of the delete operator introduced in ES6. Unlike strict-mode delete (which throws a TypeError when a property is non-configurable), Reflect.deleteProperty() cleanly returns a boolean true or false.',
      returns:
        'Boolean true if the property was deleted (or never existed), or false if the property is non-configurable. MUTATES target in place.',
      tip: 'Reflect.deleteProperty(obj, k) is the function-call twin of delete obj[k] — handy in Proxy deleteProperty traps and functional pipelines.',
      equivalent: { lang: 'python', id: 'del-key', label: 'del d[key]' },
      args: [
        {
          name: 'target',
          type: 'Object',
          optional: false,
          desc: 'The object from which to delete the property. Unlike delete, passing a primitive (like a string or number) immediately throws a TypeError instead of boxing it.',
          examples: [
            {
              code: 'const cfg = { retries: 3, verbose: true };\n[Reflect.deleteProperty(cfg, "verbose"), cfg]',
              output: '[true, { retries: 3 }]',
            },
            {
              code: 'const frozen = Object.freeze({ locked: 1 });\nReflect.deleteProperty(frozen, "locked")',
              output: 'false',
              note: 'Returns false instead of throwing TypeError!',
            },
            {
              code: 'Reflect.deleteProperty("not-obj", "a")',
              output: 'TypeError: Reflect.deleteProperty called on non-object',
            },
          ],
        },
        {
          name: 'propertyKey',
          type: 'string | Symbol',
          optional: false,
          desc: 'Name or Symbol of the own property to delete. Non-Symbol values are coerced to strings (e.g. 0 becomes "0").',
          examples: [
            {
              code: 'const sym = Symbol("id");\nconst o = { [sym]: 42, ok: 1 };\nReflect.deleteProperty(o, sym);\nReflect.ownKeys(o)',
              output: "['ok']",
              note: 'Works with Symbol keys too',
            },
            {
              code: 'Reflect.deleteProperty({ a: 1 }, "missing")',
              output: 'true',
              note: 'Non-existent key returns true',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe deletion attempt on potentially frozen objects',
          code: 'function tryRemove(obj, key) {\n  return Reflect.deleteProperty(obj, key);\n}\n[tryRemove({ x: 1 }, "x"), tryRemove(Object.freeze({ x: 1 }), "x")]',
          output: '[true, false]',
        },
      ],
      gotchas: [
        'Just like delete obj[k], Reflect.deleteProperty(obj, "missing") returns true even when "missing" was never on obj — check Object.hasOwn(obj, k) first if you need to know whether a key actually existed.',
        'Throws TypeError if target is null, undefined, or any primitive.',
      ],
    },
    {
      id: 'entries-filter',
      name: 'Object.fromEntries(entries.filter())',
      syntax: 'Object.fromEntries(\n  Object.entries(obj).filter(([key, value]) => keepCondition)\n)',
      summary:
        'Converts an object to [key, value] pairs, filters out unwanted entries by key or value, and rebuilds a fresh object. This is JavaScript’s clean, non-mutating answer to Python dictionary comprehensions for bulk removal.',
      returns:
        'A NEW plain Object containing only the entries for which the callback returned a truthy value. Does NOT mutate obj.',
      tip: 'Object.fromEntries(Object.entries(obj).filter(...)) ≈ Python {k: v for k, v in d.items() if ...}.',
      equivalent: { lang: 'python', id: 'comp-filter', label: '{k: v for k, v in d.items() if ...}' },
      args: [
        {
          name: 'obj (via Object.entries)',
          type: 'Object',
          optional: false,
          desc: 'Source object whose own enumerable string-keyed [key, value] pairs are extracted. Throws TypeError if null or undefined.',
          examples: [
            {
              code: 'const raw = { a: 1, b: null, c: 3, d: undefined };\nObject.fromEntries(Object.entries(raw).filter(([, v]) => v != null))',
              output: '{ a: 1, c: 3 }',
              note: 'Strip null and undefined values in one expression',
            },
            {
              code: 'Object.fromEntries(Object.entries({}).filter(([k]) => k !== "x"))',
              output: '{}',
            },
            {
              code: 'Object.entries(null)',
              output: 'TypeError: Cannot convert undefined or null to object',
            },
          ],
        },
        {
          name: 'predicate ([key, value]) => boolean',
          type: 'function',
          optional: false,
          desc: 'Callback receiving each [key, value] 2-element array. Return true to KEEP the entry or false to remove it.',
          examples: [
            {
              code: "const env = { API_URL: '/v1', _secret: 'xyz', _token: '123' };\nObject.fromEntries(Object.entries(env).filter(([k]) => !k.startsWith('_')))",
              output: "{ API_URL: '/v1' }",
              note: 'Remove all private _-prefixed keys',
            },
            {
              code: 'const scores = { eva: 92, sam: 45, kai: 78 };\nObject.fromEntries(Object.entries(scores).filter(([, s]) => s >= 60))',
              output: '{ eva: 92, kai: 78 }',
              note: 'Remove entries failing a value threshold',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Omit a dynamic Set of keys',
          code: "const blocked = new Set(['password', 'ssn']);\nconst form = { name: 'Ada', password: '123', ssn: '999', role: 'dev' };\nObject.fromEntries(Object.entries(form).filter(([k]) => !blocked.has(k)))",
          output: "{ name: 'Ada', role: 'dev' }",
        },
      ],
      gotchas: [
        'Object.entries() ignores Symbol keys and non-enumerable properties, so they will not carry over into the rebuilt object.',
        'Remember the filter callback returns true for entries you want to KEEP (the inverse of "which keys to delete").',
      ],
    },
    {
      id: 'clear-in-place',
      name: 'for (const k of Object.keys(obj)) delete obj[k]',
      syntax: 'for (const key of Object.keys(obj)) {\n  delete obj[key];\n}',
      summary:
        'Empties a plain JavaScript object in place while keeping the exact same object reference. Plain objects do not have a built-in .clear() method (unlike Map or Python dict), so looping over Object.keys(obj) and deleting each key is the standard idiom.',
      returns: 'No return value (undefined). MUTATES obj in place so every existing reference sees {}.',
      tip: 'Plain JS objects lack .clear() — use this loop when shared references matter, or use a Map (map.clear()) if you clear collections frequently. Python has built-in d.clear().',
      equivalent: { lang: 'python', id: 'clear', label: 'd.clear()' },
      args: [
        {
          name: 'obj',
          type: 'Object',
          optional: false,
          desc: 'The mutable object whose own enumerable string keys should be wiped in place. Use Reflect.ownKeys(obj) instead of Object.keys(obj) if you also need to wipe Symbol keys.',
          examples: [
            {
              code: 'const cache = { a: 1, b: 2 };\nconst alias = cache;\nfor (const k of Object.keys(cache)) delete cache[k];\n[cache, alias, cache === alias]',
              output: '[{}, {}, true]',
              note: 'Both cache and alias now see {}!',
            },
            {
              code: 'const empty = {};\nfor (const k of Object.keys(empty)) delete empty[k];\nempty',
              output: '{}',
              note: 'Safe no-op on already-empty objects',
            },
            {
              code: 'const sym = Symbol("s");\nconst o = { a: 1, [sym]: 2 };\nfor (const k of Reflect.ownKeys(o)) delete o[k];\nReflect.ownKeys(o)',
              output: '[]',
              note: 'Reflect.ownKeys wipes Symbol keys too',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Why reassigning obj = {} is NOT the same as clearing in place',
          code: 'let store = { count: 5 };\nconst watcher = store;\nstore = {};\n[store, watcher]',
          output: '[{}, { count: 5 }]',
        },
      ],
      gotchas: [
        'Reassigning obj = {} only points that single variable at a new object — any other variable, closure, or module export still holding the old reference keeps all the old keys! Plus const bindings cannot be reassigned at all.',
        'If any own property is non-configurable (e.g. on a sealed or frozen object), delete obj[k] throws a TypeError in strict mode.',
      ],
    },
  ],

  python: [
    {
      id: 'pop',
      name: 'd.pop()',
      syntax: 'd.pop(key)\nd.pop(key, default)',
      summary:
        'Removes key from the dictionary in place and returns its corresponding value in one atomic step. If key is missing, it returns default when supplied — or raises KeyError when default is omitted.',
      returns:
        'The removed key’s value (or default if key was absent). MUTATES d in place.',
      tip: 'JS plain objects have NO built-in pop() — in JS you must read const v = obj[k]; delete obj[k] in two steps!',
      equivalent: null,
      args: [
        {
          name: 'key',
          type: 'hashable',
          optional: false,
          desc: 'The dictionary key to look up and remove. Passing an unhashable type like a list raises TypeError.',
          examples: [
            {
              code: "d = {'name': 'Ada', 'role': 'admin'}\nval = d.pop('role')\n[val, d]",
              output: "['admin', {'name': 'Ada'}]",
              note: 'Removes key and returns its value',
            },
            {
              code: "{'a': 1}.pop('missing')",
              output: "KeyError: 'missing'",
              note: 'Raises KeyError when default is NOT given!',
            },
            {
              code: "{'a': 1}.pop([1, 2])",
              output: "TypeError: cannot use 'list' as a dict key (unhashable type: 'list')",
            },
          ],
        },
        {
          name: 'default',
          type: 'any',
          optional: true,
          desc: 'Fallback value returned when key is not in d (no error raised and d is unchanged). Unlike d.get(key), d.pop(key) does NOT default to None automatically — you must pass None explicitly!',
          examples: [
            {
              code: "d = {'a': 1}\n[d.pop('missing', None), d]",
              output: "[None, {'a': 1}]",
              note: 'Pass None explicitly for safe optional removal',
            },
            {
              code: "d = {'retries': 0}\nd.pop('retries', 3)",
              output: '0',
              note: 'Existing falsy value (0) is returned, not default',
            },
            {
              code: "d = {'a': 1}\nd.pop('b', 99)",
              output: '99',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Extract an option flag before forwarding **kwargs',
          code: "kwargs = {'timeout': 10, 'dry_run': True, 'retries': 2}\ndry = kwargs.pop('dry_run', False)\n[dry, kwargs]",
          output: "[True, {'timeout': 10, 'retries': 2}]",
        },
      ],
      gotchas: [
        'Beginner trap #1: unlike d.get(k) (which defaults to None), calling d.pop(k) with 1 argument raises KeyError on missing keys! Always write d.pop(k, None) when the key might not exist.',
        'Unlike list.pop() (which takes no arguments to pop the last item), dict.pop() ALWAYS requires at least 1 argument (key). Use d.popitem() to pop the last inserted pair.',
      ],
    },
    {
      id: 'popitem',
      name: 'd.popitem()',
      syntax: 'd.popitem()',
      summary:
        'Removes and returns the LAST inserted (key, value) pair as a 2-tuple in LIFO (last-in, first-out) order. Guaranteed LIFO since Python 3.7, when dictionary insertion ordering became part of the language spec.',
      returns:
        'A (key, value) tuple for the most recently inserted entry. Raises KeyError on an empty dict. MUTATES d in place.',
      tip: 'd.popitem() turns a Python dict into an O(1) LIFO stack of unique keys — JS plain objects have no equivalent method.',
      equivalent: null,
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Takes zero arguments. Passing a key or index raises TypeError; calling on an empty dict raises KeyError.',
          examples: [
            {
              code: "d = {'first': 1, 'second': 2, 'last': 3}\nitem = d.popitem()\n[item, d]",
              output: "[('last', 3), {'first': 1, 'second': 2}]",
              note: 'Pops the most recently inserted key-value tuple',
            },
            {
              code: '{}.popitem()',
              output: "KeyError: 'popitem(): dictionary is empty'",
            },
            {
              code: "{'a': 1}.popitem('a')",
              output: 'TypeError: dict.popitem() takes no arguments (1 given)',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Drain a task queue in LIFO order',
          code: "tasks = {'build': 1, 'test': 2, 'deploy': 3}\norder = []\nwhile tasks:\n    k, v = tasks.popitem()\n    order.append(k)\n[order, tasks]",
          output: "[['deploy', 'test', 'build'], {}]",
        },
      ],
      gotchas: [
        'Overwriting an existing key (d["first"] = 99) updates its value in place WITHOUT moving it to the end, so popitem() still pops whichever key was newly inserted last!',
        'Need FIFO (oldest first) instead of LIFO? Use collections.OrderedDict and call od.popitem(last=False).',
      ],
    },
    {
      id: 'del-key',
      name: 'del d[key]',
      syntax: 'del d[key]',
      summary:
        'Python’s del statement deletes key and its value from d in place without returning anything. If key is not present in d, Python immediately raises a KeyError.',
      returns:
        'Nothing — del is a statement, not an expression (you cannot assign x = del d[k]). MUTATES d in place.',
      tip: 'del d[k] ≈ JS delete obj[k] — but del is a statement that raises KeyError on missing keys, whereas JS delete is an expression returning true!',
      equivalent: { lang: 'js', id: 'delete', label: 'delete obj[key]' },
      args: [
        {
          name: 'd[key]',
          type: 'subscription target',
          optional: false,
          desc: 'Dictionary key lookup to delete. Raises KeyError if key is absent, or TypeError if key is unhashable. Be careful: writing del d (without brackets!) unbinds the variable d instead of emptying the dict!',
          examples: [
            {
              code: "d = {'a': 1, 'b': 2}\ndel d['a']\nd",
              output: "{'b': 2}",
            },
            {
              code: "d = {'a': 1}\ndel d['missing']",
              output: "KeyError: 'missing'",
              note: 'Missing key raises KeyError (use d.pop(k, None) if unsure)',
            },
            {
              code: "d = {'a': 1, 'b': 2, 'c': 3}\ndel d['a'], d['c']\nd",
              output: "{'b': 2}",
              note: 'Multiple targets can be deleted in one del statement',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Safe delete only if present (vs d.pop(k, None))',
          code: "user = {'name': 'Ada', 'temp_token': 'xyz'}\nif 'temp_token' in user:\n    del user['temp_token']\nuser",
          output: "{'name': 'Ada'}",
        },
      ],
      gotchas: [
        'del d (without [key]) does NOT clear the dictionary — it deletes the local variable name d while any other reference to that dict stays completely intact! Use d.clear() to empty a dict.',
        'Deleting keys from d while looping directly over for k in d: raises RuntimeError: dictionary changed size during iteration! Loop over list(d) or build a dict comprehension instead.',
      ],
    },
    {
      id: 'clear',
      name: 'd.clear()',
      syntax: 'd.clear()',
      summary:
        'Removes every key-value pair from the dictionary in place, leaving it empty ({}) while preserving the exact same dict object in memory so all references see the cleared state.',
      returns: 'None. MUTATES d in place.',
      tip: 'd.clear() empties in place; JS plain objects have no .clear() so JS must loop for (const k of Object.keys(obj)) delete obj[k] (though JS Map has map.clear()).',
      equivalent: { lang: 'js', id: 'clear-in-place', label: 'for (const k of Object.keys(obj)) delete obj[k]' },
      args: [
        {
          name: '(no arguments)',
          type: '—',
          optional: true,
          desc: 'Takes zero arguments and always returns None.',
          examples: [
            {
              code: "cache = {'x': 10, 'y': 20}\nresult = cache.clear()\n[result, cache]",
              output: '[None, {}]',
              note: 'Returns None and empties cache in place',
            },
            {
              code: "shared = {'a': 1}\nalias = shared\nshared.clear()\n[shared, alias, shared is alias]",
              output: '[{}, {}, True]',
              note: 'Every alias sees the emptied dict!',
            },
            {
              code: '{}.clear()',
              output: 'None',
              note: 'Safe no-op on an empty dict',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'd.clear() vs d = {} when references are shared',
          code: "a = {'k': 1}\nb = a\na = {}  # rebinds 'a' to a brand-new dict!\n[a, b]",
          output: "[{}, {'k': 1}]",
        },
      ],
      gotchas: [
        'Writing d = d.clear() sets d to None because clear() mutates in place and returns None!',
        'd = {} only rebinds the local variable d to a new dict — use d.clear() whenever other functions, classes, or closures hold a reference to d.',
      ],
    },
    {
      id: 'comp-filter',
      name: '{k: v for k, v in d.items() if ...}',
      syntax: '{k: v for k, v in d.items() if condition}',
      summary:
        'A dictionary comprehension with an if clause builds a brand-new dict containing only the key-value pairs that pass your test. It is Python’s cleanest, fastest non-mutating way to omit one key, a set of keys, or entries matching any rule.',
      returns:
        'A NEW dict containing the kept pairs in original insertion order. Does NOT mutate d.',
      tip: '{k: v for k, v in d.items() if ...} ≈ JS Object.fromEntries(Object.entries(obj).filter(...)) (or const { k, ...rest } = obj for one key).',
      equivalent: { lang: 'js', id: 'entries-filter', label: 'Object.fromEntries(Object.entries(obj).filter(...))' },
      args: [
        {
          name: 'd.items()',
          type: 'dict_items view',
          optional: false,
          desc: 'Iterates over (key, value) pairs of the source dictionary without mutating it — completely avoiding RuntimeError from mutating during iteration.',
          examples: [
            {
              code: "user = {'id': 1, 'name': 'Ada', 'password': 'secret'}\n{k: v for k, v in user.items() if k != 'password'}",
              output: "{'id': 1, 'name': 'Ada'}",
              note: 'Non-mutating single-key omit',
            },
            {
              code: "raw = {'a': 1, 'b': None, 'c': 0, 'd': None}\n{k: v for k, v in raw.items() if v is not None}",
              output: "{'a': 1, 'c': 0}",
              note: 'Drop None values while keeping falsy 0',
            },
          ],
        },
        {
          name: 'if condition',
          type: 'boolean expression',
          optional: false,
          desc: 'Filter expression evaluated for every (k, v) pair; pairs where condition is truthy are included in the new dict.',
          examples: [
            {
              code: "drop = {'password', 'ssn'}\nform = {'name': 'Ada', 'password': '123', 'ssn': '999'}\n{k: v for k, v in form.items() if k not in drop}",
              output: "{'name': 'Ada'}",
              note: 'O(1) set lookup per key to drop multiple keys',
            },
            {
              code: "scores = {'eva': 92, 'sam': 45, 'kai': 78}\n{k: v for k, v in scores.items() if v >= 60}",
              output: "{'eva': 92, 'kai': 78}",
              note: 'Filter by value threshold',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Strip private underscore-prefixed keys',
          code: "payload = {'id': 7, '_internal': True, 'title': 'Docs', '_etag': 'abc'}\n{k: v for k, v in payload.items() if not k.startswith('_')}",
          output: "{'id': 7, 'title': 'Docs'}",
        },
      ],
      gotchas: [
        'Use if v is not None rather than if v when stripping nulls — writing if v accidentally deletes legitimate falsy values like 0, False, "", and []!',
        'Like JS rest/fromEntries, comprehension filtering makes a SHALLOW copy: nested lists or dicts inside values still point to the same objects.',
      ],
    },
  ],
};
