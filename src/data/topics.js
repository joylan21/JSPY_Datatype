import { jsCreating } from './array/js.js';
import { pyCreating } from './array/python.js';
import access from './array/categories/access.js';
import add from './array/categories/add.js';
import remove from './array/categories/remove.js';
import update from './array/categories/update.js';
import search from './array/categories/search.js';
import sort from './array/categories/sort.js';
import iterate from './array/categories/iterate.js';
import transform from './array/categories/transform.js';
import aggregate from './array/categories/aggregate.js';
import convert from './array/categories/convert.js';
import compare from './array/categories/compare.js';
import freeze from './array/categories/freeze.js';

import objCreate from './object/categories/create.js';
import objAccess from './object/categories/access.js';
import objAddUpdate from './object/categories/add-update.js';
import objRemove from './object/categories/remove.js';
import objKeysViews from './object/categories/keys-views.js';
import objCheck from './object/categories/check.js';
import objIterate from './object/categories/iterate.js';
import objTransform from './object/categories/transform.js';
import objSort from './object/categories/sort.js';
import objViewSets from './object/categories/view-sets.js';
import objConvert from './object/categories/convert.js';
import objCompare from './object/categories/compare.js';
import objDescriptors from './object/categories/descriptors-locking.js';

import strCreate from './string/categories/create.js';
import strAccess from './string/categories/access.js';
import strCase from './string/categories/case.js';
import strTrimPad from './string/categories/trim-pad.js';
import strSearch from './string/categories/search.js';
import strReplace from './string/categories/replace.js';
import strSplitJoin from './string/categories/split-join.js';
import strFormat from './string/categories/format.js';
import strValidate from './string/categories/validate.js';
import strIterate from './string/categories/iterate.js';
import strRegex from './string/categories/regex.js';
import strLocaleUnicode from './string/categories/locale-unicode.js';
import strConvert from './string/categories/convert.js';
import strCompare from './string/categories/compare.js';

// Category file shape: { js: [...methods], python: [...methods], jsEmptyNote?, pyEmptyNote? }
// An empty list is allowed — the UI shows the empty note instead.
const cat = (id, title, desc, data) => ({ id, title, desc, ...data });

