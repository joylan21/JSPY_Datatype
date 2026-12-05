// JavaScript Object vs Python dict — key ordering rules & sorting

export default {
  js: [
    {
      id: 'key-order-rules',
      name: 'JS Object key order rules',
      syntax:
        '// OwnPropertyKeys order (ES2015+):\n// 1. Array-index integer keys ("0", "1", "2", …) → ASCENDING numeric order!\n// 2. Other string keys ("b", "a", "-1", "01", "1.5") → insertion order\n// 3. Symbol keys → insertion order',
      summary:
        'Unlike Python dicts (which preserve pure insertion order for ALL keys), JavaScript plain objects split own keys into three buckets! Non-negative canonical integer keys ("0" up to "4294967294") ALWAYS jump to the front in ascending numeric order, followed by all other string keys in insertion order, followed by Symbols.',
      returns:
        'Applies automatically to Object.keys(), Object.values(), Object.entries(), JSON.stringify(), Reflect.ownKeys(), and for...in (ES2020+).',
      tip: 'BIGGEST JS vs PYTHON SURPRISE: JS { 2: "b", 1: "a" } iterates as "1" then "2", whereas Python {2: "b", 1: "a"} stays 2 then 1!',
      equivalent: { lang: 'python', id: 'insertion-order', label: 'Insertion order (Python 3.7+)' },
      args: [
        {
          name: 'integer-index keys ("0" .. "4294967294")',
          type: 'canonical non-negative integer string',
          optional: true,
          desc: 'Any key whose string form round-trips to an integer n with 0 ≤ n < 2³² - 1 (no leading zeros like "01", no sign like "+1" or "-1", no decimals like "1.5") is hoisted BEFORE all other keys and sorted numerically!',
          examples: [
            {
              code: 'Object.keys({ b: 1, 10: 2, a: 3, 2: 4 })',
              output: "['2', '10', 'b', 'a']",
              note: 'CRITICAL GOTCHA: "2" and "10" jump ahead of "b" and sort numerically (2 before 10)!',
            },
            {
              code: 'Object.keys({ "02": "padded", "-1": "neg", "1.5": "dec", "1": "int" })',
              output: "['1', '02', '-1', '1.5']",
              note: '"02", "-1", and "1.5" are NOT canonical array indexes — they stay in insertion order after "1"!',
            },
            {
              code: 'JSON.stringify({ z: 1, 2: "two", 1: "one", a: 2 })',
              output: '\'{"1":"one","2":"two","z":1,"a":2}\'',
              note: 'JSON.stringify() follows the exact same integer-first rule!',
            },
          ],
        },
        {
          name: 'string & Symbol keys',
          type: 'string | symbol',
          optional: true,
          desc: 'Non-index string keys keep exact insertion order. Updating an existing key\'s value keeps its slot; deleting and re-adding moves a string key to the end (though integer keys still snap back to numeric order).',
          examples: [
            {
              code: 'const obj = { first: 1, second: 2, third: 3 };\nobj.first = 99;\nObject.keys(obj)',
              output: "['first', 'second', 'third']",
              note: 'Updating an existing key keeps its original position',
            },
            {
              code: 'const obj = { first: 1, second: 2 };\ndelete obj.first;\nobj.first = 1;\nObject.keys(obj)',
              output: "['second', 'first']",
              note: 'delete + re-insert moves a non-integer string key to the end',
            },
            {
              code: 'const s = Symbol("s");\nReflect.ownKeys({ [s]: 1, b: 2, 1: 3 })',
              output: "['1', 'b', Symbol(s)]",
              note: 'Full 3-tier order: integer index → string → Symbol',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Why API responses keyed by numeric IDs lose server sort order in JS',
          code: '// Server sends users sorted by top score: ID 42 first, ID 7 second\nconst parsed = JSON.parse(\'{"42":{"score":99},"7":{"score":80}}\');\nObject.keys(parsed)',
          output: "['7', '42']",
        },
      ],
      gotchas: [
        'JSON.parse() on an object with numeric ID keys like {"42": ..., "7": ...} IMMEDIATELY loses the server\'s key order because JS reorders "7" before "42"! Send an array of objects or prefix keys (like "id_42") if order matters.',
        '2³² - 1 ("4294967295") is NOT treated as an array index, whereas "4294967294" IS — a subtle boundary defined by the ECMAScript spec.',
        'Use new Map() whenever you need guaranteed insertion order for numeric or numeric-string keys.',
      ],
    },
    {
      id: 'sort-by-key',
      name: 'Sort object by key',
      syntax:
        'Object.fromEntries(\n  Object.entries(obj).sort(([a], [b]) => a.localeCompare(b))\n)',
      summary:
        'Sorts an object\'s [key, value] pairs alphabetically by key and rebuilds a new plain object. Works cleanly for regular string keys, making config snapshots, query-string signing, and diffs deterministic.',
      returns:
        'A NEW plain object with entries inserted in sorted key order. Does NOT mutate obj.',
      tip: 'Object.fromEntries(Object.entries(obj).sort(([a], [b]) => a.localeCompare(b))) ≈ Python dict(sorted(d.items())).',
      equivalent: { lang: 'python', id: 'sort-by-key', label: 'dict(sorted(d.items()))' },
      args: [
        {
          name: 'compareFn([keyA], [keyB])',
          type: 'function → number',
          optional: false,
          desc: 'Comparator comparing two key strings. Return < 0 if keyA comes first, > 0 if keyB comes first, or 0 if equal. Swap a and b for descending order.',
          examples: [
            {
              code: 'const scores = { charlie: 30, alice: 10, bob: 20 };\nObject.fromEntries(\n  Object.entries(scores).sort(([a], [b]) => a.localeCompare(b))\n)',
              output: '{ alice: 10, bob: 20, charlie: 30 }',
              note: 'Ascending alphabetical key order',
            },
            {
              code: 'const scores = { charlie: 30, alice: 10, bob: 20 };\nObject.fromEntries(\n  Object.entries(scores).sort(([a], [b]) => b.localeCompare(a))\n)',
              output: '{ charlie: 30, bob: 20, alice: 10 }',
              note: 'Descending alphabetical key order (b.localeCompare(a))',
            },
            {
              code: 'const files = { item10: "x", item2: "y", item1: "z" };\nObject.fromEntries(\n  Object.entries(files).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))\n)',
              output: "{ item1: 'z', item2: 'y', item10: 'x' }",
              note: '{ numeric: true } gives natural human sort (item2 before item10)!',
            },
            {
              code: 'Object.fromEntries(\n  Object.entries({ 1: "a", 2: "b" }).sort(([a], [b]) => b - a)\n)',
              output: "{ '1': 'a', '2': 'b' }",
              note: 'TRAP: descending sort on integer keys gets undone by Object.fromEntries()!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Strict ASCII / code-unit sort (locale-independent, like Python str <)',
          code: 'const env = { ZOO: "1", app: "2", API: "3" };\nObject.fromEntries(\n  Object.entries(env).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))\n)',
          output: "{ API: '3', ZOO: '1', app: '2' }",
        },
      ],
      gotchas: [
        'a.localeCompare(b) is locale-aware (often grouping "a" and "A" together), whereas Python\'s sorted() uses strict code-point order ("Z" < "a"). Use (a < b ? -1 : a > b ? 1 : 0) when matching Python/ASCII byte order.',
        'If keys are non-negative integers ("0", "1", "2"), rebuilding a plain object with Object.fromEntries() ALWAYS forces them back into ascending numeric order — keep the sorted array or wrap in new Map() for descending numeric keys!',
      ],
    },
    {
      id: 'sort-by-value',
      name: 'Sort entries by value',
      syntax:
        '// Keep as sorted [key, value] array (safest for ANY key type):\nObject.entries(obj).sort(([, a], [, b]) => a - b)\n\n// Rebuild plain object (ONLY safe when keys are non-integer strings!):\nObject.fromEntries(Object.entries(obj).sort(([, a], [, b]) => b - a))',
      summary:
        'Sorts an object\'s [key, value] pairs by their values (for leaderboards, top-N counts, or price rankings). Keep the result as an array of [key, value] pairs or a Map if the keys might be numeric strings — because Object.fromEntries() will silently re-sort integer keys!',
      returns:
        'Object.entries(obj).sort(...) returns a NEW sorted array of [key, value] pairs (or wrap in Object.fromEntries / new Map). Does NOT mutate obj.',
      tip: 'Object.entries(obj).sort(([, a], [, b]) => a - b) ≈ Python sorted(d.items(), key=lambda kv: kv[1]). Watch out when wrapping integer keys in Object.fromEntries()!',
      equivalent: { lang: 'python', id: 'sort-by-value', label: 'dict(sorted(d.items(), key=...))' },
      args: [
        {
          name: 'compareFn([, valA], [, valB])',
          type: 'function → number',
          optional: false,
          desc: 'Use a - b for ascending numbers, b - a for descending numbers, or valA.localeCompare(valB) for string values.',
          examples: [
            {
              code: 'const scores = { bob: 70, ada: 98, cal: 85 };\nObject.fromEntries(\n  Object.entries(scores).sort(([, a], [, b]) => b - a)\n)',
              output: '{ ada: 98, cal: 85, bob: 70 }',
              note: 'Descending leaderboard (safe because keys are non-integer names)',
            },
            {
              code: 'const byId = { 101: 50, 102: 99, 103: 75 };\nObject.entries(byId).sort(([, a], [, b]) => b - a)',
              output: "[['102', 99], ['103', 75], ['101', 50]]",
              note: 'Keeping as [key, value] array preserves exact value-sorted order!',
            },
            {
              code: 'const byId = { 101: 50, 102: 99, 103: 75 };\nObject.fromEntries(Object.entries(byId).sort(([, a], [, b]) => b - a))',
              output: "{ '101': 50, '102': 99, '103': 75 }",
              note: 'CRITICAL TRAP: Object.fromEntries() threw away your value sort because keys are integers!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Sort by value descending, breaking ties alphabetically by key',
          code: 'const pts = { charlie: 50, alice: 90, bob: 90 };\nObject.fromEntries(\n  Object.entries(pts).sort(([ka, va], [kb, vb]) => vb - va || ka.localeCompare(kb))\n)',
          output: '{ alice: 90, bob: 90, charlie: 50 }',
        },
        {
          title: 'Top 2 entries by value',
          code: 'const views = { home: 500, about: 120, docs: 340 };\nObject.entries(views)\n  .sort(([, a], [, b]) => b - a)\n  .slice(0, 2)',
          output: "[['home', 500], ['docs', 340]]",
        },
      ],
      gotchas: [
        'NEVER Omit the comparator on numeric values: Object.entries(obj).sort() converts each [k, v] pair to a string like "bob,70" and sorts alphabetically!',
        'Rebuilding with Object.fromEntries() on integer-like keys ("1", "2", "101") ALWAYS snaps keys back to ascending key order — keep the sorted array or pass it to new Map(...) instead.',
        'Since ES2019, Array.prototype.sort() is guaranteed to be STABLE (equal values keep their relative order).',
      ],
    },
    {
      id: 'map-ordered',
      name: 'new Map() (pure order)',
      syntax:
        'const map = new Map([[2, "b"], [1, "a"]]);\nconst sortedMap = new Map(\n  Object.entries(obj).sort(([, a], [, b]) => b - a)\n);',
      summary:
        'JavaScript\'s built-in Map guarantees 100% pure insertion order for ANY key type — numbers, numeric strings, booleans, objects, or functions — without plain Object\'s integer-key reordering quirk. It is the closest behavioral match to a modern Python dict!',
      returns:
        'A new Map instance iterating [key, value] entries in exact insertion/sorted order.',
      tip: 'JS new Map() behaves far more like a Python dict than {} does: pure insertion order, real non-string keys, map.size ≈ len(d), and direct for (const [k, v] of map) iteration!',
      equivalent: { lang: 'python', id: 'ordered-dict', label: 'dict / OrderedDict' },
      args: [
        {
          name: 'iterable',
          type: 'Iterable<[key, value]>',
          optional: true,
          desc: 'Optional iterable of [key, value] pairs (such as an array literal or sorted Object.entries(obj)) added in exact sequence.',
          examples: [
            {
              code: 'const m = new Map([[2, "two"], [1, "one"], ["0", "zero"]]);\n[...m.keys()]',
              output: "[2, 1, '0']",
              note: 'Exact insertion order AND real number vs string key types preserved!',
            },
            {
              code: 'const byId = { 101: 50, 102: 99, 103: 75 };\nconst ranked = new Map(Object.entries(byId).sort(([, a], [, b]) => b - a));\n[...ranked.entries()]',
              output: "[['102', 99], ['103', 75], ['101', 50]]",
              note: 'Preserves value-sorted order even for numeric-string keys!',
            },
            {
              code: 'const m = new Map([["a", 1], ["b", 2], ["c", 3]]);\nconst val = m.get("a");\nm.delete("a");\nm.set("a", val);\n[...m.keys()]',
              output: "['b', 'c', 'a']",
              note: 'Move any key (even integers!) to the end via delete + set',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Direct for...of iteration (just like Python dict.items())',
          code: 'const roles = new Map([[10, "admin"], [2, "user"]]);\nconst out = [];\nfor (const [id, role] of roles) out.push(`${id}:${role}`);\nout',
          output: "['10:admin', '2:user']",
        },
      ],
      gotchas: [
        'JSON.stringify(new Map([["a", 1]])) produces "{}"! Convert with Object.fromEntries(map) or [...map] before serializing to JSON.',
        'Do NOT use bracket syntax map["a"] = 1 on a Map — that sets a plain object property invisible to map.get(), map.size, and iteration! Always use map.set(k, v) and map.get(k).',
      ],
    },
  ],

  python: [
    {
      id: 'insertion-order',
      name: 'Insertion order (Python 3.7+)',
      syntax:
        "d = {2: 'b', 1: 'a', 'z': 0}\nlist(d.keys())   # [2, 1, 'z'] — exact insertion order!",
      summary:
        'Since Python 3.7, preserving exact key insertion order is an official Python language guarantee for every built-in dict — EVEN for integer keys like {2: "b", 1: "a"}! Updating an existing key\'s value leaves its position unchanged; deleting and re-inserting puts it at the end.',
      returns:
        'All dict views (d, d.keys(), d.values(), d.items(), list(d)) yield items in exact insertion order.',
      tip: 'Python {2: "b", 1: "a"} keeps [2, 1], whereas JS { 2: "b", 1: "a" } silently reorders integer keys to ["1", "2"]!',
      equivalent: { lang: 'js', id: 'key-order-rules', label: 'JS key order rules' },
      args: [
        {
          name: 'd',
          type: 'dict',
          optional: false,
          desc: 'Any standard Python dictionary. Keys of any hashable type (int, str, tuple) stay in the exact sequence they were first inserted.',
          examples: [
            {
              code: "d = {2: 'two', 10: 'ten', 1: 'one', 'b': 'bee', 'a': 'ay'}\nlist(d.keys())",
              output: "[2, 10, 1, 'b', 'a']",
              note: 'Integer keys are NEVER auto-sorted to the front in Python!',
            },
            {
              code: "d = {'first': 1, 'second': 2, 'third': 3}\nd['first'] = 99\nlist(d.items())",
              output: "[('first', 99), ('second', 2), ('third', 3)]",
              note: 'Overwriting an existing key keeps its original slot',
            },
            {
              code: "d = {'first': 1, 'second': 2}\ndel d['first']\nd['first'] = 1\nlist(d.keys())",
              output: "['second', 'first']",
              note: 'Deleting and re-inserting places the key at the end',
            },
            {
              code: "{'a': 1, 'b': 2} == {'b': 2, 'a': 1}",
              output: 'True',
              note: 'Plain dict == ignores key order (unlike collections.OrderedDict)!',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Deduplicate a list while preserving first-seen order',
          code: 'nums = [3, 1, 2, 3, 1, 4]\nlist(dict.fromkeys(nums))',
          output: '[3, 1, 2, 4]',
        },
      ],
      gotchas: [
        'Even though dict preserves insertion order, plain dict equality (d1 == d2) is ORDER-INSENSITIVE: {"a": 1, "b": 2} == {"b": 2, "a": 1} evaluates to True! Compare list(d1.items()) == list(d2.items()) or use OrderedDict if order must match.',
        'Dicts still do NOT support numeric index slicing like d[0] (which looks up the key 0, raising KeyError if 0 isn\'t a key!). Use next(iter(d)) for the first key.',
      ],
    },
    {
      id: 'sort-by-key',
      name: 'dict(sorted(d.items()))',
      syntax:
        'dict(sorted(d.items()))\ndict(sorted(d.items(), reverse=True))\ndict(sorted(d.items(), key=lambda kv: kv[0].lower()))',
      summary:
        'Sorts a dictionary\'s (key, value) tuples by key and wraps the result back into a brand-new dict. Because Python 3.7+ dicts preserve insertion order, the new dict permanently remembers the sorted key order — even for integer keys!',
      returns:
        'A NEW dict whose entries are ordered by sorted keys. Does NOT mutate d.',
      tip: 'dict(sorted(d.items())) ≈ JS Object.fromEntries(Object.entries(obj).sort(([a], [b]) => a.localeCompare(b))), and works cleanly for descending integer keys too!',
      equivalent: { lang: 'js', id: 'sort-by-key', label: 'Object.fromEntries(...sort())' },
      args: [
        {
          name: 'd.items()',
          type: 'dict_items',
          optional: false,
          desc: 'Yields (key, value) tuples. By default Python compares tuples element-by-element, so sorting d.items() automatically sorts by key (and since keys are unique, never even needs to compare values!).',
          examples: [
            {
              code: "scores = {'charlie': 30, 'alice': 10, 'bob': 20}\ndict(sorted(scores.items()))",
              output: "{'alice': 10, 'bob': 20, 'charlie': 30}",
            },
            {
              code: "mixed = {1: 'a', 'b': 2}\ndict(sorted(mixed.items()))",
              output: "TypeError: '<' not supported between instances of 'str' and 'int'",
              note: 'TRAP: Python 3 refuses to compare mixed int and str keys without key=str!',
            },
          ],
        },
        {
          name: 'key',
          type: 'callable | None',
          optional: true,
          default: 'None',
          desc: 'Optional function taking each (key, value) tuple and returning a comparison key (for example lambda kv: kv[0].lower() for case-insensitive sort).',
          examples: [
            {
              code: "env = {'ZOO': 1, 'app': 2, 'API': 3}\ndict(sorted(env.items(), key=lambda kv: kv[0].lower()))",
              output: "{'API': 3, 'app': 2, 'ZOO': 1}",
              note: 'Case-insensitive alphabetical sort',
            },
            {
              code: "mixed = {10: 'ten', '2': 'two'}\ndict(sorted(mixed.items(), key=lambda kv: str(kv[0])))",
              output: "{10: 'ten', '2': 'two'}",
              note: 'Convert keys inside key= when key types are mixed',
            },
          ],
        },
        {
          name: 'reverse',
          type: 'bool',
          optional: true,
          default: 'False',
          desc: 'Set reverse=True for descending key order.',
          examples: [
            {
              code: "ranks = {1: 'bronze', 3: 'gold', 2: 'silver'}\ndict(sorted(ranks.items(), reverse=True))",
              output: "{3: 'gold', 2: 'silver', 1: 'bronze'}",
              note: 'Descending integer keys stay in {3, 2, 1} order (unlike plain JS objects!)',
            },
            {
              code: "dict(sorted({'a': 1, 'c': 3, 'b': 2}.items(), reverse=True))",
              output: "{'c': 3, 'b': 2, 'a': 1}",
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Pretty-print or serialize JSON with sorted keys automatically',
          code: "import json\njson.dumps({'z': 1, 'a': 2, 'm': 3}, sort_keys=True)",
          output: '\'{"a": 2, "m": 3, "z": 1}\'',
        },
      ],
      gotchas: [
        'Writing sorted(d) (without .items()) returns a sorted LIST OF KEYS ["alice", "bob", ...], NOT a dict — pass d.items() and wrap with dict(...)!',
        'Default string comparison is code-point order, so ALL uppercase letters ("Z" = 90) sort before lowercase letters ("a" = 97). Pass key=lambda kv: kv[0].lower() for case-insensitive order.',
      ],
    },
    {
      id: 'sort-by-value',
      name: 'dict(sorted(d.items(), key=...))',
      syntax:
        'dict(sorted(d.items(), key=lambda kv: kv[1]))\ndict(sorted(d.items(), key=lambda kv: kv[1], reverse=True))\nfrom operator import itemgetter\ndict(sorted(d.items(), key=itemgetter(1), reverse=True))',
      summary:
        'Sorts a dictionary\'s entries by their value (kv[1]) ascending or descending and returns a new dict in that exact order. Unlike JavaScript\'s Object.fromEntries(), Python preserves the value-sorted order even when the keys are integers!',
      returns:
        'A NEW dict ordered by value. Does NOT mutate d.',
      tip: 'dict(sorted(d.items(), key=lambda kv: kv[1], reverse=True)) ≈ JS Object.entries(obj).sort(([, a], [, b]) => b - a), and safely stays a dict even with int keys!',
      equivalent: { lang: 'js', id: 'sort-by-value', label: 'Object.entries(obj).sort()' },
      args: [
        {
          name: 'key=lambda kv: kv[1]',
          type: 'callable',
          optional: false,
          desc: 'Extracts the value (index 1 of each (key, value) tuple) as the sort key. Return a tuple like (-kv[1], kv[0]) for multi-criteria tie-breaking!',
          examples: [
            {
              code: "scores = {'bob': 70, 'ada': 98, 'cal': 85}\ndict(sorted(scores.items(), key=lambda kv: kv[1]))",
              output: "{'bob': 70, 'cal': 85, 'ada': 98}",
              note: 'Ascending by value',
            },
            {
              code: "by_id = {101: 50, 102: 99, 103: 75}\ndict(sorted(by_id.items(), key=lambda kv: kv[1], reverse=True))",
              output: '{102: 99, 103: 75, 101: 50}',
              note: 'Integer keys keep exact value-sorted order {102, 103, 101}!',
            },
            {
              code: "pts = {'charlie': 50, 'bob': 90, 'alice': 90}\ndict(sorted(pts.items(), key=lambda kv: (-kv[1], kv[0])))",
              output: "{'alice': 90, 'bob': 90, 'charlie': 50}",
              note: 'Score descending (-kv[1]), ties broken by name ascending (kv[0])!',
            },
            {
              code: "d = {'a': 10, 'b': None}\ndict(sorted(d.items(), key=lambda kv: kv[1]))",
              output: "TypeError: '<' not supported between instances of 'NoneType' and 'int'",
              note: 'Guard None values with key=lambda kv: (kv[1] is None, kv[1])',
            },
          ],
        },
        {
          name: 'reverse',
          type: 'bool',
          optional: true,
          default: 'False',
          desc: 'Set reverse=True to put highest values first.',
          examples: [
            {
              code: "from operator import itemgetter\nscores = {'bob': 70, 'ada': 98, 'cal': 85}\ndict(sorted(scores.items(), key=itemgetter(1), reverse=True))",
              output: "{'ada': 98, 'cal': 85, 'bob': 70}",
              note: 'operator.itemgetter(1) is a fast C-level alternative to lambda kv: kv[1]',
            },
            {
              code: "scores = {'bob': 70, 'ada': 98}\ndict(sorted(scores.items(), key=lambda kv: kv[1], reverse=False))",
              output: "{'bob': 70, 'ada': 98}",
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Sort safely when some values are None (push None to the end)',
          code: "times = {'run1': 12.4, 'run2': None, 'run3': 9.8}\ndict(sorted(times.items(), key=lambda kv: (kv[1] is None, kv[1])))",
          output: "{'run3': 9.8, 'run1': 12.4, 'run2': None}",
        },
      ],
      gotchas: [
        'Tempting mistake: sorted(d, key=d.get) returns a sorted LIST OF KEYS ["bob", "cal", "ada"], not a dict! Use dict(sorted(d.items(), key=lambda kv: kv[1])) when you want a dict back.',
        'Python\'s Timsort is guaranteed STABLE: entries with equal values keep their original insertion order.',
      ],
    },
    {
      id: 'move-key-end',
      name: 'd[k] = d.pop(k)',
      syntax:
        'd[key] = d.pop(key)   # moves existing key to the END in O(1)',
      summary:
        'Clever O(1) one-liner on a plain Python dict: d.pop(k) removes the key and returns its value, and d[k] = ... immediately re-inserts it at the very end! Great for simple LRU-style caches without importing OrderedDict.',
      returns:
        'Statement (mutates d IN PLACE, moving key to the last slot).',
      tip: 'd[k] = d.pop(k) ≈ JS map.set(k, map.get(k)) after map.delete(k) on a Map (plain JS objects cannot move integer keys to the end!).',
      equivalent: null,
      args: [
        {
          name: 'key',
          type: 'hashable',
          optional: false,
          desc: 'Existing key in d to relocate to the end. Raises KeyError if key is missing unless guarded.',
          examples: [
            {
              code: "tasks = {'a': 1, 'b': 2, 'c': 3}\ntasks['a'] = tasks.pop('a')\ntasks",
              output: "{'b': 2, 'c': 3, 'a': 1}",
              note: '"a" moves to the end in O(1)',
            },
            {
              code: "nums = {1: 'one', 2: 'two', 3: 'three'}\nnums[1] = nums.pop(1)\nlist(nums.items())",
              output: "[(2, 'two'), (3, 'three'), (1, 'one')]",
              note: 'Works even on integer keys!',
            },
            {
              code: "d = {'a': 1}\nd['missing'] = d.pop('missing')",
              output: "KeyError: 'missing'",
              note: 'pop(k) without default raises KeyError if k is absent',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Minimal LRU touch: move accessed key to most-recent end',
          code: "cache = {'u1': 'A', 'u2': 'B', 'u3': 'C'}\nif 'u1' in cache:\n    cache['u1'] = cache.pop('u1')\n# Evict oldest (first) key:\noldest = next(iter(cache))\ncache.pop(oldest)\ncache",
          output: "{'u3': 'C', 'u1': 'A'}",
        },
      ],
      gotchas: [
        'Do NOT write d[k] = d.pop(k, None) unless you actually want missing keys to be newly inserted with value None! Guard with if k in d: instead.',
        'Plain dict has no O(1) move-to-FRONT method — moving a key to the front requires rebuilding ({k: d.pop(k), **d} in O(n)) or using collections.OrderedDict.move_to_end(k, last=False).',
      ],
    },
    {
      id: 'ordered-dict',
      name: 'collections.OrderedDict',
      syntax:
        'from collections import OrderedDict\nod = OrderedDict(d)\nod.move_to_end(key, last=True)    # O(1) move to end (default)\nod.move_to_end(key, last=False)   # O(1) move to FRONT!\nod.popitem(last=False)            # O(1) pop FIRST (FIFO) item!',
      summary:
        'Although regular dicts preserve insertion order since Python 3.7, OrderedDict remains invaluable for three superpowers regular dicts lack: O(1) move_to_end(k, last=False) to move keys to the FRONT, O(1) popitem(last=False) from the front, and order-sensitive == equality!',
      returns:
        'OrderedDict() returns a new mutable dict subclass; move_to_end() returns None and mutates od IN PLACE.',
      tip: 'Reach for OrderedDict over plain dict whenever you need O(1) LRU/FIFO front-and-back reordering or order-sensitive == comparisons.',
      equivalent: { lang: 'js', id: 'map-ordered', label: 'new Map()' },
      args: [
        {
          name: 'key (in move_to_end)',
          type: 'hashable',
          optional: false,
          desc: 'Existing key to reposition in O(1) doubly-linked-list time. Raises KeyError if key does not exist.',
          examples: [
            {
              code: "from collections import OrderedDict\nod = OrderedDict([('a', 1), ('b', 2), ('c', 3)])\nod.move_to_end('a')\nlist(od.keys())",
              output: "['b', 'c', 'a']",
              note: 'Default last=True moves key to the right end',
            },
            {
              code: "from collections import OrderedDict\nod = OrderedDict([('a', 1), ('b', 2), ('c', 3)])\nod.move_to_end('z')",
              output: "KeyError: 'z'",
              note: 'Missing key raises KeyError',
            },
          ],
        },
        {
          name: 'last',
          type: 'bool',
          optional: true,
          default: 'True',
          desc: 'True moves (or pops in popitem) at the RIGHT/newest end; False moves (or pops) at the LEFT/oldest front in O(1)!',
          examples: [
            {
              code: "from collections import OrderedDict\nod = OrderedDict([('a', 1), ('b', 2), ('c', 3)])\nod.move_to_end('c', last=False)\nlist(od.keys())",
              output: "['c', 'a', 'b']",
              note: 'last=False moves key to the VERY FRONT in O(1)!',
            },
            {
              code: "from collections import OrderedDict\nod = OrderedDict([('first', 1), ('second', 2)])\nod.popitem(last=False)",
              output: "('first', 1)",
              note: 'popitem(last=False) pops oldest/first entry in O(1) (plain dict.popitem() only pops last!)',
            },
          ],
        },
      ],
      examples: [
        {
          title: 'Order-sensitive equality (OrderedDict vs plain dict)',
          code: "from collections import OrderedDict\nod1 = OrderedDict([('a', 1), ('b', 2)])\nod2 = OrderedDict([('b', 2), ('a', 1)])\n(od1 == od2, dict(od1) == dict(od2))",
          output: '(False, True)',
        },
      ],
      gotchas: [
        'Comparing two OrderedDicts checks BOTH entries AND order (od1 == od2 is False if order differs), whereas comparing an OrderedDict to a plain dict ignores order (od1 == {"b": 2, "a": 1} is True)!',
        'OrderedDict uses slightly more memory than plain dict because it maintains an internal doubly-linked list for O(1) front/back moves.',
      ],
    },
  ],
};
