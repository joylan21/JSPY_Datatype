// Freezing & Locking an array / list in place
// Python lists have NO built-in way to freeze or lock a list — py list is empty with pyEmptyNote.

export default {
  js: [
    {
      id: 'object-freeze',
      name: 'Object.freeze()',
      syntax: 'Object.freeze(arr)',
      summary:
        'Locks an array completely (shallowly): you cannot push, pop, sort in place, delete, or reassign any index. Non-mutating methods like map(), slice(), and toSorted() still work.',
      returns: 'The SAME array, now frozen in place.',
      tip: 'Python cannot freeze a list — convert to tuple(lst) instead!',
      equivalent: null,
      args: [
        {
          name: 'arr',
          type: 'Array',
          optional: false,
          desc: 'The array to freeze in place. Pass [...arr] if you want a frozen copy without locking the original.',
          examples: [
            { code: 'const a = Object.freeze([1, 2, 3]);\nObject.isFrozen(a);', output: 'true' },
            { code: "'use strict';\nconst a = Object.freeze([1, 2]);\na.push(3);", output: 'TypeError: Cannot add property 2, object is not extensible' },
            { code: "'use strict';\nconst a = Object.freeze([1, 2]);\na[0] = 99;", output: "TypeError: Cannot assign to read only property '0' of object '[object Array]'" },
            { code: 'const a = Object.freeze([[1], [2]]);\na[0].push(99);\na;', output: '[[1, 99], [2]]', note: 'Shallow only — nested arrays are still mutable' },
          ],
        },
      ],
      examples: [
        { title: 'Non-mutating methods still work', code: 'const a = Object.freeze([3, 1, 2]);\na.toSorted();', output: '[1, 2, 3]' },
      ],
      gotchas: [
        'In non-strict mode (outside ES modules), assignments like a[0] = 99 fail SILENTLY instead of throwing TypeError.',
        'Shallow only: use a recursive deepFreeze helper if nested arrays/objects must also be locked.',
      ],
    },
    {
      id: 'object-seal',
      name: 'Object.seal()',
      syntax: 'Object.seal(arr)',
      summary:
        'Fixes the LENGTH of an array: you cannot add or remove elements (push/pop/splice throw), but you CAN still reassign existing elements (arr[i] = newVal) and sort/reverse in place!',
      returns: 'The SAME array, now sealed in place.',
      tip: 'Think "fixed-size mutable array" — Python has no list equivalent (Closest is array.array or bytearray for fixed-type buffers, or a custom class).',
      equivalent: null,
      args: [
        {
          name: 'arr',
          type: 'Array',
          optional: false,
          desc: 'The array whose length and element descriptors are locked while values remain writable.',
          examples: [
            { code: 'const a = Object.seal([10, 20]);\na[0] = 99;\na;', output: '[99, 20]', note: 'Updating existing slots still works!' },
            { code: 'const a = Object.seal([3, 1, 2]);\na.sort();', output: '[1, 2, 3]', note: 'In-place sort/reverse still works!' },
            { code: "'use strict';\nconst a = Object.seal([10, 20]);\na.push(30);", output: 'TypeError: Cannot add property 2, object is not extensible' },
            { code: "'use strict';\nconst a = Object.seal([10, 20]);\na.pop();", output: "TypeError: Cannot delete property '1' of [object Array]" },
          ],
        },
      ],
      examples: [],
      gotchas: ['Once sealed, an array cannot be unsealed — copy it with [...arr] to get a normal array again.'],
    },
    {
      id: 'prevent-extensions',
      name: 'Object.preventExtensions()',
      syntax: 'Object.preventExtensions(arr)',
      summary:
        'Stops new items from being added (push/unshift throw), while still allowing existing items to be updated OR removed (pop/shift/length shrink).',
      returns: 'The SAME array, now non-extensible.',
      tip: 'Weaker than seal(): can shrink and edit, just cannot grow.',
      equivalent: null,
      args: [
        {
          name: 'arr',
          type: 'Array',
          optional: false,
          desc: 'The array to prevent from growing.',
          examples: [
            { code: "'use strict';\nconst a = Object.preventExtensions([1, 2]);\na.push(3);", output: 'TypeError: Cannot add property 2, object is not extensible' },
            { code: 'const a = Object.preventExtensions([1, 2]);\na.pop();\na;', output: '[1]', note: 'Shrinking is still allowed!' },
          ],
        },
      ],
      examples: [],
      gotchas: [],
    },
    {
      id: 'is-frozen-sealed',
      name: 'Object.isFrozen / isSealed / isExtensible',
      syntax: 'Object.isFrozen(arr)\nObject.isSealed(arr)\nObject.isExtensible(arr)',
      summary:
        'Checks whether an array has been frozen, sealed, or can still have new elements added.',
      returns: 'A boolean (true or false).',
      tip: 'Frozen implies sealed, and sealed implies !isExtensible.',
      equivalent: null,
      args: [
        {
          name: 'arr',
          type: 'Array',
          optional: false,
          desc: 'The array to inspect.',
          examples: [
            { code: 'const a = [1, 2];\n[Object.isFrozen(a), Object.isSealed(a), Object.isExtensible(a)];', output: '[false, false, true]' },
            { code: 'const a = Object.freeze([1, 2]);\n[Object.isFrozen(a), Object.isSealed(a), Object.isExtensible(a)];', output: '[true, true, false]' },
            { code: 'const a = Object.seal([]);\nObject.isFrozen(a);', output: 'true', note: 'Empty sealed array has no writable elements, so isFrozen is also true!' },
          ],
        },
      ],
      examples: [],
      gotchas: [],
    },
  ],
  python: [],
  pyEmptyNote:
    'Python lists have NO built-in way to freeze, seal, or lock a list in place — a Python list is ALWAYS mutable.\n' +
    '• Need an immutable sequence? Convert it to a tuple → tup = tuple(lst)   (raises TypeError on item assignment, has no append/pop, and is hashable if its items are hashable)\n' +
    '• Need an immutable set of unique items? → frozenset(lst)\n' +
    '• Need a read-only Sequence type hint (static check only, not runtime)? → from typing import Sequence; x: Sequence[int] = lst',
};