// Add new topics (set, string, tuple…) here later.
export const topics = [
  {
    id: 'array',
    label: 'Array / List',
    icon: '[ ]',
    jsName: 'Array',
    pyName: 'list',
    intro:
      'An ordered, changeable collection of items. JavaScript calls it an Array, Python calls it a list — both use [ ] and both start indexing at 0.',
    categories: [
      cat('create', 'Creating', 'All the ways to make a new array / list.', { js: jsCreating, python: pyCreating }),
      cat('access', 'Accessing', 'Reading items by index, length, slicing and destructuring / unpacking.', access),
      cat('add', 'Adding', 'Putting new items into an array / list (at the end, start or middle).', add),
      cat('remove', 'Removing', 'Taking items out — by position, by value, or all at once.', remove),
      cat('update', 'Updating', 'Changing existing items in place.', update),
      cat('search', 'Searching & Checking', 'Finding items, their positions, and testing conditions.', search),
      cat('sort', 'Sorting & Reordering', 'Sorting and reversing — in place or as a new copy.', sort),
      cat('iterate', 'Looping', 'Every way to loop over the items.', iterate),
      cat('transform', 'Transforming', 'Map, filter, reduce, flatten — turning one array / list into another.', transform),
      cat('aggregate', 'Math & Aggregation', 'Sum, min, max and other "reduce to one value" helpers.', aggregate),
      cat('convert', 'Converting & Joining', 'Turning an array / list into strings, sets, objects / dicts, JSON, and more.', convert),
      cat('compare', 'Type Check & Comparing', 'Is it an array / list? Are two of them equal?', compare),
      cat('freeze', 'Freezing & Locking', 'Locking an array / list in place so it cannot be mutated or resized.', freeze),
    ],
  },
  {
    id: 'object',
    label: 'Object / Dict',
    icon: '{ }',
    jsName: 'Object',
    pyName: 'dict',
    intro:
      'Key → value pairs for fast lookup by name. JavaScript calls it an Object, Python calls it a dict — both use { key: value }! Key differences to remember: JS allows dot access (obj.a) and unquoted keys, while Python quotes string keys (\'a\'), allows tuple/int keys, and preserves exact insertion order even for numeric keys.',
    categories: [
      cat('create', 'Creating', 'Every way to create or copy an Object / dict.', objCreate),
      cat('access', 'Accessing', 'Reading values safely — dot vs bracket, defaults, optional chaining, and destructuring.', objAccess),
      cat('add-update', 'Adding & Updating', 'Setting keys, merging objects / dicts, and default-on-missing helpers.', objAddUpdate),
      cat('remove', 'Removing', 'Deleting single keys, popping values, filtering out keys, or clearing everything.', objRemove),
      cat('keys-views', 'Keys, Values & Views', 'Static snapshot arrays in JS vs dynamic live view objects in Python.', objKeysViews),
      cat('check', 'Checking Keys & Values', 'Testing whether a key or value exists (and avoiding the JS prototype trap!).', objCheck),
      cat('iterate', 'Looping', 'Looping over keys, values, and [key, value] pairs.', objIterate),
      cat('transform', 'Transforming & Merging', 'Mapping, filtering, inverting keys ↔ values, and combining dicts / objects.', objTransform),
      cat('sort', 'Sorting & Key Order', 'How key order works (JS integer-key surprise!) and sorting by key or value.', objSort),
      cat('view-sets', 'View Set Algebra', 'Set operations (&, |, -, ^) directly on dictionary keys and items.', objViewSets),
      cat('convert', 'Converting & JSON', 'Converting to/from JSON, Map, query strings, arrays / lists, and dot-objects.', objConvert),
      cat('compare', 'Type Check & Comparing', 'Is it a plain object / dict? Reference identity vs deep value equality.', objCompare),
      cat('descriptors-locking', 'Prototypes, Descriptors & Locking', 'Freezing, sealing, getters/setters, property flags, and prototypes.', objDescriptors),
    ],
  },
  { id: 'set', label: 'Set', icon: '{•}', comingSoon: true },
  {
    id: 'string',
    label: 'String',
    icon: '" "',
    jsName: 'String',
    pyName: 'str',
    intro:
      'An ordered, immutable sequence of characters. JavaScript calls it a String, Python calls it str — neither can be changed in place! Key differences to remember: JS .length counts UTF-16 code units (\'😀\'.length === 2), while Python len() counts Unicode characters (len(\'😀\') == 1); and JS replace() only replaces the FIRST string match, whereas Python replace() replaces ALL.',
    categories: [
      cat('create', 'Creating & Quotes', 'Literals, template / f-strings, raw strings, and character codes.', strCreate),
      cat('access', 'Accessing & Slicing', 'Indexing, negative indexes, length (UTF-16 vs Unicode), and slicing.', strAccess),
      cat('case', 'Case & Casing', 'Lowercase, uppercase, capitalize, title case, and casefolding.', strCase),
      cat('trim-pad', 'Trimming & Padding', 'Stripping whitespace/prefixes/suffixes, padding, and repeating.', strTrimPad),
      cat('search', 'Searching & Matching', 'Checking substrings, finding positions, prefixes/suffixes, and counting.', strSearch),
      cat('replace', 'Replacing & Translating', 'Single vs global replace, callbacks, translate tables, and tabs.', strReplace),
      cat('split-join', 'Splitting & Joining', 'Breaking strings into lists/arrays and joining them back together.', strSplitJoin),
      cat('format', 'Formatting & Interpolation', 'Template literals & Intl vs f-strings, .format(), and %.', strFormat),
      cat('validate', 'Character Type Checks', 'Testing digits, letters, whitespace, and casing (.isdigit(), .isalpha()…).', strValidate),
      cat('iterate', 'Looping', 'Looping character by character safely (and avoiding UTF-16 split bugs!).', strIterate),
      cat('regex', 'Regex & Patterns', 'Regular expressions, match / search, findall / matchAll, and split.', strRegex),
      cat('locale-unicode', 'Locale & Unicode', 'Locale-aware sorting/casing, Unicode normalization, and surrogate safety.', strLocaleUnicode),
      cat('convert', 'Encoding & Converting', 'Numbers, UTF-8 bytes, URL encoding, Base64, and JSON.', strConvert),
      cat('compare', 'Comparing & Immutability', 'Equality (=== vs ==), ordering, string interning, and why strings cannot mutate.', strCompare),
    ],
  },
  { id: 'tuple', label: 'Tuple', icon: '( )', comingSoon: true },
];
