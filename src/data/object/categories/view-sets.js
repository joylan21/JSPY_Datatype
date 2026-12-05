// Set-algebra operations directly on dictionary key & item views (&, |, -, ^, <=, <)
// JavaScript Objects (and Object.keys() arrays) have NO built-in set operators, so js is empty with jsEmptyNote.

export default {
  js: [],
  jsEmptyNote:
    'JavaScript Objects (and Object.keys() arrays) have NO built-in set-algebra operators (&, |, -, ^) on keys or entries. Use Array + Object.hasOwn() or ES2025 Set methods instead:\n' +
    '• Common keys (intersection) → Object.keys(a).filter(k => Object.hasOwn(b, k))   or ES2025: new Set(Object.keys(a)).intersection(new Set(Object.keys(b)))\n' +
    '• Keys only in a (difference) → Object.keys(a).filter(k => !Object.hasOwn(b, k))   or ES2025: new Set(Object.keys(a)).difference(new Set(Object.keys(b)))\n' +
    '• All unique keys (union) → [...new Set([...Object.keys(a), ...Object.keys(b)])]   or ES2025: new Set(Object.keys(a)).union(new Set(Object.keys(b)))\n' +
    '• Keys in a or b, not both (symmetric difference) → new Set(Object.keys(a)).symmetricDifference(new Set(Object.keys(b)))\n' +
    '• Common [key, value] pairs → Object.entries(a).filter(([k, v]) => Object.hasOwn(b, k) && Object.is(v, b[k]))\n' +
    '• Subset check (every key of a is in b) → Object.keys(a).every(k => Object.hasOwn(b, k))',
  python: [
    {
      id: 'view-intersection',
      name: 'd1.keys() & d2.keys()',
      syntax: 'd1.keys() & d2.keys()\nd1.items() & d2.items()\nd.keys() & iterable',
      summary:
        'Computes the set INTERSECTION directly on dict_keys (common keys) or dict_items (identical (key, value) pairs when values are hashable!) without converting to set() first. The other operand can even be any iterable such as a list or tuple.',
      returns: 'A NEW set containing keys (or (key, value) 2-tuples) present in BOTH operands. Does NOT mutate either dict.',
      tip: 'd1.keys() & d2.keys() ≈ JS Object.keys(a).filter(k => Object.hasOwn(b, k)) — built straight into Python dict views!',
      equivalent: null,
      args: [
        {
          name: 'd1.keys() / d1.items()',
          type: 'dict_keys | dict_items',
          optional: false,
          desc: 'dict_keys is ALWAYS set-like (keys are hashable). dict_items is set-like whenever all values in the dict are hashable (numbers, strings, tuples…).',
          examples: [
            { code: "a = {'x': 1, 'y': 2, 'z': 3}\nb = {'y': 20, 'z': 3, 'w': 4}\na.keys() & b.keys()", output: "{'y', 'z'}", note: 'Keys shared by both dicts' },
            { code: "a = {'x': 1, 'y': 2, 'z': 3}\nb = {'y': 20, 'z': 3, 'w': 4}\na.items() & b.items()", output: "{('z', 3)}", note: 'Entries where BOTH key AND value match!' },
            { code: "{'a': [1, 2]}.items() & {'a': [1, 2]}.items()", output: "TypeError: unhashable type: 'list'", note: 'dict_items & fails when values are mutable lists/dicts' },
          ],
        },
        {
          name: 'other',
          type: 'dict_keys | dict_items | Iterable',
          optional: false,
          desc: 'Another dict view, a set, OR any iterable (list, tuple, range) — unlike set & list (which raises TypeError), dict_keys & list works!',
          examples: [
            { code: "{'a': 1, 'b': 2, 'c': 3}.keys() & ['b', 'c', 'd']", output: "{'b', 'c'}", note: 'Works directly with a list on the right (or left)!' },
            { code: "{'a': 1} & {'a': 1}", output: "TypeError: unsupported operand type(s) for &: 'dict' and 'dict'", note: 'Call .keys() or .items() — bare dicts do not support &!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Build a sub-dict of only allowed keys',
          code: "raw = {'name': 'Ada', 'role': 'admin', 'debug': True}\nallowed = {'name', 'role'}\n{k: raw[k] for k in sorted(raw.keys() & allowed)}",
          output: "{'name': 'Ada', 'role': 'admin'}",
        },
      ],
      gotchas: [
        'Bare dicts do NOT support &: d1 & d2 raises TypeError — you MUST call d1.keys() & d2.keys() (or .items()).',
        'd.values() does NOT support set operations (& | - ^) because dictionary values can have duplicates and be unhashable.',
        'The result is a Python set, so original insertion order is NOT guaranteed when iterating the returned set.',
      ],
    },
    {
      id: 'view-union',
      name: 'd1.keys() | d2.keys()',
      syntax: 'd1.keys() | d2.keys()\nd1.items() | d2.items()\nd.keys() | iterable',
      summary:
        'Computes the set UNION of two dict views (or a dict view and any iterable), returning a set of every unique key (or unique (key, value) pair) found in either side.',
      returns: 'A NEW set of all unique keys (or (key, value) tuples). Does NOT mutate either dict.',
      tip: 'Do not confuse d1.keys() | d2.keys() (returns a set of keys) with d1 | d2 (PEP 584 dict merge, which returns a merged dict!).',
      equivalent: null,
      args: [
        {
          name: 'd1.keys() / d1.items(), other',
          type: '(dict_keys | dict_items, Iterable)',
          optional: false,
          desc: 'Combines all unique elements from the view and other iterable into a new set.',
          examples: [
            { code: "{'a': 1, 'b': 2}.keys() | {'b': 99, 'c': 3}.keys()", output: "{'a', 'b', 'c'}" },
            { code: "{'a': 1}.items() | {'a': 2}.items()", output: "{('a', 1), ('a', 2)}", note: 'Different values for "a" are distinct 2-tuples in a set!' },
            { code: "{'a': 1}.keys() | ['b', 'c']", output: "{'a', 'b', 'c'}", note: 'Accepts any iterable of hashable items' },
            { code: "{'a': [1]}.items() | {'b': [2]}.items()", output: "TypeError: unhashable type: 'list'" },
          ],
        },
      ],
      examples: [
        {
          title: 'Compare key-view union (set) vs dict merge | (dict)',
          code: "d1, d2 = {'a': 1}, {'b': 2}\n(type(d1.keys() | d2.keys()).__name__, d1 | d2)",
          output: "('set', {'a': 1, 'b': 2})",
        },
      ],
      gotchas: [
        'd1 | d2 is VALID in Python 3.9+, so forgetting .keys() will NOT raise an error — it silently builds a merged dict instead of a set of keys!',
        'On .items(), if both dicts share a key with DIFFERENT hashable values ({"a": 1} and {"a": 2}), the union set contains BOTH tuples {("a", 1), ("a", 2)}.',
      ],
    },
    {
      id: 'view-difference',
      name: 'd1.keys() - d2.keys()',
      syntax: 'd1.keys() - d2.keys()\nd1.items() - d2.items()\nd.keys() - iterable',
      summary:
        'Computes the asymmetric set DIFFERENCE: returns every key (or (key, value) pair) present in the left view that is absent from the right view or iterable. Ideal for spotting missing required fields, removed keys, or modified entries.',
      returns: 'A NEW set of keys (or (key, value) tuples) in the left operand but NOT in the right. Does NOT mutate either dict.',
      tip: 'required - payload.keys() is the cleanest one-liner in Python to find missing config/API keys!',
      equivalent: null,
      args: [
        {
          name: 'left, right',
          type: '(dict_keys | dict_items, Iterable)',
          optional: false,
          desc: 'Order matters! a.keys() - b.keys() gives keys exclusive to a, while b.keys() - a.keys() gives keys exclusive to b. Even list - d.keys() works!',
          examples: [
            { code: "old = {'a': 1, 'b': 2, 'c': 3}\nnew = {'b': 2, 'c': 99, 'd': 4}\nold.keys() - new.keys()", output: "{'a'}", note: 'Keys removed in new' },
            { code: "old = {'a': 1, 'b': 2, 'c': 3}\nnew = {'b': 2, 'c': 99, 'd': 4}\nnew.items() - old.items()", output: "{('c', 99), ('d', 4)}", note: 'Added OR modified (key, value) entries!' },
            { code: "['id', 'email', 'age'] - {'id': 1, 'email': 'a@b.c'}.keys()", output: "{'age'}", note: 'Even list - d.keys() works via __rsub__!' },
            { code: "{'a': 1, 'b': 2} - {'b': 2}", output: "TypeError: unsupported operand type(s) for -: 'dict' and 'dict'", note: 'Bare dicts do NOT support subtraction — use .keys()!' },
          ],
        },
      ],
      examples: [
        {
          title: 'Copy a dict excluding sensitive keys (sorted for deterministic order)',
          code: "user = {'id': 7, 'name': 'Ada', 'password': 'secret', 'token': 'xyz'}\n{k: user[k] for k in sorted(user.keys() - {'password', 'token'})}",
          output: "{'id': 7, 'name': 'Ada'}",
        },
      ],
      gotchas: [
        'Unlike |, bare dicts do NOT support - (d1 - d2 raises TypeError) — always subtract views or build a dict comprehension {k: v for k, v in d1.items() if k not in d2}.',
        'Iterating user.keys() - {...} iterates a set, so key order in a resulting dict comprehension follows set hash layout rather than user\'s original insertion order (use if k not in {...} if order matters).',
      ],
    },
    {
      id: 'view-symdiff-subset',
      name: 'd1.keys() ^ d2.keys() / <=',
      syntax: 'd1.keys() ^ d2.keys()\nd1.items() ^ d2.items()\nd1.keys() <= d2.keys()\nd1.keys() < d2.keys()\nd1.keys().isdisjoint(other)',
      summary:
        'Symmetric difference (^) returns keys (or items) present in EITHER dict but NOT both, while <=, <, >=, > and .isdisjoint() test subset, strict subset, superset, and zero-overlap relationships directly on dict views.',
      returns: '^ returns a NEW set; <=, <, >=, >, and .isdisjoint() return a bool (True/False). Does NOT mutate either dict.',
      tip: 'While d1 <= d2 raises TypeError on dicts, d1.keys() <= d2.keys() and d1.items() <= d2.items() work like set subset checks!',
      equivalent: null,
      args: [
        {
          name: 'd1.keys() ^ other (symmetric difference)',
          type: 'dict_keys | dict_items | Iterable',
          optional: false,
          desc: 'Elements in left OR right, excluding anything shared by both.',
          examples: [
            { code: "{'a': 1, 'b': 2}.keys() ^ {'b': 2, 'c': 3}.keys()", output: "{'a', 'c'}", note: 'Keys that differ between the two dicts' },
            { code: "{'a': 1, 'b': 2}.items() ^ {'a': 1, 'b': 99}.items()", output: "{('b', 2), ('b', 99)}", note: 'Pinpoints mismatched key-value pairs' },
          ],
        },
        {
          name: 'd1.keys() <= d2.keys() / .isdisjoint()',
          type: 'dict_keys | dict_items | set',
          optional: false,
          desc: '<= tests subset (every element of left is in right); < tests proper subset (subset AND strictly smaller); .isdisjoint(other) returns True when two views share zero elements.',
          examples: [
            { code: "{'a': 1, 'b': 2}.keys() <= {'a': 10, 'b': 20, 'c': 30}.keys()", output: 'True', note: 'Subset check on keys' },
            { code: "{'a': 1}.items() <= {'a': 1, 'b': 2}.items()", output: 'True', note: 'Sub-dictionary check (both keys AND values match!)' },
            { code: "{'a': 1}.keys() < {'a': 1}.keys()", output: 'False', note: 'Strict subset (<) is False when key sets are equal' },
            { code: "{'a': 1}.keys().isdisjoint(['x', 'y'])", output: 'True', note: 'Fast O(min(len)) check for zero shared keys' },
          ],
        },
      ],
      examples: [
        {
          title: 'Validate required AND forbid unknown keys in one check',
          code: "required = {'host', 'port'}\nallowed = {'host', 'port', 'timeout'}\ncfg = {'host': 'db.local', 'port': 5432}\nrequired <= cfg.keys() <= allowed",
          output: 'True',
        },
      ],
      gotchas: [
        'Comparison operators <=, <, >=, > on dict_keys require another set or dict view (not a plain list): d.keys() <= ["a", "b"] raises TypeError! Use set(["a", "b"]) or {"a", "b"}.',
        '.isdisjoint(other) IS more permissive than <= and accepts any iterable (list, tuple, set, generator).',
      ],
    },
  ],
};
