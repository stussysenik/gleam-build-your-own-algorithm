// build/dev/javascript/prelude.mjs
class CustomType {
  withFields(fields) {
    let properties = Object.keys(this).map((label) => (label in fields) ? fields[label] : this[label]);
    return new this.constructor(...properties);
  }
}

class List {
  static fromArray(array, tail) {
    let t = tail || new Empty;
    for (let i = array.length - 1;i >= 0; --i) {
      t = new NonEmpty(array[i], t);
    }
    return t;
  }
  [Symbol.iterator]() {
    return new ListIterator(this);
  }
  toArray() {
    return [...this];
  }
  atLeastLength(desired) {
    let current = this;
    while (desired-- > 0 && current)
      current = current.tail;
    return current !== undefined;
  }
  hasLength(desired) {
    let current = this;
    while (desired-- > 0 && current)
      current = current.tail;
    return desired === -1 && current instanceof Empty;
  }
  countLength() {
    let current = this;
    let length = 0;
    while (current) {
      current = current.tail;
      length++;
    }
    return length - 1;
  }
}
function prepend(element, tail) {
  return new NonEmpty(element, tail);
}
function toList(elements, tail) {
  return List.fromArray(elements, tail);
}

class ListIterator {
  #current;
  constructor(current) {
    this.#current = current;
  }
  next() {
    if (this.#current instanceof Empty) {
      return { done: true };
    } else {
      let { head, tail } = this.#current;
      this.#current = tail;
      return { value: head, done: false };
    }
  }
}

class Empty extends List {
}
var List$Empty = () => new Empty;
var List$isEmpty = (value) => value instanceof Empty;

class NonEmpty extends List {
  constructor(head, tail) {
    super();
    this.head = head;
    this.tail = tail;
  }
}
var List$NonEmpty = (head, tail) => new NonEmpty(head, tail);
var List$isNonEmpty = (value) => value instanceof NonEmpty;
var List$NonEmpty$first = (value) => value.head;
var List$NonEmpty$rest = (value) => value.tail;

class BitArray {
  bitSize;
  byteSize;
  bitOffset;
  rawBuffer;
  constructor(buffer, bitSize, bitOffset) {
    if (!(buffer instanceof Uint8Array)) {
      throw globalThis.Error("BitArray can only be constructed from a Uint8Array");
    }
    this.bitSize = bitSize ?? buffer.length * 8;
    this.byteSize = Math.trunc((this.bitSize + 7) / 8);
    this.bitOffset = bitOffset ?? 0;
    if (this.bitSize < 0) {
      throw globalThis.Error(`BitArray bit size is invalid: ${this.bitSize}`);
    }
    if (this.bitOffset < 0 || this.bitOffset > 7) {
      throw globalThis.Error(`BitArray bit offset is invalid: ${this.bitOffset}`);
    }
    if (buffer.length !== Math.trunc((this.bitOffset + this.bitSize + 7) / 8)) {
      throw globalThis.Error("BitArray buffer length is invalid");
    }
    this.rawBuffer = buffer;
  }
  byteAt(index) {
    if (index < 0 || index >= this.byteSize) {
      return;
    }
    return bitArrayByteAt(this.rawBuffer, this.bitOffset, index);
  }
  equals(other) {
    if (this.bitSize !== other.bitSize) {
      return false;
    }
    const wholeByteCount = Math.trunc(this.bitSize / 8);
    if (this.bitOffset === 0 && other.bitOffset === 0) {
      for (let i = 0;i < wholeByteCount; i++) {
        if (this.rawBuffer[i] !== other.rawBuffer[i]) {
          return false;
        }
      }
      const trailingBitsCount = this.bitSize % 8;
      if (trailingBitsCount) {
        const unusedLowBitCount = 8 - trailingBitsCount;
        if (this.rawBuffer[wholeByteCount] >> unusedLowBitCount !== other.rawBuffer[wholeByteCount] >> unusedLowBitCount) {
          return false;
        }
      }
    } else {
      for (let i = 0;i < wholeByteCount; i++) {
        const a = bitArrayByteAt(this.rawBuffer, this.bitOffset, i);
        const b = bitArrayByteAt(other.rawBuffer, other.bitOffset, i);
        if (a !== b) {
          return false;
        }
      }
      const trailingBitsCount = this.bitSize % 8;
      if (trailingBitsCount) {
        const a = bitArrayByteAt(this.rawBuffer, this.bitOffset, wholeByteCount);
        const b = bitArrayByteAt(other.rawBuffer, other.bitOffset, wholeByteCount);
        const unusedLowBitCount = 8 - trailingBitsCount;
        if (a >> unusedLowBitCount !== b >> unusedLowBitCount) {
          return false;
        }
      }
    }
    return true;
  }
  get buffer() {
    if (this.bitOffset !== 0 || this.bitSize % 8 !== 0) {
      throw new globalThis.Error("BitArray.buffer does not support unaligned bit arrays");
    }
    return this.rawBuffer;
  }
  get length() {
    if (this.bitOffset !== 0 || this.bitSize % 8 !== 0) {
      throw new globalThis.Error("BitArray.length does not support unaligned bit arrays");
    }
    return this.rawBuffer.length;
  }
}
function bitArrayByteAt(buffer, bitOffset, index) {
  if (bitOffset === 0) {
    return buffer[index] ?? 0;
  } else {
    const a = buffer[index] << bitOffset & 255;
    const b = buffer[index + 1] >> 8 - bitOffset;
    return a | b;
  }
}

class UtfCodepoint {
  constructor(value) {
    this.value = value;
  }
}
class Result extends CustomType {
  static isResult(data2) {
    return data2 instanceof Result;
  }
}

class Ok extends Result {
  constructor(value) {
    super();
    this[0] = value;
  }
  isOk() {
    return true;
  }
}
var Result$Ok = (value) => new Ok(value);
var Result$isOk = (value) => value instanceof Ok;
var Result$Ok$0 = (value) => value[0];

class Error2 extends Result {
  constructor(detail) {
    super();
    this[0] = detail;
  }
  isOk() {
    return false;
  }
}
var Result$Error = (detail) => new Error2(detail);
var Result$isError = (value) => value instanceof Error2;
function isEqual(x, y) {
  let values = [x, y];
  while (values.length) {
    let a = values.pop();
    let b = values.pop();
    if (a === b)
      continue;
    if (!isObject(a) || !isObject(b))
      return false;
    let unequal = !structurallyCompatibleObjects(a, b) || unequalDates(a, b) || unequalBuffers(a, b) || unequalArrays(a, b) || unequalMaps(a, b) || unequalSets(a, b) || unequalRegExps(a, b);
    if (unequal)
      return false;
    const proto = Object.getPrototypeOf(a);
    if (proto !== null && typeof proto.equals === "function") {
      try {
        if (a.equals(b))
          continue;
        else
          return false;
      } catch {}
    }
    let [keys, get] = getters(a);
    const ka = keys(a);
    const kb = keys(b);
    if (ka.length !== kb.length)
      return false;
    for (let k of ka) {
      values.push(get(a, k), get(b, k));
    }
  }
  return true;
}
function getters(object) {
  if (object instanceof Map) {
    return [(x) => x.keys(), (x, y) => x.get(y)];
  } else {
    let extra = object instanceof globalThis.Error ? ["message"] : [];
    return [(x) => [...extra, ...Object.keys(x)], (x, y) => x[y]];
  }
}
function unequalDates(a, b) {
  return a instanceof Date && (a > b || a < b);
}
function unequalBuffers(a, b) {
  return !(a instanceof BitArray) && a.buffer instanceof ArrayBuffer && a.BYTES_PER_ELEMENT && !(a.byteLength === b.byteLength && a.every((n, i) => n === b[i]));
}
function unequalArrays(a, b) {
  return Array.isArray(a) && a.length !== b.length;
}
function unequalMaps(a, b) {
  return a instanceof Map && a.size !== b.size;
}
function unequalSets(a, b) {
  return a instanceof Set && (a.size != b.size || [...a].some((e) => !b.has(e)));
}
function unequalRegExps(a, b) {
  return a instanceof RegExp && (a.source !== b.source || a.flags !== b.flags);
}
function isObject(a) {
  return typeof a === "object" && a !== null;
}
function structurallyCompatibleObjects(a, b) {
  if (typeof a !== "object" && typeof b !== "object" && (!a || !b))
    return false;
  let nonstructural = [Promise, WeakSet, WeakMap, Function];
  if (nonstructural.some((c) => a instanceof c))
    return false;
  return a.constructor === b.constructor;
}
function remainderInt(a, b) {
  if (b === 0) {
    return 0;
  } else {
    return a % b;
  }
}
function makeError(variant, file, module, line, fn, message, extra) {
  let error = new globalThis.Error(message);
  error.gleam_error = variant;
  error.file = file;
  error.module = module;
  error.line = line;
  error.function = fn;
  error.fn = fn;
  for (let k in extra)
    error[k] = extra[k];
  return error;
}
// build/dev/javascript/gleam_stdlib/gleam/order.mjs
class Lt extends CustomType {
}
var Order$Lt = () => new Lt;
class Eq extends CustomType {
}
var Order$Eq = () => new Eq;
class Gt extends CustomType {
}
var Order$Gt = () => new Gt;

// build/dev/javascript/gleam_stdlib/gleam/option.mjs
class Some extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
var Option$isSome = (value) => value instanceof Some;
var Option$Some$0 = (value) => value[0];

class None extends CustomType {
}

// build/dev/javascript/gleam_stdlib/dict.mjs
var referenceMap = /* @__PURE__ */ new WeakMap;
var tempDataView = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
var referenceUID = 0;
function hashByReference(o) {
  const known = referenceMap.get(o);
  if (known !== undefined) {
    return known;
  }
  const hash = referenceUID++;
  if (referenceUID === 2147483647) {
    referenceUID = 0;
  }
  referenceMap.set(o, hash);
  return hash;
}
function hashMerge(a, b) {
  return a ^ b + 2654435769 + (a << 6) + (a >> 2) | 0;
}
function hashString(s) {
  let hash = 0;
  const len = s.length;
  for (let i = 0;i < len; i++) {
    hash = Math.imul(31, hash) + s.charCodeAt(i) | 0;
  }
  return hash;
}
function hashNumber(n) {
  tempDataView.setFloat64(0, n);
  const i = tempDataView.getInt32(0);
  const j = tempDataView.getInt32(4);
  return Math.imul(73244475, i >> 16 ^ i) ^ j;
}
function hashBigInt(n) {
  return hashString(n.toString());
}
function hashObject(o) {
  const proto = Object.getPrototypeOf(o);
  if (proto !== null && typeof proto.hashCode === "function") {
    try {
      const code = o.hashCode(o);
      if (typeof code === "number") {
        return code;
      }
    } catch {}
  }
  if (o instanceof Promise || o instanceof WeakSet || o instanceof WeakMap) {
    return hashByReference(o);
  }
  if (o instanceof Date) {
    return hashNumber(o.getTime());
  }
  let h = 0;
  if (o instanceof ArrayBuffer) {
    o = new Uint8Array(o);
  }
  if (Array.isArray(o) || o instanceof Uint8Array) {
    for (let i = 0;i < o.length; i++) {
      h = Math.imul(31, h) + getHash(o[i]) | 0;
    }
  } else if (o instanceof Set) {
    o.forEach((v) => {
      h = h + getHash(v) | 0;
    });
  } else if (o instanceof Map) {
    o.forEach((v, k) => {
      h = h + hashMerge(getHash(v), getHash(k)) | 0;
    });
  } else {
    const keys = Object.keys(o);
    for (let i = 0;i < keys.length; i++) {
      const k = keys[i];
      const v = o[k];
      h = h + hashMerge(getHash(v), hashString(k)) | 0;
    }
  }
  return h;
}
function getHash(u) {
  if (u === null)
    return 1108378658;
  if (u === undefined)
    return 1108378659;
  if (u === true)
    return 1108378657;
  if (u === false)
    return 1108378656;
  switch (typeof u) {
    case "number":
      return hashNumber(u);
    case "string":
      return hashString(u);
    case "bigint":
      return hashBigInt(u);
    case "object":
      return hashObject(u);
    case "symbol":
      return hashByReference(u);
    case "function":
      return hashByReference(u);
    default:
      return 0;
  }
}

class Dict {
  constructor(size, root) {
    this.size = size;
    this.root = root;
  }
}
var bits = 5;
var mask = (1 << bits) - 1;
var noElementMarker = Symbol();
var generationKey = Symbol();
var emptyNode = /* @__PURE__ */ newNode(0);
var emptyDict = /* @__PURE__ */ new Dict(0, emptyNode);
var errorNil = /* @__PURE__ */ Result$Error(undefined);
function makeNode(generation, datamap, nodemap, data2) {
  return {
    datamap,
    nodemap,
    data: data2,
    [generationKey]: generation
  };
}
function newNode(generation) {
  return makeNode(generation, 0, 0, []);
}
function copyNode(node, generation) {
  if (node[generationKey] === generation) {
    return node;
  }
  const newData = node.data.slice(0);
  return makeNode(generation, node.datamap, node.nodemap, newData);
}
function copyAndSet(node, generation, idx, val) {
  if (node.data[idx] === val) {
    return node;
  }
  node = copyNode(node, generation);
  node.data[idx] = val;
  return node;
}
function copyAndInsertPair(node, generation, bit, idx, key, val) {
  const data2 = node.data;
  const length = data2.length;
  const newData = new Array(length + 2);
  let readIndex = 0;
  let writeIndex = 0;
  while (readIndex < idx)
    newData[writeIndex++] = data2[readIndex++];
  newData[writeIndex++] = key;
  newData[writeIndex++] = val;
  while (readIndex < length)
    newData[writeIndex++] = data2[readIndex++];
  return makeNode(generation, node.datamap | bit, node.nodemap, newData);
}
function make() {
  return emptyDict;
}
function get(dict, key) {
  const result = lookup(dict.root, key, getHash(key));
  return result !== noElementMarker ? Result$Ok(result) : errorNil;
}
function lookup(node, key, hash) {
  for (let shift = 0;shift < 32; shift += bits) {
    const data2 = node.data;
    const bit = hashbit(hash, shift);
    if (node.nodemap & bit) {
      node = data2[data2.length - 1 - index(node.nodemap, bit)];
    } else if (node.datamap & bit) {
      const dataidx = Math.imul(index(node.datamap, bit), 2);
      return isEqual(key, data2[dataidx]) ? data2[dataidx + 1] : noElementMarker;
    } else {
      return noElementMarker;
    }
  }
  const overflow = node.data;
  for (let i = 0;i < overflow.length; i += 2) {
    if (isEqual(key, overflow[i])) {
      return overflow[i + 1];
    }
  }
  return noElementMarker;
}
function toTransient(dict) {
  return {
    generation: nextGeneration(dict),
    root: dict.root,
    size: dict.size,
    dict
  };
}
function nextGeneration(dict) {
  const root = dict.root;
  if (root[generationKey] < Number.MAX_SAFE_INTEGER) {
    return root[generationKey] + 1;
  }
  const queue = [root];
  while (queue.length) {
    const node = queue.pop();
    node[generationKey] = 0;
    const nodeStart = data.length - popcount(node.nodemap);
    for (let i = nodeStart;i < node.data.length; ++i) {
      queue.push(node.data[i]);
    }
  }
  return 1;
}
var globalTransient = /* @__PURE__ */ toTransient(emptyDict);
function insert(dict, key, value) {
  globalTransient.generation = nextGeneration(dict);
  globalTransient.size = dict.size;
  const hash = getHash(key);
  const root = insertIntoNode(globalTransient, dict.root, key, value, hash, 0);
  if (root === dict.root) {
    return dict;
  }
  return new Dict(globalTransient.size, root);
}
function insertIntoNode(transient, node, key, value, hash, shift) {
  const data2 = node.data;
  const generation = transient.generation;
  if (shift > 32) {
    for (let i = 0;i < data2.length; i += 2) {
      if (isEqual(key, data2[i])) {
        return copyAndSet(node, generation, i + 1, value);
      }
    }
    transient.size += 1;
    return copyAndInsertPair(node, generation, 0, data2.length, key, value);
  }
  const bit = hashbit(hash, shift);
  if (node.nodemap & bit) {
    const nodeidx2 = data2.length - 1 - index(node.nodemap, bit);
    let child2 = data2[nodeidx2];
    child2 = insertIntoNode(transient, child2, key, value, hash, shift + bits);
    return copyAndSet(node, generation, nodeidx2, child2);
  }
  const dataidx = Math.imul(index(node.datamap, bit), 2);
  if ((node.datamap & bit) === 0) {
    transient.size += 1;
    return copyAndInsertPair(node, generation, bit, dataidx, key, value);
  }
  if (isEqual(key, data2[dataidx])) {
    return copyAndSet(node, generation, dataidx + 1, value);
  }
  const childShift = shift + bits;
  let child = emptyNode;
  child = insertIntoNode(transient, child, key, value, hash, childShift);
  const key2 = data2[dataidx];
  const value2 = data2[dataidx + 1];
  const hash2 = getHash(key2);
  child = insertIntoNode(transient, child, key2, value2, hash2, childShift);
  transient.size -= 1;
  const length = data2.length;
  const nodeidx = length - 1 - index(node.nodemap, bit);
  const newData = new Array(length - 1);
  let readIndex = 0;
  let writeIndex = 0;
  while (readIndex < dataidx)
    newData[writeIndex++] = data2[readIndex++];
  readIndex += 2;
  while (readIndex <= nodeidx)
    newData[writeIndex++] = data2[readIndex++];
  newData[writeIndex++] = child;
  while (readIndex < length)
    newData[writeIndex++] = data2[readIndex++];
  return makeNode(generation, node.datamap ^ bit, node.nodemap | bit, newData);
}
function fold(dict, state, fun) {
  const queue = [dict.root];
  while (queue.length) {
    const node = queue.pop();
    const data2 = node.data;
    const edgesStart = data2.length - popcount(node.nodemap);
    for (let i = 0;i < edgesStart; i += 2) {
      state = fun(state, data2[i], data2[i + 1]);
    }
    for (let i = edgesStart;i < data2.length; ++i) {
      queue.push(data2[i]);
    }
  }
  return state;
}
function popcount(n) {
  n -= n >>> 1 & 1431655765;
  n = (n & 858993459) + (n >>> 2 & 858993459);
  return Math.imul(n + (n >>> 4) & 252645135, 16843009) >>> 24;
}
function index(bitmap, bit) {
  return popcount(bitmap & bit - 1);
}
function hashbit(hash, shift) {
  return 1 << (hash >>> shift & mask);
}

// build/dev/javascript/gleam_stdlib/gleam/dict.mjs
function keys(dict) {
  return fold(dict, toList([]), (acc, key, _) => {
    return prepend(key, acc);
  });
}

// build/dev/javascript/gleam_stdlib/gleam/list.mjs
class Ascending extends CustomType {
}

class Descending extends CustomType {
}
function length_loop(loop$list, loop$count) {
  while (true) {
    let list = loop$list;
    let count = loop$count;
    if (list instanceof Empty) {
      return count;
    } else {
      let list$1 = list.tail;
      loop$list = list$1;
      loop$count = count + 1;
    }
  }
}
function length(list) {
  return length_loop(list, 0);
}
function reverse_and_prepend(loop$prefix, loop$suffix) {
  while (true) {
    let prefix = loop$prefix;
    let suffix = loop$suffix;
    if (prefix instanceof Empty) {
      return suffix;
    } else {
      let first$1 = prefix.head;
      let rest$1 = prefix.tail;
      loop$prefix = rest$1;
      loop$suffix = prepend(first$1, suffix);
    }
  }
}
function reverse(list) {
  return reverse_and_prepend(list, toList([]));
}
function first(list) {
  if (list instanceof Empty) {
    return new Error2(undefined);
  } else {
    let first$1 = list.head;
    return new Ok(first$1);
  }
}
function filter_loop(loop$list, loop$fun, loop$acc) {
  while (true) {
    let list = loop$list;
    let fun = loop$fun;
    let acc = loop$acc;
    if (list instanceof Empty) {
      return reverse(acc);
    } else {
      let first$1 = list.head;
      let rest$1 = list.tail;
      let _block;
      let $ = fun(first$1);
      if ($) {
        _block = prepend(first$1, acc);
      } else {
        _block = acc;
      }
      let new_acc = _block;
      loop$list = rest$1;
      loop$fun = fun;
      loop$acc = new_acc;
    }
  }
}
function filter(list, predicate) {
  return filter_loop(list, predicate, toList([]));
}
function map_loop(loop$list, loop$fun, loop$acc) {
  while (true) {
    let list = loop$list;
    let fun = loop$fun;
    let acc = loop$acc;
    if (list instanceof Empty) {
      return reverse(acc);
    } else {
      let first$1 = list.head;
      let rest$1 = list.tail;
      loop$list = rest$1;
      loop$fun = fun;
      loop$acc = prepend(fun(first$1), acc);
    }
  }
}
function map2(list, fun) {
  return map_loop(list, fun, toList([]));
}
function drop(loop$list, loop$n) {
  while (true) {
    let list = loop$list;
    let n = loop$n;
    let $ = n <= 0;
    if ($) {
      return list;
    } else {
      if (list instanceof Empty) {
        return list;
      } else {
        let rest$1 = list.tail;
        loop$list = rest$1;
        loop$n = n - 1;
      }
    }
  }
}
function take_loop(loop$list, loop$n, loop$acc) {
  while (true) {
    let list = loop$list;
    let n = loop$n;
    let acc = loop$acc;
    let $ = n <= 0;
    if ($) {
      return reverse(acc);
    } else {
      if (list instanceof Empty) {
        return reverse(acc);
      } else {
        let first$1 = list.head;
        let rest$1 = list.tail;
        loop$list = rest$1;
        loop$n = n - 1;
        loop$acc = prepend(first$1, acc);
      }
    }
  }
}
function take(list, n) {
  return take_loop(list, n, toList([]));
}
function append_loop(loop$first, loop$second) {
  while (true) {
    let first2 = loop$first;
    let second = loop$second;
    if (first2 instanceof Empty) {
      return second;
    } else {
      let first$1 = first2.head;
      let rest$1 = first2.tail;
      loop$first = rest$1;
      loop$second = prepend(first$1, second);
    }
  }
}
function append(first2, second) {
  return append_loop(reverse(first2), second);
}
function prepend2(list, item) {
  return prepend(item, list);
}
function fold2(loop$list, loop$initial, loop$fun) {
  while (true) {
    let list = loop$list;
    let initial = loop$initial;
    let fun = loop$fun;
    if (list instanceof Empty) {
      return initial;
    } else {
      let first$1 = list.head;
      let rest$1 = list.tail;
      loop$list = rest$1;
      loop$initial = fun(initial, first$1);
      loop$fun = fun;
    }
  }
}
function merge_descendings(loop$list1, loop$list2, loop$compare, loop$acc) {
  while (true) {
    let list1 = loop$list1;
    let list2 = loop$list2;
    let compare2 = loop$compare;
    let acc = loop$acc;
    if (list1 instanceof Empty) {
      let list = list2;
      return reverse_and_prepend(list, acc);
    } else if (list2 instanceof Empty) {
      let list = list1;
      return reverse_and_prepend(list, acc);
    } else {
      let first1 = list1.head;
      let rest1 = list1.tail;
      let first2 = list2.head;
      let rest2 = list2.tail;
      let $ = compare2(first1, first2);
      if ($ instanceof Lt) {
        loop$list1 = list1;
        loop$list2 = rest2;
        loop$compare = compare2;
        loop$acc = prepend(first2, acc);
      } else if ($ instanceof Eq) {
        loop$list1 = rest1;
        loop$list2 = list2;
        loop$compare = compare2;
        loop$acc = prepend(first1, acc);
      } else {
        loop$list1 = rest1;
        loop$list2 = list2;
        loop$compare = compare2;
        loop$acc = prepend(first1, acc);
      }
    }
  }
}
function merge_descending_pairs(loop$sequences, loop$compare, loop$acc) {
  while (true) {
    let sequences = loop$sequences;
    let compare2 = loop$compare;
    let acc = loop$acc;
    if (sequences instanceof Empty) {
      return reverse(acc);
    } else {
      let $ = sequences.tail;
      if ($ instanceof Empty) {
        let sequence = sequences.head;
        return reverse(prepend(reverse(sequence), acc));
      } else {
        let descending1 = sequences.head;
        let descending2 = $.head;
        let rest$1 = $.tail;
        let ascending = merge_descendings(descending1, descending2, compare2, toList([]));
        loop$sequences = rest$1;
        loop$compare = compare2;
        loop$acc = prepend(ascending, acc);
      }
    }
  }
}
function merge_ascendings(loop$list1, loop$list2, loop$compare, loop$acc) {
  while (true) {
    let list1 = loop$list1;
    let list2 = loop$list2;
    let compare2 = loop$compare;
    let acc = loop$acc;
    if (list1 instanceof Empty) {
      let list = list2;
      return reverse_and_prepend(list, acc);
    } else if (list2 instanceof Empty) {
      let list = list1;
      return reverse_and_prepend(list, acc);
    } else {
      let first1 = list1.head;
      let rest1 = list1.tail;
      let first2 = list2.head;
      let rest2 = list2.tail;
      let $ = compare2(first1, first2);
      if ($ instanceof Lt) {
        loop$list1 = rest1;
        loop$list2 = list2;
        loop$compare = compare2;
        loop$acc = prepend(first1, acc);
      } else if ($ instanceof Eq) {
        loop$list1 = list1;
        loop$list2 = rest2;
        loop$compare = compare2;
        loop$acc = prepend(first2, acc);
      } else {
        loop$list1 = list1;
        loop$list2 = rest2;
        loop$compare = compare2;
        loop$acc = prepend(first2, acc);
      }
    }
  }
}
function merge_ascending_pairs(loop$sequences, loop$compare, loop$acc) {
  while (true) {
    let sequences = loop$sequences;
    let compare2 = loop$compare;
    let acc = loop$acc;
    if (sequences instanceof Empty) {
      return reverse(acc);
    } else {
      let $ = sequences.tail;
      if ($ instanceof Empty) {
        let sequence = sequences.head;
        return reverse(prepend(reverse(sequence), acc));
      } else {
        let ascending1 = sequences.head;
        let ascending2 = $.head;
        let rest$1 = $.tail;
        let descending = merge_ascendings(ascending1, ascending2, compare2, toList([]));
        loop$sequences = rest$1;
        loop$compare = compare2;
        loop$acc = prepend(descending, acc);
      }
    }
  }
}
function merge_all(loop$sequences, loop$direction, loop$compare) {
  while (true) {
    let sequences = loop$sequences;
    let direction = loop$direction;
    let compare2 = loop$compare;
    if (sequences instanceof Empty) {
      return sequences;
    } else if (direction instanceof Ascending) {
      let $ = sequences.tail;
      if ($ instanceof Empty) {
        let sequence = sequences.head;
        return sequence;
      } else {
        let sequences$1 = merge_ascending_pairs(sequences, compare2, toList([]));
        loop$sequences = sequences$1;
        loop$direction = new Descending;
        loop$compare = compare2;
      }
    } else {
      let $ = sequences.tail;
      if ($ instanceof Empty) {
        let sequence = sequences.head;
        return reverse(sequence);
      } else {
        let sequences$1 = merge_descending_pairs(sequences, compare2, toList([]));
        loop$sequences = sequences$1;
        loop$direction = new Ascending;
        loop$compare = compare2;
      }
    }
  }
}
function sequences(loop$list, loop$compare, loop$growing, loop$direction, loop$prev, loop$acc) {
  while (true) {
    let list = loop$list;
    let compare2 = loop$compare;
    let growing = loop$growing;
    let direction = loop$direction;
    let prev = loop$prev;
    let acc = loop$acc;
    let growing$1 = prepend(prev, growing);
    if (list instanceof Empty) {
      if (direction instanceof Ascending) {
        return prepend(reverse(growing$1), acc);
      } else {
        return prepend(growing$1, acc);
      }
    } else {
      let new$1 = list.head;
      let rest$1 = list.tail;
      let $ = compare2(prev, new$1);
      if (direction instanceof Ascending) {
        if ($ instanceof Lt) {
          loop$list = rest$1;
          loop$compare = compare2;
          loop$growing = growing$1;
          loop$direction = direction;
          loop$prev = new$1;
          loop$acc = acc;
        } else if ($ instanceof Eq) {
          loop$list = rest$1;
          loop$compare = compare2;
          loop$growing = growing$1;
          loop$direction = direction;
          loop$prev = new$1;
          loop$acc = acc;
        } else {
          let _block;
          if (direction instanceof Ascending) {
            _block = prepend(reverse(growing$1), acc);
          } else {
            _block = prepend(growing$1, acc);
          }
          let acc$1 = _block;
          if (rest$1 instanceof Empty) {
            return prepend(toList([new$1]), acc$1);
          } else {
            let next = rest$1.head;
            let rest$2 = rest$1.tail;
            let _block$1;
            let $1 = compare2(new$1, next);
            if ($1 instanceof Lt) {
              _block$1 = new Ascending;
            } else if ($1 instanceof Eq) {
              _block$1 = new Ascending;
            } else {
              _block$1 = new Descending;
            }
            let direction$1 = _block$1;
            loop$list = rest$2;
            loop$compare = compare2;
            loop$growing = toList([new$1]);
            loop$direction = direction$1;
            loop$prev = next;
            loop$acc = acc$1;
          }
        }
      } else if ($ instanceof Lt) {
        let _block;
        if (direction instanceof Ascending) {
          _block = prepend(reverse(growing$1), acc);
        } else {
          _block = prepend(growing$1, acc);
        }
        let acc$1 = _block;
        if (rest$1 instanceof Empty) {
          return prepend(toList([new$1]), acc$1);
        } else {
          let next = rest$1.head;
          let rest$2 = rest$1.tail;
          let _block$1;
          let $1 = compare2(new$1, next);
          if ($1 instanceof Lt) {
            _block$1 = new Ascending;
          } else if ($1 instanceof Eq) {
            _block$1 = new Ascending;
          } else {
            _block$1 = new Descending;
          }
          let direction$1 = _block$1;
          loop$list = rest$2;
          loop$compare = compare2;
          loop$growing = toList([new$1]);
          loop$direction = direction$1;
          loop$prev = next;
          loop$acc = acc$1;
        }
      } else if ($ instanceof Eq) {
        let _block;
        if (direction instanceof Ascending) {
          _block = prepend(reverse(growing$1), acc);
        } else {
          _block = prepend(growing$1, acc);
        }
        let acc$1 = _block;
        if (rest$1 instanceof Empty) {
          return prepend(toList([new$1]), acc$1);
        } else {
          let next = rest$1.head;
          let rest$2 = rest$1.tail;
          let _block$1;
          let $1 = compare2(new$1, next);
          if ($1 instanceof Lt) {
            _block$1 = new Ascending;
          } else if ($1 instanceof Eq) {
            _block$1 = new Ascending;
          } else {
            _block$1 = new Descending;
          }
          let direction$1 = _block$1;
          loop$list = rest$2;
          loop$compare = compare2;
          loop$growing = toList([new$1]);
          loop$direction = direction$1;
          loop$prev = next;
          loop$acc = acc$1;
        }
      } else {
        loop$list = rest$1;
        loop$compare = compare2;
        loop$growing = growing$1;
        loop$direction = direction;
        loop$prev = new$1;
        loop$acc = acc;
      }
    }
  }
}
function sort(list, compare2) {
  if (list instanceof Empty) {
    return list;
  } else {
    let $ = list.tail;
    if ($ instanceof Empty) {
      return list;
    } else {
      let x = list.head;
      let y = $.head;
      let rest$1 = $.tail;
      let _block;
      let $1 = compare2(x, y);
      if ($1 instanceof Lt) {
        _block = new Ascending;
      } else if ($1 instanceof Eq) {
        _block = new Ascending;
      } else {
        _block = new Descending;
      }
      let direction = _block;
      let sequences$1 = sequences(rest$1, compare2, toList([x]), direction, y, toList([]));
      return merge_all(sequences$1, new Ascending, compare2);
    }
  }
}
function each(loop$list, loop$f) {
  while (true) {
    let list = loop$list;
    let f = loop$f;
    if (list instanceof Empty) {
      return;
    } else {
      let first$1 = list.head;
      let rest$1 = list.tail;
      f(first$1);
      loop$list = rest$1;
      loop$f = f;
    }
  }
}

// build/dev/javascript/gleam_stdlib/gleam/string.mjs
function replace(string, pattern, substitute) {
  let _pipe = string;
  let _pipe$1 = identity(_pipe);
  let _pipe$2 = string_replace(_pipe$1, pattern, substitute);
  return identity(_pipe$2);
}
function slice(string, idx, len) {
  let $ = len <= 0;
  if ($) {
    return "";
  } else {
    let $1 = idx < 0;
    if ($1) {
      let translated_idx = string_length(string) + idx;
      let $2 = translated_idx < 0;
      if ($2) {
        return "";
      } else {
        return string_grapheme_slice(string, translated_idx, len);
      }
    } else {
      return string_grapheme_slice(string, idx, len);
    }
  }
}
function drop_start(string, num_graphemes) {
  let $ = num_graphemes <= 0;
  if ($) {
    return string;
  } else {
    let prefix = string_grapheme_slice(string, 0, num_graphemes);
    let prefix_size = byte_size(prefix);
    return string_byte_slice(string, prefix_size, byte_size(string) - prefix_size);
  }
}
function drop_end(string, num_graphemes) {
  let $ = num_graphemes <= 0;
  if ($) {
    return string;
  } else {
    return slice(string, 0, string_length(string) - num_graphemes);
  }
}
function split2(x, substring) {
  if (substring === "") {
    return graphemes(x);
  } else {
    let _pipe = x;
    let _pipe$1 = identity(_pipe);
    let _pipe$2 = split(_pipe$1, substring);
    return map2(_pipe$2, identity);
  }
}
function concat_loop(loop$strings, loop$accumulator) {
  while (true) {
    let strings = loop$strings;
    let accumulator = loop$accumulator;
    if (strings instanceof Empty) {
      return accumulator;
    } else {
      let string = strings.head;
      let strings$1 = strings.tail;
      loop$strings = strings$1;
      loop$accumulator = accumulator + string;
    }
  }
}
function concat2(strings) {
  return concat_loop(strings, "");
}
function join_loop(loop$strings, loop$separator, loop$accumulator) {
  while (true) {
    let strings = loop$strings;
    let separator = loop$separator;
    let accumulator = loop$accumulator;
    if (strings instanceof Empty) {
      return accumulator;
    } else {
      let string = strings.head;
      let strings$1 = strings.tail;
      loop$strings = strings$1;
      loop$separator = separator;
      loop$accumulator = accumulator + separator + string;
    }
  }
}
function join(strings, separator) {
  if (strings instanceof Empty) {
    return "";
  } else {
    let first$1 = strings.head;
    let rest = strings.tail;
    return join_loop(rest, separator, first$1);
  }
}
function trim(string) {
  let _pipe = string;
  let _pipe$1 = trim_start(_pipe);
  return trim_end(_pipe$1);
}

// build/dev/javascript/gleam_stdlib/gleam/dynamic/decode.mjs
class DecodeError extends CustomType {
  constructor(expected, found, path) {
    super();
    this.expected = expected;
    this.found = found;
    this.path = path;
  }
}
var DecodeError$DecodeError = (expected, found, path) => new DecodeError(expected, found, path);
class Decoder extends CustomType {
  constructor(function$) {
    super();
    this.function = function$;
  }
}
var float2 = /* @__PURE__ */ new Decoder(decode_float);
var int2 = /* @__PURE__ */ new Decoder(decode_int);
var string2 = /* @__PURE__ */ new Decoder(decode_string);
function run(data2, decoder) {
  let $ = decoder.function(data2);
  let maybe_invalid_data;
  let errors;
  maybe_invalid_data = $[0];
  errors = $[1];
  if (errors instanceof Empty) {
    return new Ok(maybe_invalid_data);
  } else {
    return new Error2(errors);
  }
}
function run_dynamic_function(data2, name, f) {
  let $ = f(data2);
  if ($ instanceof Ok) {
    let data$1 = $[0];
    return [data$1, toList([])];
  } else {
    let placeholder = $[0];
    return [
      placeholder,
      toList([new DecodeError(name, classify_dynamic(data2), toList([]))])
    ];
  }
}
function decode_float(data2) {
  return run_dynamic_function(data2, "Float", float);
}
function map3(decoder, transformer) {
  return new Decoder((d) => {
    let $ = decoder.function(d);
    let data2;
    let errors;
    data2 = $[0];
    errors = $[1];
    return [transformer(data2), errors];
  });
}
function decode_int(data2) {
  return run_dynamic_function(data2, "Int", int);
}
function decode_string(data2) {
  return run_dynamic_function(data2, "String", string);
}
function run_decoders(loop$data, loop$failure, loop$decoders) {
  while (true) {
    let data2 = loop$data;
    let failure = loop$failure;
    let decoders = loop$decoders;
    if (decoders instanceof Empty) {
      return failure;
    } else {
      let decoder = decoders.head;
      let decoders$1 = decoders.tail;
      let $ = decoder.function(data2);
      let layer;
      let errors;
      layer = $;
      errors = $[1];
      if (errors instanceof Empty) {
        return layer;
      } else {
        loop$data = data2;
        loop$failure = failure;
        loop$decoders = decoders$1;
      }
    }
  }
}
function one_of(first2, alternatives) {
  return new Decoder((dynamic_data) => {
    let $ = first2.function(dynamic_data);
    let layer;
    let errors;
    layer = $;
    errors = $[1];
    if (errors instanceof Empty) {
      return layer;
    } else {
      return run_decoders(dynamic_data, layer, alternatives);
    }
  });
}
function path_segment_to_string(key) {
  let decoder = one_of(string2, toList([
    (() => {
      let _pipe = int2;
      return map3(_pipe, to_string);
    })(),
    (() => {
      let _pipe = float2;
      return map3(_pipe, float_to_string);
    })()
  ]));
  let $ = run(key, decoder);
  if ($ instanceof Ok) {
    let key$1 = $[0];
    return key$1;
  } else {
    return "<" + classify_dynamic(key) + ">";
  }
}
function push_path(layer, path) {
  let path$1 = map2(path, (key) => {
    let _pipe = key;
    let _pipe$1 = identity(_pipe);
    return path_segment_to_string(_pipe$1);
  });
  let errors = map2(layer[1], (error) => {
    return new DecodeError(error.expected, error.found, append(path$1, error.path));
  });
  return [layer[0], errors];
}
function list2(inner) {
  return new Decoder((data2) => {
    return list(data2, inner.function, (p, k) => {
      return push_path(p, toList([k]));
    }, 0, toList([]));
  });
}
function index3(loop$path, loop$position, loop$inner, loop$data, loop$handle_miss) {
  while (true) {
    let path = loop$path;
    let position = loop$position;
    let inner = loop$inner;
    let data2 = loop$data;
    let handle_miss = loop$handle_miss;
    if (path instanceof Empty) {
      let _pipe = data2;
      let _pipe$1 = inner(_pipe);
      return push_path(_pipe$1, reverse(position));
    } else {
      let key = path.head;
      let path$1 = path.tail;
      let $ = index2(data2, key);
      if ($ instanceof Ok) {
        let $1 = $[0];
        if ($1 instanceof Some) {
          let data$1 = $1[0];
          loop$path = path$1;
          loop$position = prepend(key, position);
          loop$inner = inner;
          loop$data = data$1;
          loop$handle_miss = handle_miss;
        } else {
          return handle_miss(data2, prepend(key, position));
        }
      } else {
        let kind = $[0];
        let $1 = inner(data2);
        let default$;
        default$ = $1[0];
        let _pipe = [
          default$,
          toList([new DecodeError(kind, classify_dynamic(data2), toList([]))])
        ];
        return push_path(_pipe, reverse(position));
      }
    }
  }
}
function subfield(field_path, field_decoder, next) {
  return new Decoder((data2) => {
    let $ = index3(field_path, toList([]), field_decoder.function, data2, (data3, position) => {
      let $12 = field_decoder.function(data3);
      let default$;
      default$ = $12[0];
      let _pipe = [
        default$,
        toList([new DecodeError("Field", "Nothing", toList([]))])
      ];
      return push_path(_pipe, reverse(position));
    });
    let out;
    let errors1;
    out = $[0];
    errors1 = $[1];
    let $1 = next(out).function(data2);
    let out$1;
    let errors2;
    out$1 = $1[0];
    errors2 = $1[1];
    return [out$1, append(errors1, errors2)];
  });
}
function success(data2) {
  return new Decoder((_) => {
    return [data2, toList([])];
  });
}
function decode_error(expected, found) {
  return toList([
    new DecodeError(expected, classify_dynamic(found), toList([]))
  ]);
}
function field(field_name, field_decoder, next) {
  return subfield(toList([field_name]), field_decoder, next);
}
function then$(decoder, next) {
  return new Decoder((dynamic_data) => {
    let $ = decoder.function(dynamic_data);
    let data2;
    let errors;
    data2 = $[0];
    errors = $[1];
    let decoder$1 = next(data2);
    let $1 = decoder$1.function(dynamic_data);
    let layer;
    let data$1;
    layer = $1;
    data$1 = $1[0];
    if (errors instanceof Empty) {
      return layer;
    } else {
      return [data$1, errors];
    }
  });
}
function failure(placeholder, name) {
  return new Decoder((d) => {
    return [placeholder, decode_error(name, d)];
  });
}

// build/dev/javascript/gleam_stdlib/gleam_stdlib.mjs
var Nil = undefined;
function identity(x) {
  return x;
}
function to_string(term) {
  return term.toString();
}
function string_replace(string3, target, substitute) {
  return string3.replaceAll(target, substitute);
}
function string_length(string3) {
  if (string3 === "") {
    return 0;
  }
  const iterator = graphemes_iterator(string3);
  if (iterator) {
    let i = 0;
    for (const _ of iterator) {
      i++;
    }
    return i;
  } else {
    return string3.match(/./gsu).length;
  }
}
function graphemes(string3) {
  const iterator = graphemes_iterator(string3);
  if (iterator) {
    return arrayToList(Array.from(iterator).map((item) => item.segment));
  } else {
    return arrayToList(string3.match(/./gsu));
  }
}
var segmenter = undefined;
function graphemes_iterator(string3) {
  if (globalThis.Intl && Intl.Segmenter) {
    segmenter ||= new Intl.Segmenter;
    return segmenter.segment(string3)[Symbol.iterator]();
  }
}
function lowercase(string3) {
  return string3.toLowerCase();
}
function split(xs, pattern) {
  return arrayToList(xs.split(pattern));
}
function string_byte_slice(string3, index4, length3) {
  return string3.slice(index4, index4 + length3);
}
function string_grapheme_slice(string3, idx, len) {
  if (len <= 0 || idx >= string3.length) {
    return "";
  }
  const iterator = graphemes_iterator(string3);
  if (iterator) {
    while (idx-- > 0) {
      iterator.next();
    }
    let result = "";
    while (len-- > 0) {
      const v = iterator.next().value;
      if (v === undefined) {
        break;
      }
      result += v.segment;
    }
    return result;
  } else {
    return string3.match(/./gsu).slice(idx, idx + len).join("");
  }
}
function contains_string(haystack, needle) {
  return haystack.indexOf(needle) >= 0;
}
function starts_with(haystack, needle) {
  return haystack.startsWith(needle);
}
function ends_with(haystack, needle) {
  return haystack.endsWith(needle);
}
function split_once(haystack, needle) {
  const index4 = haystack.indexOf(needle);
  if (index4 >= 0) {
    const before = haystack.slice(0, index4);
    const after = haystack.slice(index4 + needle.length);
    return Result$Ok([before, after]);
  } else {
    return Result$Error(Nil);
  }
}
var unicode_whitespaces = [
  " ",
  "\t",
  `
`,
  "\v",
  "\f",
  "\r",
  "",
  "\u2028",
  "\u2029"
].join("");
var trim_start_regex = /* @__PURE__ */ new RegExp(`^[${unicode_whitespaces}]*`);
var trim_end_regex = /* @__PURE__ */ new RegExp(`[${unicode_whitespaces}]*$`);
function trim_start(string3) {
  return string3.replace(trim_start_regex, "");
}
function trim_end(string3) {
  return string3.replace(trim_end_regex, "");
}
function classify_dynamic(data2) {
  if (typeof data2 === "string") {
    return "String";
  } else if (typeof data2 === "boolean") {
    return "Bool";
  } else if (isResult(data2)) {
    return "Result";
  } else if (isList(data2)) {
    return "List";
  } else if (data2 instanceof BitArray) {
    return "BitArray";
  } else if (data2 instanceof Dict) {
    return "Dict";
  } else if (Number.isInteger(data2)) {
    return "Int";
  } else if (Array.isArray(data2)) {
    return `Array`;
  } else if (typeof data2 === "number") {
    return "Float";
  } else if (data2 === null) {
    return "Nil";
  } else if (data2 === undefined) {
    return "Nil";
  } else {
    const type = typeof data2;
    return type.charAt(0).toUpperCase() + type.slice(1);
  }
}
function byte_size(string3) {
  return new TextEncoder().encode(string3).length;
}
var MIN_I32 = -(2 ** 31);
var MAX_I32 = 2 ** 31 - 1;
var U32 = 2 ** 32;
var MAX_SAFE = Number.MAX_SAFE_INTEGER;
var MIN_SAFE = Number.MIN_SAFE_INTEGER;
function float_to_string(float3) {
  const string3 = float3.toString().replace("+", "");
  if (string3.indexOf(".") >= 0) {
    return string3;
  } else {
    const index4 = string3.indexOf("e");
    if (index4 >= 0) {
      return string3.slice(0, index4) + ".0" + string3.slice(index4);
    } else {
      return string3 + ".0";
    }
  }
}

class Inspector {
  #references = new Set;
  inspect(v) {
    const t = typeof v;
    if (v === true)
      return "True";
    if (v === false)
      return "False";
    if (v === null)
      return "//js(null)";
    if (v === undefined)
      return "Nil";
    if (t === "string")
      return this.#string(v);
    if (t === "bigint" || Number.isInteger(v))
      return v.toString();
    if (t === "number")
      return float_to_string(v);
    if (v instanceof UtfCodepoint)
      return this.#utfCodepoint(v);
    if (v instanceof BitArray)
      return this.#bit_array(v);
    if (v instanceof RegExp)
      return `//js(${v})`;
    if (v instanceof Date)
      return `//js(Date("${v.toISOString()}"))`;
    if (v instanceof globalThis.Error)
      return `//js(${v.toString()})`;
    if (v instanceof Function) {
      const args = [];
      for (const i of Array(v.length).keys())
        args.push(String.fromCharCode(i + 97));
      return `//fn(${args.join(", ")}) { ... }`;
    }
    if (this.#references.size === this.#references.add(v).size) {
      return "//js(circular reference)";
    }
    let printed;
    if (Array.isArray(v)) {
      printed = `#(${v.map((v2) => this.inspect(v2)).join(", ")})`;
    } else if (isList(v)) {
      printed = this.#list(v);
    } else if (v instanceof CustomType) {
      printed = this.#customType(v);
    } else if (v instanceof Dict) {
      printed = this.#dict(v);
    } else if (v instanceof Set) {
      return `//js(Set(${[...v].map((v2) => this.inspect(v2)).join(", ")}))`;
    } else {
      printed = this.#object(v);
    }
    this.#references.delete(v);
    return printed;
  }
  #object(v) {
    const name = Object.getPrototypeOf(v)?.constructor?.name || "Object";
    const props = [];
    for (const k of Object.keys(v)) {
      props.push(`${this.inspect(k)}: ${this.inspect(v[k])}`);
    }
    const body = props.length ? " " + props.join(", ") + " " : "";
    const head = name === "Object" ? "" : name + " ";
    return `//js(${head}{${body}})`;
  }
  #dict(map4) {
    let body = "dict.from_list([";
    let first2 = true;
    body = fold(map4, body, (body2, key, value) => {
      if (!first2)
        body2 = body2 + ", ";
      first2 = false;
      return body2 + "#(" + this.inspect(key) + ", " + this.inspect(value) + ")";
    });
    return body + "])";
  }
  #customType(record) {
    const props = Object.keys(record).map((label) => {
      const value = this.inspect(record[label]);
      return isNaN(parseInt(label)) ? `${label}: ${value}` : value;
    }).join(", ");
    return props ? `${record.constructor.name}(${props})` : record.constructor.name;
  }
  #list(list3) {
    if (List$isEmpty(list3)) {
      return "[]";
    }
    let char_out = 'charlist.from_string("';
    let list_out = "[";
    let current = list3;
    while (List$isNonEmpty(current)) {
      let element = current.head;
      current = current.tail;
      if (list_out !== "[") {
        list_out += ", ";
      }
      list_out += this.inspect(element);
      if (char_out) {
        if (Number.isInteger(element) && element >= 32 && element <= 126) {
          char_out += String.fromCharCode(element);
        } else {
          char_out = null;
        }
      }
    }
    if (char_out) {
      return char_out + '")';
    } else {
      return list_out + "]";
    }
  }
  #string(str) {
    let new_str = '"';
    for (let i = 0;i < str.length; i++) {
      const char = str[i];
      switch (char) {
        case `
`:
          new_str += "\\n";
          break;
        case "\r":
          new_str += "\\r";
          break;
        case "\t":
          new_str += "\\t";
          break;
        case "\f":
          new_str += "\\f";
          break;
        case "\\":
          new_str += "\\\\";
          break;
        case '"':
          new_str += "\\\"";
          break;
        default:
          if (char < " " || char > "~" && char < " ") {
            new_str += "\\u{" + char.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0") + "}";
          } else {
            new_str += char;
          }
      }
    }
    new_str += '"';
    return new_str;
  }
  #utfCodepoint(codepoint2) {
    return `//utfcodepoint(${String.fromCodePoint(codepoint2.value)})`;
  }
  #bit_array(bits2) {
    if (bits2.bitSize === 0) {
      return "<<>>";
    }
    let acc = "<<";
    for (let i = 0;i < bits2.byteSize - 1; i++) {
      acc += bits2.byteAt(i).toString();
      acc += ", ";
    }
    if (bits2.byteSize * 8 === bits2.bitSize) {
      acc += bits2.byteAt(bits2.byteSize - 1).toString();
    } else {
      const trailingBitsCount = bits2.bitSize % 8;
      acc += bits2.byteAt(bits2.byteSize - 1) >> 8 - trailingBitsCount;
      acc += `:size(${trailingBitsCount})`;
    }
    acc += ">>";
    return acc;
  }
}
function index2(data2, key) {
  if (data2 instanceof Dict) {
    const result = get(data2, key);
    return Result$Ok(result.isOk() ? new Some(result[0]) : new None);
  }
  if (data2 instanceof WeakMap || data2 instanceof Map) {
    const token = {};
    const entry = data2.get(key, token);
    if (entry === token)
      return Result$Ok(new None);
    return Result$Ok(new Some(entry));
  }
  const key_is_int = Number.isInteger(key);
  if (key_is_int && key >= 0 && key < 8 && isList(data2)) {
    let i = 0;
    for (const value of data2) {
      if (i === key)
        return Result$Ok(new Some(value));
      i++;
    }
    return Result$Error("Indexable");
  }
  if (key_is_int && Array.isArray(data2) || data2 && typeof data2 === "object" || data2 && Object.getPrototypeOf(data2) === Object.prototype) {
    if (key in data2)
      return Result$Ok(new Some(data2[key]));
    return Result$Ok(new None);
  }
  return Result$Error(key_is_int ? "Indexable" : "Dict");
}
function list(data2, decode, pushPath, index4, emptyList) {
  if (!(isList(data2) || Array.isArray(data2))) {
    const error = DecodeError$DecodeError("List", classify_dynamic(data2), emptyList);
    return [emptyList, arrayToList([error])];
  }
  const decoded = [];
  for (const element of data2) {
    const layer = decode(element);
    const [out, errors] = layer;
    if (List$isNonEmpty(errors)) {
      const [_, errors2] = pushPath(layer, index4.toString());
      return [emptyList, errors2];
    }
    decoded.push(out);
    index4++;
  }
  return [arrayToList(decoded), emptyList];
}
function float(data2) {
  if (typeof data2 === "number")
    return Result$Ok(data2);
  return Result$Error(0);
}
function int(data2) {
  if (Number.isInteger(data2))
    return Result$Ok(data2);
  return Result$Error(0);
}
function string(data2) {
  if (typeof data2 === "string")
    return Result$Ok(data2);
  return Result$Error("");
}
function arrayToList(array) {
  let list3 = List$Empty();
  let i = array.length;
  while (i--) {
    list3 = List$NonEmpty(array[i], list3);
  }
  return list3;
}
function isList(data2) {
  return List$isEmpty(data2) || List$isNonEmpty(data2);
}
function isResult(data2) {
  return Result$isOk(data2) || Result$isError(data2);
}

// build/dev/javascript/gleam_stdlib/gleam/int.mjs
function modulo(dividend, divisor) {
  if (divisor === 0) {
    return new Error2(undefined);
  } else {
    let remainder$1 = remainderInt(dividend, divisor);
    let $ = remainder$1 * divisor < 0;
    if ($) {
      return new Ok(remainder$1 + divisor);
    } else {
      return new Ok(remainder$1);
    }
  }
}
// build/dev/javascript/gleam_stdlib/gleam/result.mjs
function map_error(result, fun) {
  if (result instanceof Ok) {
    return result;
  } else {
    let error = result[0];
    return new Error2(fun(error));
  }
}
function try$(result, fun) {
  if (result instanceof Ok) {
    let x = result[0];
    return fun(x);
  } else {
    return result;
  }
}
// build/dev/javascript/gleam_stdlib/gleam/bool.mjs
function guard(requirement, consequence, alternative) {
  if (requirement) {
    return consequence;
  } else {
    return alternative();
  }
}

// build/dev/javascript/gleam_stdlib/gleam/function.mjs
function identity2(x) {
  return x;
}
// build/dev/javascript/gleam_json/gleam_json_ffi.mjs
function json_to_string(json) {
  return JSON.stringify(json);
}
function object(entries) {
  return Object.fromEntries(entries);
}
function identity3(x) {
  return x;
}
function array(list3) {
  const array2 = [];
  while (List$isNonEmpty(list3)) {
    array2.push(List$NonEmpty$first(list3));
    list3 = List$NonEmpty$rest(list3);
  }
  return array2;
}
function decode(string3) {
  try {
    const result = JSON.parse(string3);
    return Result$Ok(result);
  } catch (err) {
    return Result$Error(getJsonDecodeError(err, string3));
  }
}
function getJsonDecodeError(stdErr, json) {
  if (isUnexpectedEndOfInput(stdErr))
    return DecodeError$UnexpectedEndOfInput();
  return toUnexpectedByteError(stdErr, json);
}
function isUnexpectedEndOfInput(err) {
  const unexpectedEndOfInputRegex = /((unexpected (end|eof))|(end of data)|(unterminated string)|(json( parse error|\.parse)\: expected '(\:|\}|\])'))/i;
  return unexpectedEndOfInputRegex.test(err.message);
}
function toUnexpectedByteError(err, json) {
  let converters = [
    v8UnexpectedByteError,
    oldV8UnexpectedByteError,
    jsCoreUnexpectedByteError,
    spidermonkeyUnexpectedByteError
  ];
  for (let converter of converters) {
    let result = converter(err, json);
    if (result)
      return result;
  }
  return DecodeError$UnexpectedByte("");
}
function v8UnexpectedByteError(err) {
  const regex = /unexpected token '(.)', ".+" is not valid JSON/i;
  const match = regex.exec(err.message);
  if (!match)
    return null;
  const byte = toHex(match[1]);
  return DecodeError$UnexpectedByte(byte);
}
function oldV8UnexpectedByteError(err) {
  const regex = /unexpected token (.) in JSON at position (\d+)/i;
  const match = regex.exec(err.message);
  if (!match)
    return null;
  const byte = toHex(match[1]);
  return DecodeError$UnexpectedByte(byte);
}
function spidermonkeyUnexpectedByteError(err, json) {
  const regex = /(unexpected character|expected .*) at line (\d+) column (\d+)/i;
  const match = regex.exec(err.message);
  if (!match)
    return null;
  const line = Number(match[2]);
  const column = Number(match[3]);
  const position = getPositionFromMultiline(line, column, json);
  const byte = toHex(json[position]);
  return DecodeError$UnexpectedByte(byte);
}
function jsCoreUnexpectedByteError(err) {
  const regex = /unexpected (identifier|token) "(.)"/i;
  const match = regex.exec(err.message);
  if (!match)
    return null;
  const byte = toHex(match[2]);
  return DecodeError$UnexpectedByte(byte);
}
function toHex(char) {
  return "0x" + char.charCodeAt(0).toString(16).toUpperCase();
}
function getPositionFromMultiline(line, column, string3) {
  if (line === 1)
    return column - 1;
  let currentLn = 1;
  let position = 0;
  string3.split("").find((char, idx) => {
    if (char === `
`)
      currentLn += 1;
    if (currentLn === line) {
      position = idx + column;
      return true;
    }
    return false;
  });
  return position;
}

// build/dev/javascript/gleam_json/gleam/json.mjs
class UnexpectedEndOfInput extends CustomType {
}
var DecodeError$UnexpectedEndOfInput = () => new UnexpectedEndOfInput;
class UnexpectedByte extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
var DecodeError$UnexpectedByte = ($0) => new UnexpectedByte($0);
class UnableToDecode extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
function do_parse(json, decoder) {
  return try$(decode(json), (dynamic_value) => {
    let _pipe = run(dynamic_value, decoder);
    return map_error(_pipe, (var0) => {
      return new UnableToDecode(var0);
    });
  });
}
function parse(json, decoder) {
  return do_parse(json, decoder);
}
function to_string2(json) {
  return json_to_string(json);
}
function string3(input) {
  return identity3(input);
}
function int3(input) {
  return identity3(input);
}
function object2(entries) {
  return object(entries);
}
function preprocessed_array(from2) {
  return array(from2);
}
function array2(entries, inner_type) {
  let _pipe = entries;
  let _pipe$1 = map2(_pipe, inner_type);
  return preprocessed_array(_pipe$1);
}
// build/dev/javascript/houdini/houdini.ffi.mjs
function escape(string4) {
  return string4.replaceAll(/[><&"']/g, (replaced) => {
    switch (replaced) {
      case ">":
        return "&gt;";
      case "<":
        return "&lt;";
      case "'":
        return "&#39;";
      case "&":
        return "&amp;";
      case '"':
        return "&quot;";
      default:
        return replaced;
    }
  });
}

// build/dev/javascript/lustre/lustre/internals/constants.mjs
var empty_list = /* @__PURE__ */ toList([]);
var error_nil = /* @__PURE__ */ new Error2(undefined);

// build/dev/javascript/lustre/lustre/vdom/vattr.ffi.mjs
var GT = /* @__PURE__ */ Order$Gt();
var LT = /* @__PURE__ */ Order$Lt();
var EQ = /* @__PURE__ */ Order$Eq();
function compare2(a, b) {
  if (a.name === b.name) {
    return EQ;
  } else if (a.name < b.name) {
    return LT;
  } else {
    return GT;
  }
}

// build/dev/javascript/lustre/lustre/vdom/vattr.mjs
class Attribute extends CustomType {
  constructor(kind, name, value) {
    super();
    this.kind = kind;
    this.name = name;
    this.value = value;
  }
}
class Property extends CustomType {
  constructor(kind, name, value) {
    super();
    this.kind = kind;
    this.name = name;
    this.value = value;
  }
}
class Event2 extends CustomType {
  constructor(kind, name, handler, include, prevent_default, stop_propagation, debounce, throttle) {
    super();
    this.kind = kind;
    this.name = name;
    this.handler = handler;
    this.include = include;
    this.prevent_default = prevent_default;
    this.stop_propagation = stop_propagation;
    this.debounce = debounce;
    this.throttle = throttle;
  }
}
class Handler extends CustomType {
  constructor(prevent_default, stop_propagation, message) {
    super();
    this.prevent_default = prevent_default;
    this.stop_propagation = stop_propagation;
    this.message = message;
  }
}
class Never extends CustomType {
  constructor(kind) {
    super();
    this.kind = kind;
  }
}
var attribute_kind = 0;
var property_kind = 1;
var event_kind = 2;
var never_kind = 0;
var never = /* @__PURE__ */ new Never(never_kind);
var always_kind = 2;
function attribute(name, value) {
  return new Attribute(attribute_kind, name, value);
}
function property(name, value) {
  return new Property(property_kind, name, value);
}
function event(name, handler, include, prevent_default, stop_propagation, debounce, throttle) {
  return new Event2(event_kind, name, handler, include, prevent_default, stop_propagation, debounce, throttle);
}
function merge(loop$attributes, loop$merged) {
  while (true) {
    let attributes = loop$attributes;
    let merged = loop$merged;
    if (attributes instanceof Empty) {
      return merged;
    } else {
      let $ = attributes.head;
      if ($ instanceof Attribute) {
        let $1 = $.name;
        if ($1 === "") {
          let rest = attributes.tail;
          loop$attributes = rest;
          loop$merged = merged;
        } else if ($1 === "class") {
          let $2 = $.value;
          if ($2 === "") {
            let rest = attributes.tail;
            loop$attributes = rest;
            loop$merged = merged;
          } else {
            let $3 = attributes.tail;
            if ($3 instanceof Empty) {
              let attribute$1 = $;
              let rest = $3;
              loop$attributes = rest;
              loop$merged = prepend(attribute$1, merged);
            } else {
              let $4 = $3.head;
              if ($4 instanceof Attribute) {
                let $5 = $4.name;
                if ($5 === "class") {
                  let kind = $.kind;
                  let class1 = $2;
                  let rest = $3.tail;
                  let class2 = $4.value;
                  let value = class1 + " " + class2;
                  let attribute$1 = new Attribute(kind, "class", value);
                  loop$attributes = prepend(attribute$1, rest);
                  loop$merged = merged;
                } else {
                  let attribute$1 = $;
                  let rest = $3;
                  loop$attributes = rest;
                  loop$merged = prepend(attribute$1, merged);
                }
              } else {
                let attribute$1 = $;
                let rest = $3;
                loop$attributes = rest;
                loop$merged = prepend(attribute$1, merged);
              }
            }
          }
        } else if ($1 === "style") {
          let $2 = $.value;
          if ($2 === "") {
            let rest = attributes.tail;
            loop$attributes = rest;
            loop$merged = merged;
          } else {
            let $3 = attributes.tail;
            if ($3 instanceof Empty) {
              let attribute$1 = $;
              let rest = $3;
              loop$attributes = rest;
              loop$merged = prepend(attribute$1, merged);
            } else {
              let $4 = $3.head;
              if ($4 instanceof Attribute) {
                let $5 = $4.name;
                if ($5 === "style") {
                  let kind = $.kind;
                  let style1 = $2;
                  let rest = $3.tail;
                  let style2 = $4.value;
                  let value = style1 + ";" + style2;
                  let attribute$1 = new Attribute(kind, "style", value);
                  loop$attributes = prepend(attribute$1, rest);
                  loop$merged = merged;
                } else {
                  let attribute$1 = $;
                  let rest = $3;
                  loop$attributes = rest;
                  loop$merged = prepend(attribute$1, merged);
                }
              } else {
                let attribute$1 = $;
                let rest = $3;
                loop$attributes = rest;
                loop$merged = prepend(attribute$1, merged);
              }
            }
          }
        } else {
          let attribute$1 = $;
          let rest = attributes.tail;
          loop$attributes = rest;
          loop$merged = prepend(attribute$1, merged);
        }
      } else {
        let attribute$1 = $;
        let rest = attributes.tail;
        loop$attributes = rest;
        loop$merged = prepend(attribute$1, merged);
      }
    }
  }
}
function prepare(attributes) {
  if (attributes instanceof Empty) {
    return attributes;
  } else {
    let $ = attributes.tail;
    if ($ instanceof Empty) {
      return attributes;
    } else {
      let _pipe = attributes;
      let _pipe$1 = sort(_pipe, (a, b) => {
        return compare2(b, a);
      });
      return merge(_pipe$1, empty_list);
    }
  }
}

// build/dev/javascript/lustre/lustre/attribute.mjs
function attribute2(name, value) {
  return attribute(name, value);
}
function property2(name, value) {
  return property(name, value);
}
function class$(name) {
  return attribute2("class", name);
}
function style(property3, value) {
  if (property3 === "") {
    return class$("");
  } else if (value === "") {
    return class$("");
  } else {
    return attribute2("style", property3 + ":" + value + ";");
  }
}
function title(text) {
  return attribute2("title", text);
}
function placeholder(text) {
  return attribute2("placeholder", text);
}
function type_(control_type) {
  return attribute2("type", control_type);
}
function value(control_value) {
  return attribute2("value", control_value);
}
function aria(name, value2) {
  return attribute2("aria-" + name, value2);
}
function aria_hidden(value2) {
  return aria("hidden", (() => {
    if (value2) {
      return "true";
    } else {
      return "false";
    }
  })());
}
function aria_label(value2) {
  return aria("label", value2);
}
function aria_pressed(value2) {
  return aria("pressed", value2);
}

// build/dev/javascript/lustre/lustre/effect.mjs
class Effect extends CustomType {
  constructor(synchronous, before_paint, after_paint) {
    super();
    this.synchronous = synchronous;
    this.before_paint = before_paint;
    this.after_paint = after_paint;
  }
}

class Actions extends CustomType {
  constructor(dispatch, emit, select, root, provide) {
    super();
    this.dispatch = dispatch;
    this.emit = emit;
    this.select = select;
    this.root = root;
    this.provide = provide;
  }
}
var empty = /* @__PURE__ */ new Effect(/* @__PURE__ */ toList([]), /* @__PURE__ */ toList([]), /* @__PURE__ */ toList([]));
function none() {
  return empty;
}
function from2(effect) {
  let task = (actions) => {
    let dispatch = actions.dispatch;
    return effect(dispatch);
  };
  return new Effect(toList([task]), empty.before_paint, empty.after_paint);
}
function batch(effects) {
  return fold2(effects, empty, (acc, eff) => {
    return new Effect(fold2(eff.synchronous, acc.synchronous, prepend2), fold2(eff.before_paint, acc.before_paint, prepend2), fold2(eff.after_paint, acc.after_paint, prepend2));
  });
}
function perform(effect, dispatch, emit, select, root, provide) {
  let actions = new Actions(dispatch, emit, select, root, provide);
  return each(effect.synchronous, (run2) => {
    return run2(actions);
  });
}

// build/dev/javascript/lustre/lustre/internals/mutable_map.ffi.mjs
function empty2() {
  return null;
}
function get2(map4, key) {
  return map4?.get(key);
}
function get_or_compute(map4, key, compute) {
  return map4?.get(key) ?? compute();
}
function has_key(map4, key) {
  return map4 && map4.has(key);
}
function insert2(map4, key, value2) {
  map4 ??= new Map;
  map4.set(key, value2);
  return map4;
}
function remove(map4, key) {
  map4?.delete(key);
  return map4;
}

// build/dev/javascript/lustre/lustre/internals/ref.ffi.mjs
function sameValueZero(x, y) {
  if (typeof x === "number" && typeof y === "number") {
    return x === y || x !== x && y !== y;
  }
  return x === y;
}

// build/dev/javascript/lustre/lustre/internals/ref.mjs
function equal_lists(loop$xs, loop$ys) {
  while (true) {
    let xs = loop$xs;
    let ys = loop$ys;
    if (xs instanceof Empty) {
      if (ys instanceof Empty) {
        return true;
      } else {
        return false;
      }
    } else if (ys instanceof Empty) {
      return false;
    } else {
      let x = xs.head;
      let xs$1 = xs.tail;
      let y = ys.head;
      let ys$1 = ys.tail;
      let $ = sameValueZero(x, y);
      if ($) {
        loop$xs = xs$1;
        loop$ys = ys$1;
      } else {
        return $;
      }
    }
  }
}

// build/dev/javascript/lustre/lustre/vdom/vnode.mjs
class Fragment extends CustomType {
  constructor(kind, key, children, keyed_children) {
    super();
    this.kind = kind;
    this.key = key;
    this.children = children;
    this.keyed_children = keyed_children;
  }
}
class Element extends CustomType {
  constructor(kind, key, namespace, tag, attributes, children, keyed_children, self_closing, void$) {
    super();
    this.kind = kind;
    this.key = key;
    this.namespace = namespace;
    this.tag = tag;
    this.attributes = attributes;
    this.children = children;
    this.keyed_children = keyed_children;
    this.self_closing = self_closing;
    this.void = void$;
  }
}
class Text extends CustomType {
  constructor(kind, key, content) {
    super();
    this.kind = kind;
    this.key = key;
    this.content = content;
  }
}
class UnsafeInnerHtml extends CustomType {
  constructor(kind, key, namespace, tag, attributes, inner_html) {
    super();
    this.kind = kind;
    this.key = key;
    this.namespace = namespace;
    this.tag = tag;
    this.attributes = attributes;
    this.inner_html = inner_html;
  }
}
class Map2 extends CustomType {
  constructor(kind, key, mapper, child) {
    super();
    this.kind = kind;
    this.key = key;
    this.mapper = mapper;
    this.child = child;
  }
}
class Memo extends CustomType {
  constructor(kind, key, dependencies, view) {
    super();
    this.kind = kind;
    this.key = key;
    this.dependencies = dependencies;
    this.view = view;
  }
}
var fragment_kind = 0;
var element_kind = 1;
var text_kind = 2;
var unsafe_inner_html_kind = 3;
var map_kind = 4;
var memo_kind = 5;
function fragment(key, children, keyed_children) {
  return new Fragment(fragment_kind, key, children, keyed_children);
}
function element(key, namespace, tag, attributes, children, keyed_children, self_closing, void$) {
  return new Element(element_kind, key, namespace, tag, prepare(attributes), children, keyed_children, self_closing, void$);
}
function is_void_html_element(tag, namespace) {
  if (namespace === "") {
    if (tag === "area") {
      return true;
    } else if (tag === "base") {
      return true;
    } else if (tag === "br") {
      return true;
    } else if (tag === "col") {
      return true;
    } else if (tag === "embed") {
      return true;
    } else if (tag === "hr") {
      return true;
    } else if (tag === "img") {
      return true;
    } else if (tag === "input") {
      return true;
    } else if (tag === "link") {
      return true;
    } else if (tag === "meta") {
      return true;
    } else if (tag === "param") {
      return true;
    } else if (tag === "source") {
      return true;
    } else if (tag === "track") {
      return true;
    } else if (tag === "wbr") {
      return true;
    } else {
      return false;
    }
  } else {
    return false;
  }
}
function text(key, content) {
  return new Text(text_kind, key, content);
}
function map4(element2, mapper) {
  if (element2 instanceof Map2) {
    let child_mapper = element2.mapper;
    return new Map2(map_kind, element2.key, (handler) => {
      return identity2(mapper)(child_mapper(handler));
    }, identity2(element2.child));
  } else {
    return new Map2(map_kind, element2.key, identity2(mapper), identity2(element2));
  }
}
function memo(key, dependencies, view) {
  return new Memo(memo_kind, key, dependencies, view);
}
function to_keyed(key, node) {
  if (node instanceof Fragment) {
    return new Fragment(node.kind, key, node.children, node.keyed_children);
  } else if (node instanceof Element) {
    return new Element(node.kind, key, node.namespace, node.tag, node.attributes, node.children, node.keyed_children, node.self_closing, node.void);
  } else if (node instanceof Text) {
    return new Text(node.kind, key, node.content);
  } else if (node instanceof UnsafeInnerHtml) {
    return new UnsafeInnerHtml(node.kind, key, node.namespace, node.tag, node.attributes, node.inner_html);
  } else if (node instanceof Map2) {
    let child = node.child;
    return new Map2(node.kind, key, node.mapper, to_keyed(key, child));
  } else {
    let view = node.view;
    return new Memo(node.kind, key, node.dependencies, () => {
      return to_keyed(key, view());
    });
  }
}

// build/dev/javascript/lustre/lustre/element.mjs
function element2(tag, attributes, children) {
  return element("", "", tag, attributes, children, empty2(), false, is_void_html_element(tag, ""));
}
function namespaced(namespace, tag, attributes, children) {
  return element("", namespace, tag, attributes, children, empty2(), false, is_void_html_element(tag, namespace));
}
function text2(content) {
  return text("", content);
}
function none2() {
  return text("", "");
}
function memo2(dependencies, view) {
  return memo("", dependencies, view);
}
function ref(value2) {
  return identity2(value2);
}
function map5(element3, f) {
  return map4(element3, f);
}

// build/dev/javascript/lustre/lustre/element/html.mjs
function text3(content) {
  return text2(content);
}
function article(attrs, children) {
  return element2("article", attrs, children);
}
function aside(attrs, children) {
  return element2("aside", attrs, children);
}
function header(attrs, children) {
  return element2("header", attrs, children);
}
function h1(attrs, children) {
  return element2("h1", attrs, children);
}
function h2(attrs, children) {
  return element2("h2", attrs, children);
}
function h3(attrs, children) {
  return element2("h3", attrs, children);
}
function nav(attrs, children) {
  return element2("nav", attrs, children);
}
function section(attrs, children) {
  return element2("section", attrs, children);
}
function dd(attrs, children) {
  return element2("dd", attrs, children);
}
function div(attrs, children) {
  return element2("div", attrs, children);
}
function dl(attrs, children) {
  return element2("dl", attrs, children);
}
function dt(attrs, children) {
  return element2("dt", attrs, children);
}
function li(attrs, children) {
  return element2("li", attrs, children);
}
function p(attrs, children) {
  return element2("p", attrs, children);
}
function pre(attrs, children) {
  return element2("pre", attrs, children);
}
function ul(attrs, children) {
  return element2("ul", attrs, children);
}
function span(attrs, children) {
  return element2("span", attrs, children);
}
function button(attrs, children) {
  return element2("button", attrs, children);
}
function input(attrs) {
  return element2("input", attrs, empty_list);
}
function label(attrs, children) {
  return element2("label", attrs, children);
}
function textarea(attrs, content) {
  return element2("textarea", prepend(property2("value", string3(content)), attrs), toList([text2(content)]));
}

// build/dev/javascript/lustre/lustre/vdom/patch.mjs
class Patch extends CustomType {
  constructor(index4, removed, changes, children) {
    super();
    this.index = index4;
    this.removed = removed;
    this.changes = changes;
    this.children = children;
  }
}
class ReplaceText extends CustomType {
  constructor(kind, content) {
    super();
    this.kind = kind;
    this.content = content;
  }
}
class ReplaceInnerHtml extends CustomType {
  constructor(kind, inner_html) {
    super();
    this.kind = kind;
    this.inner_html = inner_html;
  }
}
class Update extends CustomType {
  constructor(kind, added, removed) {
    super();
    this.kind = kind;
    this.added = added;
    this.removed = removed;
  }
}
class Move extends CustomType {
  constructor(kind, key, before) {
    super();
    this.kind = kind;
    this.key = key;
    this.before = before;
  }
}
class Replace extends CustomType {
  constructor(kind, index4, with$) {
    super();
    this.kind = kind;
    this.index = index4;
    this.with = with$;
  }
}
class Remove extends CustomType {
  constructor(kind, index4) {
    super();
    this.kind = kind;
    this.index = index4;
  }
}
class Insert extends CustomType {
  constructor(kind, children, before) {
    super();
    this.kind = kind;
    this.children = children;
    this.before = before;
  }
}
var replace_text_kind = 0;
var replace_inner_html_kind = 1;
var update_kind = 2;
var move_kind = 3;
var remove_kind = 4;
var replace_kind = 5;
var insert_kind = 6;
function new$3(index4, removed, changes, children) {
  return new Patch(index4, removed, changes, children);
}
function replace_text(content) {
  return new ReplaceText(replace_text_kind, content);
}
function replace_inner_html(inner_html) {
  return new ReplaceInnerHtml(replace_inner_html_kind, inner_html);
}
function update(added, removed) {
  return new Update(update_kind, added, removed);
}
function move(key, before) {
  return new Move(move_kind, key, before);
}
function remove2(index4) {
  return new Remove(remove_kind, index4);
}
function replace2(index4, with$) {
  return new Replace(replace_kind, index4, with$);
}
function insert3(children, before) {
  return new Insert(insert_kind, children, before);
}

// build/dev/javascript/lustre/lustre/runtime/transport.mjs
class Mount extends CustomType {
  constructor(kind, open_shadow_root, will_adopt_styles, observed_attributes, observed_properties, requested_contexts, provided_contexts, vdom, memos) {
    super();
    this.kind = kind;
    this.open_shadow_root = open_shadow_root;
    this.will_adopt_styles = will_adopt_styles;
    this.observed_attributes = observed_attributes;
    this.observed_properties = observed_properties;
    this.requested_contexts = requested_contexts;
    this.provided_contexts = provided_contexts;
    this.vdom = vdom;
    this.memos = memos;
  }
}
class Reconcile extends CustomType {
  constructor(kind, patch, memos) {
    super();
    this.kind = kind;
    this.patch = patch;
    this.memos = memos;
  }
}
class Emit extends CustomType {
  constructor(kind, name, data2) {
    super();
    this.kind = kind;
    this.name = name;
    this.data = data2;
  }
}
class Provide extends CustomType {
  constructor(kind, key, value2) {
    super();
    this.kind = kind;
    this.key = key;
    this.value = value2;
  }
}
class Batch extends CustomType {
  constructor(kind, messages) {
    super();
    this.kind = kind;
    this.messages = messages;
  }
}
var ServerMessage$isBatch = (value2) => value2 instanceof Batch;
class AttributeChanged extends CustomType {
  constructor(kind, name, value2) {
    super();
    this.kind = kind;
    this.name = name;
    this.value = value2;
  }
}
var ServerMessage$isAttributeChanged = (value2) => value2 instanceof AttributeChanged;
class PropertyChanged extends CustomType {
  constructor(kind, name, value2) {
    super();
    this.kind = kind;
    this.name = name;
    this.value = value2;
  }
}
var ServerMessage$isPropertyChanged = (value2) => value2 instanceof PropertyChanged;
class EventFired extends CustomType {
  constructor(kind, path, name, event2) {
    super();
    this.kind = kind;
    this.path = path;
    this.name = name;
    this.event = event2;
  }
}
var ServerMessage$isEventFired = (value2) => value2 instanceof EventFired;
class ContextProvided extends CustomType {
  constructor(kind, key, value2) {
    super();
    this.kind = kind;
    this.key = key;
    this.value = value2;
  }
}
var ServerMessage$isContextProvided = (value2) => value2 instanceof ContextProvided;
var mount_kind = 0;
var reconcile_kind = 1;
var emit_kind = 2;
var provide_kind = 3;
function mount(open_shadow_root, will_adopt_styles, observed_attributes, observed_properties, requested_contexts, provided_contexts, vdom, memos) {
  return new Mount(mount_kind, open_shadow_root, will_adopt_styles, observed_attributes, observed_properties, requested_contexts, provided_contexts, vdom, memos);
}
function reconcile(patch, memos) {
  return new Reconcile(reconcile_kind, patch, memos);
}
function emit(name, data2) {
  return new Emit(emit_kind, name, data2);
}
function provide(key, value2) {
  return new Provide(provide_kind, key, value2);
}

// build/dev/javascript/lustre/lustre/vdom/path.mjs
class Root extends CustomType {
}

class Key extends CustomType {
  constructor(key, parent) {
    super();
    this.key = key;
    this.parent = parent;
  }
}

class Index extends CustomType {
  constructor(index4, parent) {
    super();
    this.index = index4;
    this.parent = parent;
  }
}

class Subtree extends CustomType {
  constructor(parent) {
    super();
    this.parent = parent;
  }
}
var separator_subtree = "\r";
var separator_element = "\t";
var separator_event = `
`;
var root = /* @__PURE__ */ new Root;
function finish_to_string(acc) {
  if (acc instanceof Empty) {
    return "";
  } else {
    let segments = acc.tail;
    return concat2(segments);
  }
}
function do_to_string(loop$full, loop$path, loop$acc) {
  while (true) {
    let full = loop$full;
    let path = loop$path;
    let acc = loop$acc;
    if (path instanceof Root) {
      return finish_to_string(acc);
    } else if (path instanceof Key) {
      let key = path.key;
      let parent = path.parent;
      loop$full = full;
      loop$path = parent;
      loop$acc = prepend(separator_element, prepend(key, acc));
    } else if (path instanceof Index) {
      let index4 = path.index;
      let parent = path.parent;
      let acc$1 = prepend(separator_element, prepend(to_string(index4), acc));
      loop$full = full;
      loop$path = parent;
      loop$acc = acc$1;
    } else if (!full) {
      return finish_to_string(acc);
    } else {
      let parent = path.parent;
      if (acc instanceof Empty) {
        loop$full = full;
        loop$path = parent;
        loop$acc = acc;
      } else {
        let acc$1 = acc.tail;
        loop$full = full;
        loop$path = parent;
        loop$acc = prepend(separator_subtree, acc$1);
      }
    }
  }
}
function to_string4(path) {
  return do_to_string(true, path, empty_list);
}
function do_matches(loop$path, loop$candidates) {
  while (true) {
    let path = loop$path;
    let candidates = loop$candidates;
    if (candidates instanceof Empty) {
      return false;
    } else {
      let candidate = candidates.head;
      let rest = candidates.tail;
      let $ = starts_with(path, candidate);
      if ($) {
        return $;
      } else {
        loop$path = path;
        loop$candidates = rest;
      }
    }
  }
}
function matches(path, candidates) {
  if (candidates instanceof Empty) {
    return false;
  } else {
    return do_matches(to_string4(path), candidates);
  }
}
function split_subtree_path(path) {
  return split2(path, separator_subtree);
}
function add2(parent, index4, key) {
  if (key === "") {
    return new Index(index4, parent);
  } else {
    return new Key(key, parent);
  }
}
function subtree(path) {
  return new Subtree(path);
}
function event2(path, event3) {
  return do_to_string(false, path, prepend(separator_event, prepend(event3, empty_list)));
}
function child(path) {
  return do_to_string(false, path, empty_list);
}

// build/dev/javascript/lustre/lustre/vdom/cache.mjs
class Cache extends CustomType {
  constructor(events, vdoms, old_vdoms, dispatched_paths, next_dispatched_paths) {
    super();
    this.events = events;
    this.vdoms = vdoms;
    this.old_vdoms = old_vdoms;
    this.dispatched_paths = dispatched_paths;
    this.next_dispatched_paths = next_dispatched_paths;
  }
}

class Events extends CustomType {
  constructor(handlers, children) {
    super();
    this.handlers = handlers;
    this.children = children;
  }
}

class Child extends CustomType {
  constructor(mapper, events) {
    super();
    this.mapper = mapper;
    this.events = events;
  }
}

class AddedChildren extends CustomType {
  constructor(handlers, children, vdoms) {
    super();
    this.handlers = handlers;
    this.children = children;
    this.vdoms = vdoms;
  }
}

class DecodedEvent extends CustomType {
  constructor(path, handler) {
    super();
    this.path = path;
    this.handler = handler;
  }
}

class DispatchedEvent extends CustomType {
  constructor(path) {
    super();
    this.path = path;
  }
}
function compose_mapper(mapper, child_mapper) {
  return (msg) => {
    return mapper(child_mapper(msg));
  };
}
function new_events() {
  return new Events(empty2(), empty2());
}
function new$4() {
  return new Cache(new_events(), empty2(), empty2(), empty_list, empty_list);
}
function do_add_event(handlers, path, name, handler) {
  return insert2(handlers, event2(path, name), handler);
}
function add_attributes(handlers, path, attributes) {
  return fold2(attributes, handlers, (events, attribute3) => {
    if (attribute3 instanceof Event2) {
      let name = attribute3.name;
      let handler = attribute3.handler;
      return do_add_event(events, path, name, handler);
    } else {
      return events;
    }
  });
}
function do_add_children(loop$handlers, loop$children, loop$vdoms, loop$parent, loop$child_index, loop$nodes) {
  while (true) {
    let handlers = loop$handlers;
    let children = loop$children;
    let vdoms = loop$vdoms;
    let parent = loop$parent;
    let child_index = loop$child_index;
    let nodes = loop$nodes;
    let next = child_index + 1;
    if (nodes instanceof Empty) {
      return new AddedChildren(handlers, children, vdoms);
    } else {
      let $ = nodes.head;
      if ($ instanceof Fragment) {
        let rest = nodes.tail;
        let key = $.key;
        let nodes$1 = $.children;
        let path = add2(parent, child_index, key);
        let $1 = do_add_children(handlers, children, vdoms, path, 0, nodes$1);
        let handlers$1;
        let children$1;
        let vdoms$1;
        handlers$1 = $1.handlers;
        children$1 = $1.children;
        vdoms$1 = $1.vdoms;
        loop$handlers = handlers$1;
        loop$children = children$1;
        loop$vdoms = vdoms$1;
        loop$parent = parent;
        loop$child_index = next;
        loop$nodes = rest;
      } else if ($ instanceof Element) {
        let rest = nodes.tail;
        let key = $.key;
        let attributes = $.attributes;
        let nodes$1 = $.children;
        let path = add2(parent, child_index, key);
        let handlers$1 = add_attributes(handlers, path, attributes);
        let $1 = do_add_children(handlers$1, children, vdoms, path, 0, nodes$1);
        let handlers$2;
        let children$1;
        let vdoms$1;
        handlers$2 = $1.handlers;
        children$1 = $1.children;
        vdoms$1 = $1.vdoms;
        loop$handlers = handlers$2;
        loop$children = children$1;
        loop$vdoms = vdoms$1;
        loop$parent = parent;
        loop$child_index = next;
        loop$nodes = rest;
      } else if ($ instanceof Text) {
        let rest = nodes.tail;
        loop$handlers = handlers;
        loop$children = children;
        loop$vdoms = vdoms;
        loop$parent = parent;
        loop$child_index = next;
        loop$nodes = rest;
      } else if ($ instanceof UnsafeInnerHtml) {
        let rest = nodes.tail;
        let key = $.key;
        let attributes = $.attributes;
        let path = add2(parent, child_index, key);
        let handlers$1 = add_attributes(handlers, path, attributes);
        loop$handlers = handlers$1;
        loop$children = children;
        loop$vdoms = vdoms;
        loop$parent = parent;
        loop$child_index = next;
        loop$nodes = rest;
      } else if ($ instanceof Map2) {
        let rest = nodes.tail;
        let key = $.key;
        let mapper = $.mapper;
        let child2 = $.child;
        let path = add2(parent, child_index, key);
        let added = do_add_children(empty2(), empty2(), vdoms, subtree(path), 0, prepend(child2, empty_list));
        let vdoms$1 = added.vdoms;
        let child_events = new Events(added.handlers, added.children);
        let child$1 = new Child(mapper, child_events);
        let children$1 = insert2(children, child(path), child$1);
        loop$handlers = handlers;
        loop$children = children$1;
        loop$vdoms = vdoms$1;
        loop$parent = parent;
        loop$child_index = next;
        loop$nodes = rest;
      } else {
        let rest = nodes.tail;
        let view = $.view;
        let child_node = view();
        let vdoms$1 = insert2(vdoms, view, child_node);
        let next$1 = child_index;
        let rest$1 = prepend(child_node, rest);
        loop$handlers = handlers;
        loop$children = children;
        loop$vdoms = vdoms$1;
        loop$parent = parent;
        loop$child_index = next$1;
        loop$nodes = rest$1;
      }
    }
  }
}
function add_children(cache, events, path, child_index, nodes) {
  let vdoms = cache.vdoms;
  let handlers;
  let children;
  handlers = events.handlers;
  children = events.children;
  let $ = do_add_children(handlers, children, vdoms, path, child_index, nodes);
  let handlers$1;
  let children$1;
  let vdoms$1;
  handlers$1 = $.handlers;
  children$1 = $.children;
  vdoms$1 = $.vdoms;
  return [
    new Cache(cache.events, vdoms$1, cache.old_vdoms, cache.dispatched_paths, cache.next_dispatched_paths),
    new Events(handlers$1, children$1)
  ];
}
function add_child(cache, events, parent, index4, child2) {
  let children = prepend(child2, empty_list);
  return add_children(cache, events, parent, index4, children);
}
function from_node(root2) {
  let cache = new$4();
  let $ = add_child(cache, cache.events, root, 0, root2);
  let cache$1;
  let events$1;
  cache$1 = $[0];
  events$1 = $[1];
  return new Cache(events$1, cache$1.vdoms, cache$1.old_vdoms, cache$1.dispatched_paths, cache$1.next_dispatched_paths);
}
function tick(cache) {
  return new Cache(cache.events, empty2(), cache.vdoms, cache.next_dispatched_paths, empty_list);
}
function events(cache) {
  return cache.events;
}
function update_events(cache, events2) {
  return new Cache(events2, cache.vdoms, cache.old_vdoms, cache.dispatched_paths, cache.next_dispatched_paths);
}
function memos(cache) {
  return cache.vdoms;
}
function get_old_memo(cache, old, new$5) {
  return get_or_compute(cache.old_vdoms, old, new$5);
}
function keep_memo(cache, old, new$5) {
  let node = get_or_compute(cache.old_vdoms, old, new$5);
  let vdoms = insert2(cache.vdoms, new$5, node);
  return new Cache(cache.events, vdoms, cache.old_vdoms, cache.dispatched_paths, cache.next_dispatched_paths);
}
function add_memo(cache, new$5, node) {
  let vdoms = insert2(cache.vdoms, new$5, node);
  return new Cache(cache.events, vdoms, cache.old_vdoms, cache.dispatched_paths, cache.next_dispatched_paths);
}
function get_subtree(events2, path, old_mapper) {
  let child2 = get_or_compute(events2.children, path, () => {
    return new Child(old_mapper, new_events());
  });
  return child2.events;
}
function update_subtree(parent, path, mapper, events2) {
  let new_child = new Child(mapper, events2);
  let children = insert2(parent.children, path, new_child);
  return new Events(parent.handlers, children);
}
function add_event(events2, path, name, handler) {
  let handlers = do_add_event(events2.handlers, path, name, handler);
  return new Events(handlers, events2.children);
}
function do_remove_event(handlers, path, name) {
  return remove(handlers, event2(path, name));
}
function remove_event(events2, path, name) {
  let handlers = do_remove_event(events2.handlers, path, name);
  return new Events(handlers, events2.children);
}
function remove_attributes(handlers, path, attributes) {
  return fold2(attributes, handlers, (events2, attribute3) => {
    if (attribute3 instanceof Event2) {
      let name = attribute3.name;
      return do_remove_event(events2, path, name);
    } else {
      return events2;
    }
  });
}
function do_remove_children(loop$handlers, loop$children, loop$vdoms, loop$parent, loop$index, loop$nodes) {
  while (true) {
    let handlers = loop$handlers;
    let children = loop$children;
    let vdoms = loop$vdoms;
    let parent = loop$parent;
    let index4 = loop$index;
    let nodes = loop$nodes;
    let next = index4 + 1;
    if (nodes instanceof Empty) {
      return new Events(handlers, children);
    } else {
      let $ = nodes.head;
      if ($ instanceof Fragment) {
        let rest = nodes.tail;
        let key = $.key;
        let nodes$1 = $.children;
        let path = add2(parent, index4, key);
        let $1 = do_remove_children(handlers, children, vdoms, path, 0, nodes$1);
        let handlers$1;
        let children$1;
        handlers$1 = $1.handlers;
        children$1 = $1.children;
        loop$handlers = handlers$1;
        loop$children = children$1;
        loop$vdoms = vdoms;
        loop$parent = parent;
        loop$index = next;
        loop$nodes = rest;
      } else if ($ instanceof Element) {
        let rest = nodes.tail;
        let key = $.key;
        let attributes = $.attributes;
        let nodes$1 = $.children;
        let path = add2(parent, index4, key);
        let handlers$1 = remove_attributes(handlers, path, attributes);
        let $1 = do_remove_children(handlers$1, children, vdoms, path, 0, nodes$1);
        let handlers$2;
        let children$1;
        handlers$2 = $1.handlers;
        children$1 = $1.children;
        loop$handlers = handlers$2;
        loop$children = children$1;
        loop$vdoms = vdoms;
        loop$parent = parent;
        loop$index = next;
        loop$nodes = rest;
      } else if ($ instanceof Text) {
        let rest = nodes.tail;
        loop$handlers = handlers;
        loop$children = children;
        loop$vdoms = vdoms;
        loop$parent = parent;
        loop$index = next;
        loop$nodes = rest;
      } else if ($ instanceof UnsafeInnerHtml) {
        let rest = nodes.tail;
        let key = $.key;
        let attributes = $.attributes;
        let path = add2(parent, index4, key);
        let handlers$1 = remove_attributes(handlers, path, attributes);
        loop$handlers = handlers$1;
        loop$children = children;
        loop$vdoms = vdoms;
        loop$parent = parent;
        loop$index = next;
        loop$nodes = rest;
      } else if ($ instanceof Map2) {
        let rest = nodes.tail;
        let key = $.key;
        let path = add2(parent, index4, key);
        let children$1 = remove(children, child(path));
        loop$handlers = handlers;
        loop$children = children$1;
        loop$vdoms = vdoms;
        loop$parent = parent;
        loop$index = next;
        loop$nodes = rest;
      } else {
        let rest = nodes.tail;
        let view = $.view;
        let $1 = has_key(vdoms, view);
        if ($1) {
          let child2 = get2(vdoms, view);
          let nodes$1 = prepend(child2, rest);
          loop$handlers = handlers;
          loop$children = children;
          loop$vdoms = vdoms;
          loop$parent = parent;
          loop$index = index4;
          loop$nodes = nodes$1;
        } else {
          loop$handlers = handlers;
          loop$children = children;
          loop$vdoms = vdoms;
          loop$parent = parent;
          loop$index = next;
          loop$nodes = rest;
        }
      }
    }
  }
}
function remove_child(cache, events2, parent, child_index, child2) {
  return do_remove_children(events2.handlers, events2.children, cache.old_vdoms, parent, child_index, prepend(child2, empty_list));
}
function replace_child(cache, events2, parent, child_index, prev, next) {
  let events$1 = remove_child(cache, events2, parent, child_index, prev);
  return add_child(cache, events$1, parent, child_index, next);
}
function get_handler(loop$events, loop$path, loop$mapper) {
  while (true) {
    let events2 = loop$events;
    let path = loop$path;
    let mapper = loop$mapper;
    if (path instanceof Empty) {
      return error_nil;
    } else {
      let $ = path.tail;
      if ($ instanceof Empty) {
        let key = path.head;
        let $1 = has_key(events2.handlers, key);
        if ($1) {
          let handler = get2(events2.handlers, key);
          return new Ok(map3(handler, (handler2) => {
            return new Handler(handler2.prevent_default, handler2.stop_propagation, identity2(mapper)(handler2.message));
          }));
        } else {
          return error_nil;
        }
      } else {
        let key = path.head;
        let path$1 = $;
        let $1 = has_key(events2.children, key);
        if ($1) {
          let child2 = get2(events2.children, key);
          let mapper$1 = compose_mapper(mapper, child2.mapper);
          loop$events = child2.events;
          loop$path = path$1;
          loop$mapper = mapper$1;
        } else {
          return error_nil;
        }
      }
    }
  }
}
function decode2(cache, path, name, event3) {
  let parts = split_subtree_path(path + separator_event + name);
  let $ = get_handler(cache.events, parts, identity2);
  if ($ instanceof Ok) {
    let handler = $[0];
    let $1 = run(event3, handler);
    if ($1 instanceof Ok) {
      let handler$1 = $1[0];
      return new DecodedEvent(path, handler$1);
    } else {
      return new DispatchedEvent(path);
    }
  } else {
    return new DispatchedEvent(path);
  }
}
function dispatch(cache, event3) {
  let next_dispatched_paths = prepend(event3.path, cache.next_dispatched_paths);
  let cache$1 = new Cache(cache.events, cache.vdoms, cache.old_vdoms, cache.dispatched_paths, next_dispatched_paths);
  if (event3 instanceof DecodedEvent) {
    let handler = event3.handler;
    return [cache$1, new Ok(handler)];
  } else {
    return [cache$1, error_nil];
  }
}
function handle(cache, path, name, event3) {
  let _pipe = decode2(cache, path, name, event3);
  return ((_capture) => {
    return dispatch(cache, _capture);
  })(_pipe);
}
function has_dispatched_events(cache, path) {
  return matches(path, cache.dispatched_paths);
}

// build/dev/javascript/lustre/lustre/runtime/server/runtime.mjs
class ClientDispatchedMessage extends CustomType {
  constructor(message) {
    super();
    this.message = message;
  }
}
var Message$isClientDispatchedMessage = (value2) => value2 instanceof ClientDispatchedMessage;
class ClientRegisteredCallback extends CustomType {
  constructor(callback) {
    super();
    this.callback = callback;
  }
}
var Message$isClientRegisteredCallback = (value2) => value2 instanceof ClientRegisteredCallback;
class ClientDeregisteredCallback extends CustomType {
  constructor(callback) {
    super();
    this.callback = callback;
  }
}
var Message$isClientDeregisteredCallback = (value2) => value2 instanceof ClientDeregisteredCallback;
class EffectDispatchedMessage extends CustomType {
  constructor(message) {
    super();
    this.message = message;
  }
}
var Message$EffectDispatchedMessage = (message) => new EffectDispatchedMessage(message);
var Message$isEffectDispatchedMessage = (value2) => value2 instanceof EffectDispatchedMessage;
class EffectEmitEvent extends CustomType {
  constructor(name, data2) {
    super();
    this.name = name;
    this.data = data2;
  }
}
var Message$EffectEmitEvent = (name, data2) => new EffectEmitEvent(name, data2);
var Message$isEffectEmitEvent = (value2) => value2 instanceof EffectEmitEvent;
class EffectProvidedValue extends CustomType {
  constructor(key, value2) {
    super();
    this.key = key;
    this.value = value2;
  }
}
var Message$EffectProvidedValue = (key, value2) => new EffectProvidedValue(key, value2);
var Message$isEffectProvidedValue = (value2) => value2 instanceof EffectProvidedValue;
class SystemRequestedShutdown extends CustomType {
}
var Message$isSystemRequestedShutdown = (value2) => value2 instanceof SystemRequestedShutdown;

// build/dev/javascript/lustre/lustre/runtime/app.mjs
class App extends CustomType {
  constructor(name, init, update2, view, config2) {
    super();
    this.name = name;
    this.init = init;
    this.update = update2;
    this.view = view;
    this.config = config2;
  }
}
class Config2 extends CustomType {
  constructor(open_shadow_root, adopt_styles, delegates_focus, attributes, properties, contexts, is_form_associated, on_form_autofill, on_form_reset, on_form_restore, on_connect, on_adopt, on_disconnect) {
    super();
    this.open_shadow_root = open_shadow_root;
    this.adopt_styles = adopt_styles;
    this.delegates_focus = delegates_focus;
    this.attributes = attributes;
    this.properties = properties;
    this.contexts = contexts;
    this.is_form_associated = is_form_associated;
    this.on_form_autofill = on_form_autofill;
    this.on_form_reset = on_form_reset;
    this.on_form_restore = on_form_restore;
    this.on_connect = on_connect;
    this.on_adopt = on_adopt;
    this.on_disconnect = on_disconnect;
  }
}
var default_config = /* @__PURE__ */ new Config2(true, true, false, empty_list, empty_list, empty_list, false, /* @__PURE__ */ new None, /* @__PURE__ */ new None, /* @__PURE__ */ new None, /* @__PURE__ */ new None, /* @__PURE__ */ new None, /* @__PURE__ */ new None);

// build/dev/javascript/lustre/lustre/internals/equals.ffi.mjs
var isEqual2 = (a, b) => {
  if (a === b) {
    return true;
  }
  if (a == null || b == null) {
    return false;
  }
  const type = typeof a;
  if (type !== typeof b) {
    return false;
  }
  if (type !== "object") {
    return false;
  }
  const ctor = a.constructor;
  if (ctor !== b.constructor) {
    return false;
  }
  if (Array.isArray(a)) {
    return areArraysEqual(a, b);
  }
  return areObjectsEqual(a, b);
};
var areArraysEqual = (a, b) => {
  let index4 = a.length;
  if (index4 !== b.length) {
    return false;
  }
  while (index4--) {
    if (!isEqual2(a[index4], b[index4])) {
      return false;
    }
  }
  return true;
};
var areObjectsEqual = (a, b) => {
  const properties = Object.keys(a);
  let index4 = properties.length;
  if (Object.keys(b).length !== index4) {
    return false;
  }
  while (index4--) {
    const property3 = properties[index4];
    if (!Object.hasOwn(b, property3)) {
      return false;
    }
    if (!isEqual2(a[property3], b[property3])) {
      return false;
    }
  }
  return true;
};

// build/dev/javascript/lustre/lustre/vdom/diff.mjs
class Diff extends CustomType {
  constructor(patch, cache) {
    super();
    this.patch = patch;
    this.cache = cache;
  }
}
class PartialDiff extends CustomType {
  constructor(patch, cache, events2) {
    super();
    this.patch = patch;
    this.cache = cache;
    this.events = events2;
  }
}

class AttributeChange extends CustomType {
  constructor(added, removed, events2) {
    super();
    this.added = added;
    this.removed = removed;
    this.events = events2;
  }
}
function diff_attributes(loop$controlled, loop$path, loop$events, loop$old, loop$new, loop$added, loop$removed) {
  while (true) {
    let controlled = loop$controlled;
    let path = loop$path;
    let events2 = loop$events;
    let old = loop$old;
    let new$5 = loop$new;
    let added = loop$added;
    let removed = loop$removed;
    if (old instanceof Empty) {
      if (new$5 instanceof Empty) {
        return new AttributeChange(added, removed, events2);
      } else {
        let $ = new$5.head;
        if ($ instanceof Event2) {
          let next = $;
          let new$1 = new$5.tail;
          let name = $.name;
          let handler = $.handler;
          let events$1 = add_event(events2, path, name, handler);
          let added$1 = prepend(next, added);
          loop$controlled = controlled;
          loop$path = path;
          loop$events = events$1;
          loop$old = old;
          loop$new = new$1;
          loop$added = added$1;
          loop$removed = removed;
        } else {
          let next = $;
          let new$1 = new$5.tail;
          let added$1 = prepend(next, added);
          loop$controlled = controlled;
          loop$path = path;
          loop$events = events2;
          loop$old = old;
          loop$new = new$1;
          loop$added = added$1;
          loop$removed = removed;
        }
      }
    } else if (new$5 instanceof Empty) {
      let $ = old.head;
      if ($ instanceof Event2) {
        let prev = $;
        let old$1 = old.tail;
        let name = $.name;
        let events$1 = remove_event(events2, path, name);
        let removed$1 = prepend(prev, removed);
        loop$controlled = controlled;
        loop$path = path;
        loop$events = events$1;
        loop$old = old$1;
        loop$new = new$5;
        loop$added = added;
        loop$removed = removed$1;
      } else {
        let prev = $;
        let old$1 = old.tail;
        let removed$1 = prepend(prev, removed);
        loop$controlled = controlled;
        loop$path = path;
        loop$events = events2;
        loop$old = old$1;
        loop$new = new$5;
        loop$added = added;
        loop$removed = removed$1;
      }
    } else {
      let prev = old.head;
      let remaining_old = old.tail;
      let next = new$5.head;
      let remaining_new = new$5.tail;
      let $ = compare2(prev, next);
      if ($ instanceof Lt) {
        if (prev instanceof Event2) {
          let name = prev.name;
          loop$controlled = controlled;
          loop$path = path;
          loop$events = remove_event(events2, path, name);
          loop$old = remaining_old;
          loop$new = new$5;
          loop$added = added;
          loop$removed = prepend(prev, removed);
        } else {
          loop$controlled = controlled;
          loop$path = path;
          loop$events = events2;
          loop$old = remaining_old;
          loop$new = new$5;
          loop$added = added;
          loop$removed = prepend(prev, removed);
        }
      } else if ($ instanceof Eq) {
        if (prev instanceof Attribute) {
          if (next instanceof Attribute) {
            let _block;
            let $1 = next.name;
            if ($1 === "value") {
              _block = controlled || prev.value !== next.value;
            } else if ($1 === "checked") {
              _block = controlled || prev.value !== next.value;
            } else if ($1 === "selected") {
              _block = controlled || prev.value !== next.value;
            } else {
              _block = prev.value !== next.value;
            }
            let has_changes = _block;
            let _block$1;
            if (has_changes) {
              _block$1 = prepend(next, added);
            } else {
              _block$1 = added;
            }
            let added$1 = _block$1;
            loop$controlled = controlled;
            loop$path = path;
            loop$events = events2;
            loop$old = remaining_old;
            loop$new = remaining_new;
            loop$added = added$1;
            loop$removed = removed;
          } else if (next instanceof Event2) {
            let name = next.name;
            let handler = next.handler;
            loop$controlled = controlled;
            loop$path = path;
            loop$events = add_event(events2, path, name, handler);
            loop$old = remaining_old;
            loop$new = remaining_new;
            loop$added = prepend(next, added);
            loop$removed = prepend(prev, removed);
          } else {
            loop$controlled = controlled;
            loop$path = path;
            loop$events = events2;
            loop$old = remaining_old;
            loop$new = remaining_new;
            loop$added = prepend(next, added);
            loop$removed = prepend(prev, removed);
          }
        } else if (prev instanceof Property) {
          if (next instanceof Property) {
            let _block;
            let $1 = next.name;
            if ($1 === "scrollLeft") {
              _block = true;
            } else if ($1 === "scrollRight") {
              _block = true;
            } else if ($1 === "value") {
              _block = controlled || !isEqual2(prev.value, next.value);
            } else if ($1 === "checked") {
              _block = controlled || !isEqual2(prev.value, next.value);
            } else if ($1 === "selected") {
              _block = controlled || !isEqual2(prev.value, next.value);
            } else {
              _block = !isEqual2(prev.value, next.value);
            }
            let has_changes = _block;
            let _block$1;
            if (has_changes) {
              _block$1 = prepend(next, added);
            } else {
              _block$1 = added;
            }
            let added$1 = _block$1;
            loop$controlled = controlled;
            loop$path = path;
            loop$events = events2;
            loop$old = remaining_old;
            loop$new = remaining_new;
            loop$added = added$1;
            loop$removed = removed;
          } else if (next instanceof Event2) {
            let name = next.name;
            let handler = next.handler;
            loop$controlled = controlled;
            loop$path = path;
            loop$events = add_event(events2, path, name, handler);
            loop$old = remaining_old;
            loop$new = remaining_new;
            loop$added = prepend(next, added);
            loop$removed = prepend(prev, removed);
          } else {
            loop$controlled = controlled;
            loop$path = path;
            loop$events = events2;
            loop$old = remaining_old;
            loop$new = remaining_new;
            loop$added = prepend(next, added);
            loop$removed = prepend(prev, removed);
          }
        } else if (next instanceof Event2) {
          let name = next.name;
          let handler = next.handler;
          let has_changes = prev.prevent_default.kind !== next.prevent_default.kind || prev.stop_propagation.kind !== next.stop_propagation.kind || prev.debounce !== next.debounce || prev.throttle !== next.throttle;
          let _block;
          if (has_changes) {
            _block = prepend(next, added);
          } else {
            _block = added;
          }
          let added$1 = _block;
          loop$controlled = controlled;
          loop$path = path;
          loop$events = add_event(events2, path, name, handler);
          loop$old = remaining_old;
          loop$new = remaining_new;
          loop$added = added$1;
          loop$removed = removed;
        } else {
          let name = prev.name;
          loop$controlled = controlled;
          loop$path = path;
          loop$events = remove_event(events2, path, name);
          loop$old = remaining_old;
          loop$new = remaining_new;
          loop$added = prepend(next, added);
          loop$removed = prepend(prev, removed);
        }
      } else if (next instanceof Event2) {
        let name = next.name;
        let handler = next.handler;
        loop$controlled = controlled;
        loop$path = path;
        loop$events = add_event(events2, path, name, handler);
        loop$old = old;
        loop$new = remaining_new;
        loop$added = prepend(next, added);
        loop$removed = removed;
      } else {
        loop$controlled = controlled;
        loop$path = path;
        loop$events = events2;
        loop$old = old;
        loop$new = remaining_new;
        loop$added = prepend(next, added);
        loop$removed = removed;
      }
    }
  }
}
function is_controlled(cache, namespace, tag, path) {
  if (tag === "input" && namespace === "") {
    return has_dispatched_events(cache, path);
  } else if (tag === "select" && namespace === "") {
    return has_dispatched_events(cache, path);
  } else if (tag === "textarea" && namespace === "") {
    return has_dispatched_events(cache, path);
  } else {
    return false;
  }
}
function do_diff(loop$old, loop$old_keyed, loop$new, loop$new_keyed, loop$moved, loop$moved_offset, loop$removed, loop$node_index, loop$patch_index, loop$changes, loop$children, loop$path, loop$cache, loop$events) {
  while (true) {
    let old = loop$old;
    let old_keyed = loop$old_keyed;
    let new$5 = loop$new;
    let new_keyed = loop$new_keyed;
    let moved = loop$moved;
    let moved_offset = loop$moved_offset;
    let removed = loop$removed;
    let node_index = loop$node_index;
    let patch_index = loop$patch_index;
    let changes = loop$changes;
    let children = loop$children;
    let path = loop$path;
    let cache = loop$cache;
    let events2 = loop$events;
    if (old instanceof Empty) {
      if (new$5 instanceof Empty) {
        let patch = new Patch(patch_index, removed, changes, children);
        return new PartialDiff(patch, cache, events2);
      } else {
        let $ = add_children(cache, events2, path, node_index, new$5);
        let cache$1;
        let events$1;
        cache$1 = $[0];
        events$1 = $[1];
        let insert4 = insert3(new$5, node_index - moved_offset);
        let changes$1 = prepend(insert4, changes);
        let patch = new Patch(patch_index, removed, changes$1, children);
        return new PartialDiff(patch, cache$1, events$1);
      }
    } else if (new$5 instanceof Empty) {
      let prev = old.head;
      let old$1 = old.tail;
      let _block;
      let $ = prev.key === "" || !has_key(moved, prev.key);
      if ($) {
        _block = removed + 1;
      } else {
        _block = removed;
      }
      let removed$1 = _block;
      let events$1 = remove_child(cache, events2, path, node_index, prev);
      loop$old = old$1;
      loop$old_keyed = old_keyed;
      loop$new = new$5;
      loop$new_keyed = new_keyed;
      loop$moved = moved;
      loop$moved_offset = moved_offset;
      loop$removed = removed$1;
      loop$node_index = node_index;
      loop$patch_index = patch_index;
      loop$changes = changes;
      loop$children = children;
      loop$path = path;
      loop$cache = cache;
      loop$events = events$1;
    } else {
      let prev = old.head;
      let next = new$5.head;
      if (prev.key !== next.key) {
        let old_remaining = old.tail;
        let new_remaining = new$5.tail;
        let next_did_exist = has_key(old_keyed, next.key);
        let prev_does_exist = has_key(new_keyed, prev.key);
        if (prev_does_exist) {
          if (next_did_exist) {
            let $ = has_key(moved, prev.key);
            if ($) {
              loop$old = old_remaining;
              loop$old_keyed = old_keyed;
              loop$new = new$5;
              loop$new_keyed = new_keyed;
              loop$moved = moved;
              loop$moved_offset = moved_offset - 1;
              loop$removed = removed;
              loop$node_index = node_index;
              loop$patch_index = patch_index;
              loop$changes = changes;
              loop$children = children;
              loop$path = path;
              loop$cache = cache;
              loop$events = events2;
            } else {
              let match = get2(old_keyed, next.key);
              let before = node_index - moved_offset;
              let changes$1 = prepend(move(next.key, before), changes);
              let moved$1 = insert2(moved, next.key, undefined);
              loop$old = prepend(match, old);
              loop$old_keyed = old_keyed;
              loop$new = new$5;
              loop$new_keyed = new_keyed;
              loop$moved = moved$1;
              loop$moved_offset = moved_offset + 1;
              loop$removed = removed;
              loop$node_index = node_index;
              loop$patch_index = patch_index;
              loop$changes = changes$1;
              loop$children = children;
              loop$path = path;
              loop$cache = cache;
              loop$events = events2;
            }
          } else {
            let before = node_index - moved_offset;
            let $ = add_child(cache, events2, path, node_index, next);
            let cache$1;
            let events$1;
            cache$1 = $[0];
            events$1 = $[1];
            let insert4 = insert3(toList([next]), before);
            let changes$1 = prepend(insert4, changes);
            loop$old = old;
            loop$old_keyed = old_keyed;
            loop$new = new_remaining;
            loop$new_keyed = new_keyed;
            loop$moved = moved;
            loop$moved_offset = moved_offset + 1;
            loop$removed = removed;
            loop$node_index = node_index + 1;
            loop$patch_index = patch_index;
            loop$changes = changes$1;
            loop$children = children;
            loop$path = path;
            loop$cache = cache$1;
            loop$events = events$1;
          }
        } else if (next_did_exist) {
          let index4 = node_index - moved_offset;
          let changes$1 = prepend(remove2(index4), changes);
          let events$1 = remove_child(cache, events2, path, node_index, prev);
          loop$old = old_remaining;
          loop$old_keyed = old_keyed;
          loop$new = new$5;
          loop$new_keyed = new_keyed;
          loop$moved = moved;
          loop$moved_offset = moved_offset - 1;
          loop$removed = removed;
          loop$node_index = node_index;
          loop$patch_index = patch_index;
          loop$changes = changes$1;
          loop$children = children;
          loop$path = path;
          loop$cache = cache;
          loop$events = events$1;
        } else {
          let change = replace2(node_index - moved_offset, next);
          let $ = replace_child(cache, events2, path, node_index, prev, next);
          let cache$1;
          let events$1;
          cache$1 = $[0];
          events$1 = $[1];
          loop$old = old_remaining;
          loop$old_keyed = old_keyed;
          loop$new = new_remaining;
          loop$new_keyed = new_keyed;
          loop$moved = moved;
          loop$moved_offset = moved_offset;
          loop$removed = removed;
          loop$node_index = node_index + 1;
          loop$patch_index = patch_index;
          loop$changes = prepend(change, changes);
          loop$children = children;
          loop$path = path;
          loop$cache = cache$1;
          loop$events = events$1;
        }
      } else {
        let $ = old.head;
        if ($ instanceof Fragment) {
          let $1 = new$5.head;
          if ($1 instanceof Fragment) {
            let prev2 = $;
            let old$1 = old.tail;
            let next2 = $1;
            let new$1 = new$5.tail;
            let $2 = do_diff(prev2.children, prev2.keyed_children, next2.children, next2.keyed_children, empty2(), 0, 0, 0, node_index, empty_list, empty_list, add2(path, node_index, next2.key), cache, events2);
            let patch;
            let cache$1;
            let events$1;
            patch = $2.patch;
            cache$1 = $2.cache;
            events$1 = $2.events;
            let _block;
            let $3 = patch.changes;
            if ($3 instanceof Empty) {
              let $4 = patch.children;
              if ($4 instanceof Empty) {
                let $5 = patch.removed;
                if ($5 === 0) {
                  _block = children;
                } else {
                  _block = prepend(patch, children);
                }
              } else {
                _block = prepend(patch, children);
              }
            } else {
              _block = prepend(patch, children);
            }
            let children$1 = _block;
            loop$old = old$1;
            loop$old_keyed = old_keyed;
            loop$new = new$1;
            loop$new_keyed = new_keyed;
            loop$moved = moved;
            loop$moved_offset = moved_offset;
            loop$removed = removed;
            loop$node_index = node_index + 1;
            loop$patch_index = patch_index;
            loop$changes = changes;
            loop$children = children$1;
            loop$path = path;
            loop$cache = cache$1;
            loop$events = events$1;
          } else {
            let prev2 = $;
            let old_remaining = old.tail;
            let next2 = $1;
            let new_remaining = new$5.tail;
            let change = replace2(node_index - moved_offset, next2);
            let $2 = replace_child(cache, events2, path, node_index, prev2, next2);
            let cache$1;
            let events$1;
            cache$1 = $2[0];
            events$1 = $2[1];
            loop$old = old_remaining;
            loop$old_keyed = old_keyed;
            loop$new = new_remaining;
            loop$new_keyed = new_keyed;
            loop$moved = moved;
            loop$moved_offset = moved_offset;
            loop$removed = removed;
            loop$node_index = node_index + 1;
            loop$patch_index = patch_index;
            loop$changes = prepend(change, changes);
            loop$children = children;
            loop$path = path;
            loop$cache = cache$1;
            loop$events = events$1;
          }
        } else if ($ instanceof Element) {
          let $1 = new$5.head;
          if ($1 instanceof Element) {
            let prev2 = $;
            let next2 = $1;
            if (prev2.namespace === next2.namespace && prev2.tag === next2.tag) {
              let old$1 = old.tail;
              let new$1 = new$5.tail;
              let child_path = add2(path, node_index, next2.key);
              let controlled = is_controlled(cache, next2.namespace, next2.tag, child_path);
              let $2 = diff_attributes(controlled, child_path, events2, prev2.attributes, next2.attributes, empty_list, empty_list);
              let added_attrs;
              let removed_attrs;
              let events$1;
              added_attrs = $2.added;
              removed_attrs = $2.removed;
              events$1 = $2.events;
              let _block;
              if (added_attrs instanceof Empty && removed_attrs instanceof Empty) {
                _block = empty_list;
              } else {
                _block = toList([update(added_attrs, removed_attrs)]);
              }
              let initial_child_changes = _block;
              let $3 = do_diff(prev2.children, prev2.keyed_children, next2.children, next2.keyed_children, empty2(), 0, 0, 0, node_index, initial_child_changes, empty_list, child_path, cache, events$1);
              let patch;
              let cache$1;
              let events$2;
              patch = $3.patch;
              cache$1 = $3.cache;
              events$2 = $3.events;
              let _block$1;
              let $4 = patch.changes;
              if ($4 instanceof Empty) {
                let $5 = patch.children;
                if ($5 instanceof Empty) {
                  let $6 = patch.removed;
                  if ($6 === 0) {
                    _block$1 = children;
                  } else {
                    _block$1 = prepend(patch, children);
                  }
                } else {
                  _block$1 = prepend(patch, children);
                }
              } else {
                _block$1 = prepend(patch, children);
              }
              let children$1 = _block$1;
              loop$old = old$1;
              loop$old_keyed = old_keyed;
              loop$new = new$1;
              loop$new_keyed = new_keyed;
              loop$moved = moved;
              loop$moved_offset = moved_offset;
              loop$removed = removed;
              loop$node_index = node_index + 1;
              loop$patch_index = patch_index;
              loop$changes = changes;
              loop$children = children$1;
              loop$path = path;
              loop$cache = cache$1;
              loop$events = events$2;
            } else {
              let prev3 = $;
              let old_remaining = old.tail;
              let next3 = $1;
              let new_remaining = new$5.tail;
              let change = replace2(node_index - moved_offset, next3);
              let $2 = replace_child(cache, events2, path, node_index, prev3, next3);
              let cache$1;
              let events$1;
              cache$1 = $2[0];
              events$1 = $2[1];
              loop$old = old_remaining;
              loop$old_keyed = old_keyed;
              loop$new = new_remaining;
              loop$new_keyed = new_keyed;
              loop$moved = moved;
              loop$moved_offset = moved_offset;
              loop$removed = removed;
              loop$node_index = node_index + 1;
              loop$patch_index = patch_index;
              loop$changes = prepend(change, changes);
              loop$children = children;
              loop$path = path;
              loop$cache = cache$1;
              loop$events = events$1;
            }
          } else {
            let prev2 = $;
            let old_remaining = old.tail;
            let next2 = $1;
            let new_remaining = new$5.tail;
            let change = replace2(node_index - moved_offset, next2);
            let $2 = replace_child(cache, events2, path, node_index, prev2, next2);
            let cache$1;
            let events$1;
            cache$1 = $2[0];
            events$1 = $2[1];
            loop$old = old_remaining;
            loop$old_keyed = old_keyed;
            loop$new = new_remaining;
            loop$new_keyed = new_keyed;
            loop$moved = moved;
            loop$moved_offset = moved_offset;
            loop$removed = removed;
            loop$node_index = node_index + 1;
            loop$patch_index = patch_index;
            loop$changes = prepend(change, changes);
            loop$children = children;
            loop$path = path;
            loop$cache = cache$1;
            loop$events = events$1;
          }
        } else if ($ instanceof Text) {
          let $1 = new$5.head;
          if ($1 instanceof Text) {
            let prev2 = $;
            let next2 = $1;
            if (prev2.content === next2.content) {
              let old$1 = old.tail;
              let new$1 = new$5.tail;
              loop$old = old$1;
              loop$old_keyed = old_keyed;
              loop$new = new$1;
              loop$new_keyed = new_keyed;
              loop$moved = moved;
              loop$moved_offset = moved_offset;
              loop$removed = removed;
              loop$node_index = node_index + 1;
              loop$patch_index = patch_index;
              loop$changes = changes;
              loop$children = children;
              loop$path = path;
              loop$cache = cache;
              loop$events = events2;
            } else {
              let old$1 = old.tail;
              let next3 = $1;
              let new$1 = new$5.tail;
              let child2 = new$3(node_index, 0, toList([replace_text(next3.content)]), empty_list);
              loop$old = old$1;
              loop$old_keyed = old_keyed;
              loop$new = new$1;
              loop$new_keyed = new_keyed;
              loop$moved = moved;
              loop$moved_offset = moved_offset;
              loop$removed = removed;
              loop$node_index = node_index + 1;
              loop$patch_index = patch_index;
              loop$changes = changes;
              loop$children = prepend(child2, children);
              loop$path = path;
              loop$cache = cache;
              loop$events = events2;
            }
          } else {
            let prev2 = $;
            let old_remaining = old.tail;
            let next2 = $1;
            let new_remaining = new$5.tail;
            let change = replace2(node_index - moved_offset, next2);
            let $2 = replace_child(cache, events2, path, node_index, prev2, next2);
            let cache$1;
            let events$1;
            cache$1 = $2[0];
            events$1 = $2[1];
            loop$old = old_remaining;
            loop$old_keyed = old_keyed;
            loop$new = new_remaining;
            loop$new_keyed = new_keyed;
            loop$moved = moved;
            loop$moved_offset = moved_offset;
            loop$removed = removed;
            loop$node_index = node_index + 1;
            loop$patch_index = patch_index;
            loop$changes = prepend(change, changes);
            loop$children = children;
            loop$path = path;
            loop$cache = cache$1;
            loop$events = events$1;
          }
        } else if ($ instanceof UnsafeInnerHtml) {
          let $1 = new$5.head;
          if ($1 instanceof UnsafeInnerHtml) {
            let prev2 = $;
            let old$1 = old.tail;
            let next2 = $1;
            let new$1 = new$5.tail;
            let child_path = add2(path, node_index, next2.key);
            let $2 = diff_attributes(false, child_path, events2, prev2.attributes, next2.attributes, empty_list, empty_list);
            let added_attrs;
            let removed_attrs;
            let events$1;
            added_attrs = $2.added;
            removed_attrs = $2.removed;
            events$1 = $2.events;
            let _block;
            if (added_attrs instanceof Empty && removed_attrs instanceof Empty) {
              _block = empty_list;
            } else {
              _block = toList([update(added_attrs, removed_attrs)]);
            }
            let child_changes = _block;
            let _block$1;
            let $3 = prev2.inner_html === next2.inner_html;
            if ($3) {
              _block$1 = child_changes;
            } else {
              _block$1 = prepend(replace_inner_html(next2.inner_html), child_changes);
            }
            let child_changes$1 = _block$1;
            let _block$2;
            if (child_changes$1 instanceof Empty) {
              _block$2 = children;
            } else {
              _block$2 = prepend(new$3(node_index, 0, child_changes$1, toList([])), children);
            }
            let children$1 = _block$2;
            loop$old = old$1;
            loop$old_keyed = old_keyed;
            loop$new = new$1;
            loop$new_keyed = new_keyed;
            loop$moved = moved;
            loop$moved_offset = moved_offset;
            loop$removed = removed;
            loop$node_index = node_index + 1;
            loop$patch_index = patch_index;
            loop$changes = changes;
            loop$children = children$1;
            loop$path = path;
            loop$cache = cache;
            loop$events = events$1;
          } else {
            let prev2 = $;
            let old_remaining = old.tail;
            let next2 = $1;
            let new_remaining = new$5.tail;
            let change = replace2(node_index - moved_offset, next2);
            let $2 = replace_child(cache, events2, path, node_index, prev2, next2);
            let cache$1;
            let events$1;
            cache$1 = $2[0];
            events$1 = $2[1];
            loop$old = old_remaining;
            loop$old_keyed = old_keyed;
            loop$new = new_remaining;
            loop$new_keyed = new_keyed;
            loop$moved = moved;
            loop$moved_offset = moved_offset;
            loop$removed = removed;
            loop$node_index = node_index + 1;
            loop$patch_index = patch_index;
            loop$changes = prepend(change, changes);
            loop$children = children;
            loop$path = path;
            loop$cache = cache$1;
            loop$events = events$1;
          }
        } else if ($ instanceof Map2) {
          let $1 = new$5.head;
          if ($1 instanceof Map2) {
            let prev2 = $;
            let old$1 = old.tail;
            let next2 = $1;
            let new$1 = new$5.tail;
            let child_path = add2(path, node_index, next2.key);
            let child_key = child(child_path);
            let $2 = do_diff(prepend(prev2.child, empty_list), empty2(), prepend(next2.child, empty_list), empty2(), empty2(), 0, 0, 0, node_index, empty_list, empty_list, subtree(child_path), cache, get_subtree(events2, child_key, prev2.mapper));
            let patch;
            let cache$1;
            let child_events;
            patch = $2.patch;
            cache$1 = $2.cache;
            child_events = $2.events;
            let events$1 = update_subtree(events2, child_key, next2.mapper, child_events);
            let _block;
            let $3 = patch.changes;
            if ($3 instanceof Empty) {
              let $4 = patch.children;
              if ($4 instanceof Empty) {
                let $5 = patch.removed;
                if ($5 === 0) {
                  _block = children;
                } else {
                  _block = prepend(patch, children);
                }
              } else {
                _block = prepend(patch, children);
              }
            } else {
              _block = prepend(patch, children);
            }
            let children$1 = _block;
            loop$old = old$1;
            loop$old_keyed = old_keyed;
            loop$new = new$1;
            loop$new_keyed = new_keyed;
            loop$moved = moved;
            loop$moved_offset = moved_offset;
            loop$removed = removed;
            loop$node_index = node_index + 1;
            loop$patch_index = patch_index;
            loop$changes = changes;
            loop$children = children$1;
            loop$path = path;
            loop$cache = cache$1;
            loop$events = events$1;
          } else {
            let prev2 = $;
            let old_remaining = old.tail;
            let next2 = $1;
            let new_remaining = new$5.tail;
            let change = replace2(node_index - moved_offset, next2);
            let $2 = replace_child(cache, events2, path, node_index, prev2, next2);
            let cache$1;
            let events$1;
            cache$1 = $2[0];
            events$1 = $2[1];
            loop$old = old_remaining;
            loop$old_keyed = old_keyed;
            loop$new = new_remaining;
            loop$new_keyed = new_keyed;
            loop$moved = moved;
            loop$moved_offset = moved_offset;
            loop$removed = removed;
            loop$node_index = node_index + 1;
            loop$patch_index = patch_index;
            loop$changes = prepend(change, changes);
            loop$children = children;
            loop$path = path;
            loop$cache = cache$1;
            loop$events = events$1;
          }
        } else {
          let $1 = new$5.head;
          if ($1 instanceof Memo) {
            let prev2 = $;
            let old$1 = old.tail;
            let next2 = $1;
            let new$1 = new$5.tail;
            let $2 = equal_lists(prev2.dependencies, next2.dependencies);
            if ($2) {
              let cache$1 = keep_memo(cache, prev2.view, next2.view);
              loop$old = old$1;
              loop$old_keyed = old_keyed;
              loop$new = new$1;
              loop$new_keyed = new_keyed;
              loop$moved = moved;
              loop$moved_offset = moved_offset;
              loop$removed = removed;
              loop$node_index = node_index + 1;
              loop$patch_index = patch_index;
              loop$changes = changes;
              loop$children = children;
              loop$path = path;
              loop$cache = cache$1;
              loop$events = events2;
            } else {
              let prev_node = get_old_memo(cache, prev2.view, prev2.view);
              let next_node = next2.view();
              let cache$1 = add_memo(cache, next2.view, next_node);
              loop$old = prepend(prev_node, old$1);
              loop$old_keyed = old_keyed;
              loop$new = prepend(next_node, new$1);
              loop$new_keyed = new_keyed;
              loop$moved = moved;
              loop$moved_offset = moved_offset;
              loop$removed = removed;
              loop$node_index = node_index;
              loop$patch_index = patch_index;
              loop$changes = changes;
              loop$children = children;
              loop$path = path;
              loop$cache = cache$1;
              loop$events = events2;
            }
          } else {
            let prev2 = $;
            let old_remaining = old.tail;
            let next2 = $1;
            let new_remaining = new$5.tail;
            let change = replace2(node_index - moved_offset, next2);
            let $2 = replace_child(cache, events2, path, node_index, prev2, next2);
            let cache$1;
            let events$1;
            cache$1 = $2[0];
            events$1 = $2[1];
            loop$old = old_remaining;
            loop$old_keyed = old_keyed;
            loop$new = new_remaining;
            loop$new_keyed = new_keyed;
            loop$moved = moved;
            loop$moved_offset = moved_offset;
            loop$removed = removed;
            loop$node_index = node_index + 1;
            loop$patch_index = patch_index;
            loop$changes = prepend(change, changes);
            loop$children = children;
            loop$path = path;
            loop$cache = cache$1;
            loop$events = events$1;
          }
        }
      }
    }
  }
}
function diff(cache, old, new$5) {
  let cache$1 = tick(cache);
  let $ = do_diff(prepend(old, empty_list), empty2(), prepend(new$5, empty_list), empty2(), empty2(), 0, 0, 0, 0, empty_list, empty_list, root, cache$1, events(cache$1));
  let patch;
  let cache$2;
  let events2;
  patch = $.patch;
  cache$2 = $.cache;
  events2 = $.events;
  return new Diff(patch, update_events(cache$2, events2));
}

// build/dev/javascript/lustre/lustre/internals/list.ffi.mjs
var toList2 = (arr) => arr.reduceRight((xs, x) => List$NonEmpty(x, xs), empty_list);
var iterate = (list4, callback) => {
  if (Array.isArray(list4)) {
    for (let i = 0;i < list4.length; i++) {
      callback(list4[i]);
    }
  } else if (list4) {
    for (list4;List$NonEmpty$rest(list4); list4 = List$NonEmpty$rest(list4)) {
      callback(List$NonEmpty$first(list4));
    }
  }
};
var append4 = (a, b) => {
  if (!List$NonEmpty$rest(a)) {
    return b;
  } else if (!List$NonEmpty$rest(b)) {
    return a;
  } else {
    return append(a, b);
  }
};

// build/dev/javascript/lustre/lustre/internals/constants.ffi.mjs
var NAMESPACE_HTML = "http://www.w3.org/1999/xhtml";
var ELEMENT_NODE = 1;
var TEXT_NODE = 3;
var COMMENT_NODE = 8;
var SUPPORTS_MOVE_BEFORE = !!globalThis.HTMLElement?.prototype?.moveBefore;

// build/dev/javascript/lustre/lustre/vdom/reconciler.ffi.mjs
var setTimeout2 = globalThis.setTimeout;
var clearTimeout = globalThis.clearTimeout;
var createElementNS = (ns, name) => globalThis.document.createElementNS(ns, name);
var createTextNode = (data2) => globalThis.document.createTextNode(data2);
var createComment = (data2) => globalThis.document.createComment(data2);
var createDocumentFragment = () => globalThis.document.createDocumentFragment();
var insertBefore = (parent, node, reference) => parent.insertBefore(node, reference);
var moveBefore = SUPPORTS_MOVE_BEFORE ? (parent, node, reference) => parent.moveBefore(node, reference) : insertBefore;
var removeChild = (parent, child2) => parent.removeChild(child2);
var getAttribute = (node, name) => node.getAttribute(name);
var setAttribute = (node, name, value2) => node.setAttribute(name, value2);
var removeAttribute = (node, name) => node.removeAttribute(name);
var addEventListener = (node, name, handler, options) => node.addEventListener(name, handler, options);
var removeEventListener = (node, name, handler) => node.removeEventListener(name, handler);
var setInnerHtml = (node, innerHtml) => node.innerHTML = innerHtml;
var setData = (node, data2) => node.data = data2;
var meta = Symbol("lustre");

class MetadataNode {
  constructor(kind, parent, node, key) {
    this.kind = kind;
    this.key = key;
    this.parent = parent;
    this.children = [];
    this.node = node;
    this.endNode = null;
    this.handlers = new Map;
    this.throttles = new Map;
    this.debouncers = new Map;
  }
  get isVirtual() {
    return this.kind === fragment_kind || this.kind === map_kind;
  }
  get parentNode() {
    return this.isVirtual ? this.node.parentNode : this.node;
  }
}
var insertMetadataChild = (kind, parent, node, index4, key) => {
  const child2 = new MetadataNode(kind, parent, node, key);
  node[meta] = child2;
  parent?.children.splice(index4, 0, child2);
  return child2;
};
var getPath = (node) => {
  let path = "";
  for (let current = node[meta];current.parent; current = current.parent) {
    const separator = current.parent && current.parent.kind === map_kind ? separator_subtree : separator_element;
    if (current.key) {
      path = `${separator}${current.key}${path}`;
    } else {
      const index4 = current.parent.children.indexOf(current);
      path = `${separator}${index4}${path}`;
    }
  }
  return path.slice(1);
};

class Reconciler {
  #root = null;
  #decodeEvent;
  #dispatch;
  #debug = false;
  constructor(root2, decodeEvent, dispatch2, { debug = false } = {}) {
    this.#root = root2;
    this.#decodeEvent = decodeEvent;
    this.#dispatch = dispatch2;
    this.#debug = debug;
  }
  mount(vdom) {
    insertMetadataChild(element_kind, null, this.#root, 0, null);
    this.#insertChild(this.#root, null, this.#root[meta], 0, vdom);
  }
  push(patch, memos2 = null) {
    this.#memos = memos2;
    this.#stack.push({ node: this.#root[meta], patch });
    this.#reconcile();
  }
  #memos;
  #stack = [];
  #reconcile() {
    const stack = this.#stack;
    while (stack.length) {
      const { node, patch } = stack.pop();
      const { children: childNodes } = node;
      const { changes, removed, children: childPatches } = patch;
      iterate(changes, (change) => this.#patch(node, change));
      if (removed) {
        this.#removeChildren(node, childNodes.length - removed, removed);
      }
      iterate(childPatches, (childPatch) => {
        const child2 = childNodes[childPatch.index | 0];
        this.#stack.push({ node: child2, patch: childPatch });
      });
    }
  }
  #patch(node, change) {
    switch (change.kind) {
      case replace_text_kind:
        this.#replaceText(node, change);
        break;
      case replace_inner_html_kind:
        this.#replaceInnerHtml(node, change);
        break;
      case update_kind:
        this.#update(node, change);
        break;
      case move_kind:
        this.#move(node, change);
        break;
      case remove_kind:
        this.#remove(node, change);
        break;
      case replace_kind:
        this.#replace(node, change);
        break;
      case insert_kind:
        this.#insert(node, change);
        break;
    }
  }
  #insert(parent, { children, before }) {
    const fragment2 = createDocumentFragment();
    const beforeEl = this.#getReference(parent, before);
    this.#insertChildren(fragment2, null, parent, before | 0, children);
    insertBefore(parent.parentNode, fragment2, beforeEl);
  }
  #replace(parent, { index: index4, with: child2 }) {
    this.#removeChildren(parent, index4 | 0, 1);
    const beforeEl = this.#getReference(parent, index4);
    this.#insertChild(parent.parentNode, beforeEl, parent, index4 | 0, child2);
  }
  #getReference(node, index4) {
    index4 = index4 | 0;
    const { children } = node;
    const childCount = children.length;
    if (index4 < childCount)
      return children[index4].node;
    if (node.endNode)
      return node.endNode;
    if (!node.isVirtual)
      return null;
    while (node.isVirtual && node.children.length) {
      if (node.endNode)
        return node.endNode.nextSibling;
      node = node.children[node.children.length - 1];
    }
    return node.node.nextSibling;
  }
  #move(parent, { key, before }) {
    before = before | 0;
    const { children, parentNode } = parent;
    const beforeEl = children[before].node;
    let prev = children[before];
    for (let i = before + 1;i < children.length; ++i) {
      const next = children[i];
      children[i] = prev;
      prev = next;
      if (next.key === key) {
        children[before] = next;
        break;
      }
    }
    this.#moveChild(parentNode, prev, beforeEl);
  }
  #moveChildren(domParent, children, beforeEl) {
    for (let i = 0;i < children.length; ++i) {
      this.#moveChild(domParent, children[i], beforeEl);
    }
  }
  #moveChild(domParent, child2, beforeEl) {
    moveBefore(domParent, child2.node, beforeEl);
    if (child2.isVirtual) {
      this.#moveChildren(domParent, child2.children, beforeEl);
    }
    if (child2.endNode) {
      moveBefore(domParent, child2.endNode, beforeEl);
    }
  }
  #remove(parent, { index: index4 }) {
    this.#removeChildren(parent, index4, 1);
  }
  #removeChildren(parent, index4, count) {
    const { children, parentNode } = parent;
    const deleted = children.splice(index4, count);
    for (let i = 0;i < deleted.length; ++i) {
      const child2 = deleted[i];
      const { node, endNode, isVirtual, children: nestedChildren } = child2;
      removeChild(parentNode, node);
      if (endNode) {
        removeChild(parentNode, endNode);
      }
      this.#removeDebouncers(child2);
      if (isVirtual) {
        deleted.push(...nestedChildren);
      }
    }
  }
  #removeDebouncers(node) {
    const { debouncers, children } = node;
    for (const { timeout } of debouncers.values()) {
      if (timeout) {
        clearTimeout(timeout);
      }
    }
    debouncers.clear();
    iterate(children, (child2) => this.#removeDebouncers(child2));
  }
  #update({ node, handlers, throttles, debouncers }, { added, removed }) {
    iterate(removed, ({ name }) => {
      if (handlers.delete(name)) {
        removeEventListener(node, name, handleEvent);
        this.#updateDebounceThrottle(throttles, name, 0);
        this.#updateDebounceThrottle(debouncers, name, 0);
      } else {
        removeAttribute(node, name);
        SYNCED_ATTRIBUTES[name]?.removed?.(node, name);
      }
    });
    iterate(added, (attribute3) => this.#createAttribute(node, attribute3));
  }
  #replaceText({ node }, { content }) {
    setData(node, content ?? "");
  }
  #replaceInnerHtml({ node }, { inner_html }) {
    setInnerHtml(node, inner_html ?? "");
  }
  #insertChildren(domParent, beforeEl, metaParent, index4, children) {
    iterate(children, (child2) => this.#insertChild(domParent, beforeEl, metaParent, index4++, child2));
  }
  #insertChild(domParent, beforeEl, metaParent, index4, vnode) {
    switch (vnode.kind) {
      case element_kind: {
        const node = this.#createElement(metaParent, index4, vnode);
        this.#insertChildren(node, null, node[meta], 0, vnode.children);
        insertBefore(domParent, node, beforeEl);
        break;
      }
      case text_kind: {
        const node = this.#createTextNode(metaParent, index4, vnode);
        insertBefore(domParent, node, beforeEl);
        break;
      }
      case fragment_kind: {
        const marker = "lustre:fragment";
        const head = this.#createHead(marker, metaParent, index4, vnode);
        insertBefore(domParent, head, beforeEl);
        this.#insertChildren(domParent, beforeEl, head[meta], 0, vnode.children);
        if (this.#debug) {
          head[meta].endNode = createComment(` /${marker} `);
          insertBefore(domParent, head[meta].endNode, beforeEl);
        }
        break;
      }
      case unsafe_inner_html_kind: {
        const node = this.#createElement(metaParent, index4, vnode);
        this.#replaceInnerHtml({ node }, vnode);
        insertBefore(domParent, node, beforeEl);
        break;
      }
      case map_kind: {
        const head = this.#createHead("lustre:map", metaParent, index4, vnode);
        insertBefore(domParent, head, beforeEl);
        this.#insertChild(domParent, beforeEl, head[meta], 0, vnode.child);
        break;
      }
      case memo_kind: {
        const child2 = this.#memos?.get(vnode.view) ?? vnode.view();
        this.#insertChild(domParent, beforeEl, metaParent, index4, child2);
        break;
      }
    }
  }
  #createElement(parent, index4, { kind, key, tag, namespace, attributes }) {
    const node = createElementNS(namespace || NAMESPACE_HTML, tag);
    insertMetadataChild(kind, parent, node, index4, key);
    if (this.#debug && key) {
      setAttribute(node, "data-lustre-key", key);
    }
    iterate(attributes, (attribute3) => this.#createAttribute(node, attribute3));
    return node;
  }
  #createTextNode(parent, index4, { kind, key, content }) {
    const node = createTextNode(content ?? "");
    insertMetadataChild(kind, parent, node, index4, key);
    return node;
  }
  #createHead(marker, parent, index4, { kind, key }) {
    const node = this.#debug ? createComment(markerComment(marker, key)) : createTextNode("");
    insertMetadataChild(kind, parent, node, index4, key);
    return node;
  }
  #createAttribute(node, attribute3) {
    const { debouncers, handlers, throttles } = node[meta];
    const {
      kind,
      name,
      value: value2,
      prevent_default: prevent,
      debounce: debounceDelay,
      throttle: throttleDelay
    } = attribute3;
    switch (kind) {
      case attribute_kind: {
        const valueOrDefault = value2 ?? "";
        if (name === "virtual:defaultValue") {
          node.defaultValue = valueOrDefault;
          return;
        } else if (name === "virtual:defaultChecked") {
          node.defaultChecked = true;
          return;
        } else if (name === "virtual:defaultSelected") {
          node.defaultSelected = true;
          return;
        }
        if (valueOrDefault !== getAttribute(node, name)) {
          setAttribute(node, name, valueOrDefault);
        }
        SYNCED_ATTRIBUTES[name]?.added?.(node, valueOrDefault);
        break;
      }
      case property_kind:
        node[name] = value2;
        break;
      case event_kind: {
        if (handlers.has(name)) {
          removeEventListener(node, name, handleEvent);
        }
        const passive = prevent.kind === never_kind;
        addEventListener(node, name, handleEvent, { passive });
        this.#updateDebounceThrottle(throttles, name, throttleDelay);
        this.#updateDebounceThrottle(debouncers, name, debounceDelay);
        handlers.set(name, (event3) => this.#handleEvent(attribute3, event3));
        break;
      }
    }
  }
  #updateDebounceThrottle(map6, name, delay) {
    const debounceOrThrottle = map6.get(name);
    if (delay > 0) {
      if (debounceOrThrottle) {
        debounceOrThrottle.delay = delay;
      } else {
        map6.set(name, { delay });
      }
    } else if (debounceOrThrottle) {
      const { timeout } = debounceOrThrottle;
      if (timeout) {
        clearTimeout(timeout);
      }
      map6.delete(name);
    }
  }
  #handleEvent(attribute3, event3) {
    const { currentTarget, type } = event3;
    const { debouncers, throttles } = currentTarget[meta];
    const path = getPath(currentTarget);
    const {
      prevent_default: prevent,
      stop_propagation: stop,
      include
    } = attribute3;
    if (prevent.kind === always_kind)
      event3.preventDefault();
    if (stop.kind === always_kind)
      event3.stopPropagation();
    if (type === "submit") {
      event3.detail ??= {};
      event3.detail.formData = [
        ...new FormData(event3.target, event3.submitter).entries()
      ];
    }
    const data2 = this.#decodeEvent(event3, path, type, include);
    const throttle = throttles.get(type);
    if (throttle) {
      const now = Date.now();
      const last = throttle.last || 0;
      if (now > last + throttle.delay) {
        throttle.last = now;
        throttle.lastEvent = event3;
        this.#dispatch(event3, data2);
      }
    }
    const debounce = debouncers.get(type);
    if (debounce) {
      clearTimeout(debounce.timeout);
      debounce.timeout = setTimeout2(() => {
        if (event3 === throttles.get(type)?.lastEvent)
          return;
        this.#dispatch(event3, data2);
      }, debounce.delay);
    }
    if (!throttle && !debounce) {
      this.#dispatch(event3, data2);
    }
  }
}
var markerComment = (marker, key) => {
  if (key) {
    return ` ${marker} key="${escape(key)}" `;
  } else {
    return ` ${marker} `;
  }
};
var handleEvent = (event3) => {
  const { currentTarget, type } = event3;
  const handler = currentTarget[meta].handlers.get(type);
  handler(event3);
};
var syncedBooleanAttribute = (name) => {
  return {
    added(node) {
      node[name] = true;
    },
    removed(node) {
      node[name] = false;
    }
  };
};
var syncedAttribute = (name) => {
  return {
    added(node, value2) {
      node[name] = value2;
    }
  };
};
var SYNCED_ATTRIBUTES = {
  checked: syncedBooleanAttribute("checked"),
  selected: syncedBooleanAttribute("selected"),
  value: syncedAttribute("value"),
  autofocus: {
    added(node) {
      queueMicrotask(() => {
        node.focus?.();
      });
    }
  },
  autoplay: {
    added(node) {
      try {
        node.play?.();
      } catch (e) {
        console.error(e);
      }
    }
  }
};

// build/dev/javascript/lustre/lustre/element/keyed.mjs
function do_extract_keyed_children(loop$key_children_pairs, loop$keyed_children, loop$children) {
  while (true) {
    let key_children_pairs = loop$key_children_pairs;
    let keyed_children = loop$keyed_children;
    let children = loop$children;
    if (key_children_pairs instanceof Empty) {
      return [keyed_children, reverse(children)];
    } else {
      let rest = key_children_pairs.tail;
      let key = key_children_pairs.head[0];
      let element$1 = key_children_pairs.head[1];
      let keyed_element = to_keyed(key, element$1);
      let _block;
      if (key === "") {
        _block = keyed_children;
      } else {
        _block = insert2(keyed_children, key, keyed_element);
      }
      let keyed_children$1 = _block;
      let children$1 = prepend(keyed_element, children);
      loop$key_children_pairs = rest;
      loop$keyed_children = keyed_children$1;
      loop$children = children$1;
    }
  }
}
function extract_keyed_children(children) {
  return do_extract_keyed_children(children, empty2(), empty_list);
}
function element3(tag, attributes, children) {
  let $ = extract_keyed_children(children);
  let keyed_children;
  let children$1;
  keyed_children = $[0];
  children$1 = $[1];
  return element("", "", tag, attributes, children$1, keyed_children, false, is_void_html_element(tag, ""));
}
function namespaced2(namespace, tag, attributes, children) {
  let $ = extract_keyed_children(children);
  let keyed_children;
  let children$1;
  keyed_children = $[0];
  children$1 = $[1];
  return element("", namespace, tag, attributes, children$1, keyed_children, false, is_void_html_element(tag, namespace));
}
function fragment2(children) {
  let $ = extract_keyed_children(children);
  let keyed_children;
  let children$1;
  keyed_children = $[0];
  children$1 = $[1];
  return fragment("", children$1, keyed_children);
}

// build/dev/javascript/lustre/lustre/vdom/virtualise.ffi.mjs
var virtualise = (root2) => {
  const rootMeta = insertMetadataChild(element_kind, null, root2, 0, null);
  for (let child2 = root2.firstChild;child2; child2 = child2.nextSibling) {
    const result = virtualiseChild(rootMeta, root2, child2, 0);
    if (result)
      return result.vnode;
  }
  const placeholder2 = globalThis.document.createTextNode("");
  insertMetadataChild(text_kind, rootMeta, placeholder2, 0, null);
  root2.insertBefore(placeholder2, root2.firstChild);
  return none2();
};
var virtualiseChild = (meta2, domParent, child2, index4) => {
  if (child2.nodeType === COMMENT_NODE) {
    const data2 = child2.data.trim();
    if (data2.startsWith("lustre:fragment")) {
      return virtualiseFragment(meta2, domParent, child2, index4);
    }
    if (data2.startsWith("lustre:map")) {
      return virtualiseMap(meta2, domParent, child2, index4);
    }
    if (data2.startsWith("lustre:memo")) {
      return virtualiseMemo(meta2, domParent, child2, index4);
    }
    return null;
  }
  if (child2.nodeType === ELEMENT_NODE) {
    return virtualiseElement(meta2, child2, index4);
  }
  if (child2.nodeType === TEXT_NODE) {
    return virtualiseText(meta2, child2, index4);
  }
  return null;
};
var virtualiseElement = (metaParent, node, index4) => {
  const key = node.getAttribute("data-lustre-key") ?? "";
  if (key) {
    node.removeAttribute("data-lustre-key");
  }
  const meta2 = insertMetadataChild(element_kind, metaParent, node, index4, key);
  const tag = node.localName;
  const namespace = node.namespaceURI;
  const isHtmlElement = !namespace || namespace === NAMESPACE_HTML;
  if (isHtmlElement && INPUT_ELEMENTS.includes(tag)) {
    virtualiseInputEvents(tag, node);
  }
  const attributes = virtualiseAttributes(node);
  const children = [];
  for (let childNode = node.firstChild;childNode; ) {
    const child2 = virtualiseChild(meta2, node, childNode, children.length);
    if (child2) {
      children.push([child2.key, child2.vnode]);
      childNode = child2.next;
    } else {
      childNode = childNode.nextSibling;
    }
  }
  const vnode = isHtmlElement ? element3(tag, attributes, toList3(children)) : namespaced2(namespace, tag, attributes, toList3(children));
  return childResult(key, vnode, node.nextSibling);
};
var virtualiseText = (meta2, node, index4) => {
  insertMetadataChild(text_kind, meta2, node, index4, null);
  return childResult("", text2(node.data), node.nextSibling);
};
var virtualiseFragment = (metaParent, domParent, node, index4) => {
  const key = parseKey(node.data);
  const meta2 = insertMetadataChild(fragment_kind, metaParent, node, index4, key);
  const children = [];
  node = node.nextSibling;
  while (node && (node.nodeType !== COMMENT_NODE || node.data.trim() !== "/lustre:fragment")) {
    const child2 = virtualiseChild(meta2, domParent, node, children.length);
    if (child2) {
      children.push([child2.key, child2.vnode]);
      node = child2.next;
    } else {
      node = node.nextSibling;
    }
  }
  meta2.endNode = node;
  const vnode = fragment2(toList3(children));
  return childResult(key, vnode, node?.nextSibling);
};
var virtualiseMap = (metaParent, domParent, node, index4) => {
  const key = parseKey(node.data);
  const meta2 = insertMetadataChild(map_kind, metaParent, node, index4, key);
  const child2 = virtualiseNextChild(meta2, domParent, node, 0);
  if (!child2)
    return null;
  const vnode = map5(child2.vnode, (x) => x);
  return childResult(key, vnode, child2.next);
};
var virtualiseMemo = (meta2, domParent, node, index4) => {
  const key = parseKey(node.data);
  const child2 = virtualiseNextChild(meta2, domParent, node, index4);
  if (!child2)
    return null;
  domParent.removeChild(node);
  const vnode = memo2(toList3([ref({})]), () => child2.vnode);
  return childResult(key, vnode, child2.next);
};
var virtualiseNextChild = (meta2, domParent, node, index4) => {
  while (true) {
    node = node.nextSibling;
    if (!node)
      return null;
    const child2 = virtualiseChild(meta2, domParent, node, index4);
    if (child2)
      return child2;
  }
};
var childResult = (key, vnode, next) => {
  return { key, vnode, next };
};
var virtualiseAttributes = (node) => {
  const attributes = [];
  for (let i = 0;i < node.attributes.length; i++) {
    const attr = node.attributes[i];
    if (attr.name !== "xmlns") {
      attributes.push(attribute2(attr.localName, attr.value));
    }
  }
  return toList3(attributes);
};
var INPUT_ELEMENTS = ["input", "select", "textarea"];
var virtualiseInputEvents = (tag, node) => {
  const value2 = node.value;
  const checked = node.checked;
  if (tag === "input" && node.type === "checkbox" && !checked)
    return;
  if (tag === "input" && node.type === "radio" && !checked)
    return;
  if (node.type !== "checkbox" && node.type !== "radio" && !value2)
    return;
  queueMicrotask(() => {
    node.value = value2;
    node.checked = checked;
    node.dispatchEvent(new Event("input", { bubbles: true }));
    node.dispatchEvent(new Event("change", { bubbles: true }));
    if (globalThis.document.activeElement !== node) {
      node.dispatchEvent(new Event("blur", { bubbles: true }));
    }
  });
};
var parseKey = (data2) => {
  const keyMatch = data2.match(/key="([^"]*)"/);
  if (!keyMatch)
    return "";
  return unescapeKey(keyMatch[1]);
};
var unescapeKey = (key) => {
  return key.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#39;/g, "'");
};
var toList3 = (arr) => arr.reduceRight((xs, x) => List$NonEmpty(x, xs), empty_list);

// build/dev/javascript/lustre/lustre/runtime/client/runtime.ffi.mjs
var is_browser = () => !!globalThis.document;
class Runtime {
  constructor(root2, [model, effects], view, update2, options) {
    this.root = root2;
    this.#model = model;
    this.#view = view;
    this.#update = update2;
    this.root.addEventListener("context-request", (event3) => {
      if (!(event3.context && event3.callback))
        return;
      if (!this.#contexts.has(event3.context))
        return;
      event3.stopImmediatePropagation();
      const context = this.#contexts.get(event3.context);
      if (event3.subscribe) {
        const unsubscribe = () => {
          context.subscribers = context.subscribers.filter((subscriber) => subscriber !== event3.callback);
        };
        context.subscribers.push([event3.callback, unsubscribe]);
        event3.callback(context.value, unsubscribe);
      } else {
        event3.callback(context.value);
      }
    });
    const decodeEvent = (event3, path, name) => decode2(this.#cache, path, name, event3);
    const dispatch2 = (event3, data2) => {
      const [cache, result] = dispatch(this.#cache, data2);
      this.#cache = cache;
      if (Result$isOk(result)) {
        const handler = Result$Ok$0(result);
        if (handler.stop_propagation)
          event3.stopPropagation();
        if (handler.prevent_default)
          event3.preventDefault();
        this.dispatch(handler.message, false);
      }
    };
    this.#reconciler = new Reconciler(this.root, decodeEvent, dispatch2, options);
    this.#vdom = virtualise(this.root);
    this.#cache = new$4();
    this.#handleEffects(effects);
    this.#render();
  }
  root = null;
  dispatch(msg, shouldFlush = false) {
    if (this.#shouldQueue) {
      this.#queue.push(msg);
    } else {
      const [model, effects] = this.#update(this.#model, msg);
      this.#model = model;
      this.#tick(effects, shouldFlush);
    }
  }
  emit(event3, data2) {
    const target = this.root.host ?? this.root;
    target.dispatchEvent(new CustomEvent(event3, {
      detail: data2,
      bubbles: true,
      composed: true
    }));
  }
  provide(key, value2) {
    if (!this.#contexts.has(key)) {
      this.#contexts.set(key, { value: value2, subscribers: [] });
    } else {
      const context = this.#contexts.get(key);
      if (isEqual2(context.value, value2)) {
        return;
      }
      context.value = value2;
      for (let i = context.subscribers.length - 1;i >= 0; i--) {
        const [subscriber, unsubscribe] = context.subscribers[i];
        if (!subscriber) {
          context.subscribers.splice(i, 1);
          continue;
        }
        subscriber(value2, unsubscribe);
      }
    }
  }
  #model;
  #view;
  #update;
  #vdom;
  #cache;
  #reconciler;
  #contexts = new Map;
  #shouldQueue = false;
  #queue = [];
  #beforePaint = empty_list;
  #afterPaint = empty_list;
  #renderTimer = null;
  #actions = {
    dispatch: (msg) => this.dispatch(msg),
    emit: (event3, data2) => this.emit(event3, data2),
    select: () => {},
    root: () => this.root,
    provide: (key, value2) => this.provide(key, value2)
  };
  #tick(effects, shouldFlush = false) {
    this.#handleEffects(effects);
    if (!this.#renderTimer) {
      if (shouldFlush) {
        this.#renderTimer = "sync";
        queueMicrotask(() => this.#render());
      } else {
        this.#renderTimer = window.requestAnimationFrame(() => this.#render());
      }
    }
  }
  #handleEffects(effects) {
    this.#shouldQueue = true;
    while (true) {
      iterate(effects.synchronous, (effect) => effect(this.#actions));
      this.#beforePaint = append4(this.#beforePaint, effects.before_paint);
      this.#afterPaint = append4(this.#afterPaint, effects.after_paint);
      if (!this.#queue.length)
        break;
      const msg = this.#queue.shift();
      [this.#model, effects] = this.#update(this.#model, msg);
    }
    this.#shouldQueue = false;
  }
  #render() {
    this.#renderTimer = null;
    const next = this.#view(this.#model);
    const { patch, cache } = diff(this.#cache, this.#vdom, next);
    this.#cache = cache;
    this.#vdom = next;
    this.#reconciler.push(patch, memos(cache));
    if (List$isNonEmpty(this.#beforePaint)) {
      const effects = makeEffect(this.#beforePaint);
      this.#beforePaint = empty_list;
      queueMicrotask(() => {
        this.#tick(effects, true);
      });
    }
    if (List$isNonEmpty(this.#afterPaint)) {
      const effects = makeEffect(this.#afterPaint);
      this.#afterPaint = empty_list;
      window.requestAnimationFrame(() => this.#tick(effects, true));
    }
  }
}
function makeEffect(synchronous) {
  return {
    synchronous,
    after_paint: empty_list,
    before_paint: empty_list
  };
}
var copiedStyleSheets = new WeakMap;

// build/dev/javascript/lustre/lustre/runtime/client/spa.ffi.mjs
class Spa {
  #runtime;
  constructor(root2, [init, effects], update2, view) {
    this.#runtime = new Runtime(root2, [init, effects], view, update2);
  }
  send(message) {
    if (Message$isEffectDispatchedMessage(message)) {
      this.dispatch(message.message, false);
    } else if (Message$isEffectEmitEvent(message)) {
      this.emit(message.name, message.data);
    } else if (Message$isSystemRequestedShutdown(message)) {}
  }
  dispatch(msg) {
    this.#runtime.dispatch(msg);
  }
  emit(event3, data2) {
    this.#runtime.emit(event3, data2);
  }
}
var start = ({ init, update: update2, view }, selector, flags) => {
  if (!is_browser())
    return Result$Error(Error$NotABrowser());
  const root2 = selector instanceof HTMLElement ? selector : globalThis.document.querySelector(selector);
  if (!root2)
    return Result$Error(Error$ElementNotFound(selector));
  return Result$Ok(new Spa(root2, init(flags), update2, view));
};

// build/dev/javascript/lustre/lustre/runtime/server/runtime.ffi.mjs
class Runtime2 {
  #model;
  #update;
  #view;
  #config;
  #vdom;
  #cache;
  #providers = make();
  #callbacks = /* @__PURE__ */ new Set;
  constructor(_, init, update2, view, config2, start_arguments) {
    const [model, effects] = init(start_arguments);
    this.#model = model;
    this.#update = update2;
    this.#view = view;
    this.#config = config2;
    this.#vdom = this.#view(this.#model);
    this.#cache = from_node(this.#vdom);
    this.#handle_effect(effects);
  }
  send(msg) {
    if (Message$isClientDispatchedMessage(msg)) {
      const { message } = msg;
      const next = this.#handle_client_message(message);
      const diff2 = diff(this.#cache, this.#vdom, next);
      this.#vdom = next;
      this.#cache = diff2.cache;
      this.broadcast(reconcile(diff2.patch, memos(diff2.cache)));
    } else if (Message$isClientRegisteredCallback(msg)) {
      const { callback } = msg;
      this.#callbacks.add(callback);
      callback(mount(this.#config.open_shadow_root, this.#config.adopt_styles, keys(this.#config.attributes), keys(this.#config.properties), keys(this.#config.contexts), this.#providers, this.#vdom, memos(this.#cache)));
      if (Option$isSome(config.on_connect)) {
        this.#dispatch(Option$Some$0(config.on_connect));
      }
    } else if (Message$isClientDeregisteredCallback(msg)) {
      const { callback } = msg;
      this.#callbacks.delete(callback);
      if (Option$isSome(config.on_disconnect)) {
        this.#dispatch(Option$Some$0(config.on_disconnect));
      }
    } else if (Message$isEffectDispatchedMessage(msg)) {
      const { message } = msg;
      const [model, effect] = this.#update(this.#model, message);
      const next = this.#view(model);
      const diff2 = diff(this.#cache, this.#vdom, next);
      this.#handle_effect(effect);
      this.#model = model;
      this.#vdom = next;
      this.#cache = diff2.cache;
      this.broadcast(reconcile(diff2.patch, memos(diff2.cache)));
    } else if (Message$isEffectEmitEvent(msg)) {
      const { name, data: data2 } = msg;
      this.broadcast(emit(name, data2));
    } else if (Message$isEffectProvidedValue(msg)) {
      const { key, value: value2 } = msg;
      const existing = get(this.#providers, key);
      if (Result$isOk(existing) && isEqual2(Result$Ok$0(existing), value2)) {
        return;
      }
      this.#providers = insert(this.#providers, key, value2);
      this.broadcast(provide(key, value2));
    } else if (Message$isSystemRequestedShutdown(msg)) {
      this.#model = null;
      this.#update = null;
      this.#view = null;
      this.#config = null;
      this.#vdom = null;
      this.#cache = null;
      this.#providers = null;
      this.#callbacks.clear();
    }
  }
  broadcast(msg) {
    for (const callback of this.#callbacks) {
      callback(msg);
    }
  }
  #handle_client_message(msg) {
    if (ServerMessage$isBatch(msg)) {
      const { messages } = msg;
      let model = this.#model;
      let effect = none();
      for (let list4 = messages;List$NonEmpty$rest(list4); list4 = List$NonEmpty$rest(list4)) {
        const result = this.#handle_client_message(List$NonEmpty$first(list4));
        if (Result$isOk(result)) {
          model = Result$Ok$0(result)[0];
          effect = batch(toList2([effect, Result$Ok$0(result)[1]]));
          break;
        }
      }
      this.#handle_effect(effect);
      this.#model = model;
      return this.#view(model);
    } else if (ServerMessage$isAttributeChanged(msg)) {
      const { name, value: value2 } = msg;
      const result = this.#handle_attribute_change(name, value2);
      if (!Result$isOk(result)) {
        return this.#vdom;
      }
      return this.#dispatch(Result$Ok$0(result));
    } else if (ServerMessage$isPropertyChanged(msg)) {
      const { name, value: value2 } = msg;
      const result = this.#handle_properties_change(name, value2);
      if (!Result$isOk(result)) {
        return this.#vdom;
      }
      return this.#dispatch(Result$Ok$0(result));
    } else if (ServerMessage$isEventFired(msg)) {
      const { path, name, event: event3 } = msg;
      const [cache, result] = handle(this.#cache, path, name, event3);
      this.#cache = cache;
      if (!Result$isOk(result)) {
        return this.#vdom;
      }
      const { message } = Result$Ok$0(result);
      return this.#dispatch(message);
    } else if (ServerMessage$isContextProvided(msg)) {
      const { key, value: value2 } = msg;
      let result = get(this.#config.contexts, key);
      if (!Result$isOk(result)) {
        return this.#vdom;
      }
      result = run(value2, Result$Ok$0(result));
      if (!Result$isOk(result)) {
        return this.#vdom;
      }
      return this.#dispatch(Result$Ok$0(result));
    }
  }
  #dispatch(msg) {
    const [model, effects] = this.#update(this.#model, msg);
    this.#handle_effect(effects);
    this.#model = model;
    return this.#view(this.#model);
  }
  #handle_attribute_change(name, value2) {
    const result = get(this.#config.attributes, name);
    if (!Result$isOk(result)) {
      return result;
    }
    return Result$Ok$0(result)(value2);
  }
  #handle_properties_change(name, value2) {
    const result = get(this.#config.properties, name);
    if (!Result$isOk(result)) {
      return result;
    }
    return Result$Ok$0(result)(value2);
  }
  #handle_effect(effect) {
    const dispatch2 = (message) => this.send(Message$EffectDispatchedMessage(message));
    const emit2 = (name, data2) => this.send(Message$EffectEmitEvent(name, data2));
    const select = () => {
      return;
    };
    const internals = () => {
      return;
    };
    const provide2 = (key, value2) => this.send(Message$EffectProvidedValue(key, value2));
    globalThis.queueMicrotask(() => {
      perform(effect, dispatch2, emit2, select, internals, provide2);
    });
  }
}

// build/dev/javascript/lustre/lustre.mjs
class ElementNotFound extends CustomType {
  constructor(selector) {
    super();
    this.selector = selector;
  }
}
var Error$ElementNotFound = (selector) => new ElementNotFound(selector);
class NotABrowser extends CustomType {
}
var Error$NotABrowser = () => new NotABrowser;
function application(init, update2, view) {
  return new App(new None, init, update2, view, default_config);
}
function start4(app, selector, arguments$) {
  return guard(!is_browser(), new Error2(new NotABrowser), () => {
    return start(app, selector, arguments$);
  });
}

// build/dev/javascript/lustre/lustre/element/svg.mjs
var namespace = "http://www.w3.org/2000/svg";
function line(attrs) {
  return namespaced(namespace, "line", attrs, empty_list);
}
function svg(attrs, children) {
  return namespaced(namespace, "svg", attrs, children);
}

// build/dev/javascript/lustre/lustre/event.mjs
function on(name, handler) {
  return event(name, map3(handler, (msg) => {
    return new Handler(false, false, msg);
  }), empty_list, never, never, 0, 0);
}
function on_click(msg) {
  return on("click", success(msg));
}
function on_input(msg) {
  return on("input", subfield(toList(["target", "value"]), string2, (value2) => {
    return success(msg(value2));
  }));
}
// build/dev/javascript/byoa/byoa/types.mjs
class Landing extends CustomType {
}
class Login extends CustomType {
}
class Signup extends CustomType {
}
class Home extends CustomType {
}
class Archive extends CustomType {
}
class Spaces extends CustomType {
}
class SpaceDetail extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class Graph extends CustomType {
}
class Serendipity extends CustomType {
}
class Review extends CustomType {
}
class Settings extends CustomType {
}
class Trash extends CustomType {
}
class Editor extends CustomType {
}
class Storybook extends CustomType {
}
class NotFound extends CustomType {
}
class Constellation extends CustomType {
}
class Outline extends CustomType {
}
class Default extends CustomType {
}
class Byoa extends CustomType {
}
class Brutalist extends CustomType {
}
class Neubrutalism extends CustomType {
}
class Muji extends CustomType {
}
class Glassmorphism extends CustomType {
}
class Nasa extends CustomType {
}
class Nord extends CustomType {
}
class RetroTerminal extends CustomType {
}
class Dark extends CustomType {
}
class SkinDefault extends CustomType {
}
class Shadcn extends CustomType {
}
class Material extends CustomType {
}
class SkinBrutalist extends CustomType {
}
class Glassmorphic extends CustomType {
}
class Native extends CustomType {
}
class Editorial extends CustomType {
}
class Technical extends CustomType {
}
class Warm extends CustomType {
}
class Helvetica extends CustomType {
}
class InterMono extends CustomType {
}
class Cobalt extends CustomType {
}
class Ember extends CustomType {
}
class Moss extends CustomType {
}
class Rose extends CustomType {
}
class Compact extends CustomType {
}
class Cozy extends CustomType {
}
class Active extends CustomType {
}
class Archived extends CustomType {
}
class Trashed extends CustomType {
}
class Article extends CustomType {
}
class Image extends CustomType {
}
class Video extends CustomType {
}
class Note extends CustomType {
}
class Book extends CustomType {
}
class Social extends CustomType {
}
class Product extends CustomType {
}
class Card extends CustomType {
  constructor(id, title2, blurb, source, card_type, status, tags, palette, accent, x, y) {
    super();
    this.id = id;
    this.title = title2;
    this.blurb = blurb;
    this.source = source;
    this.card_type = card_type;
    this.status = status;
    this.tags = tags;
    this.palette = palette;
    this.accent = accent;
    this.x = x;
    this.y = y;
  }
}
class Link extends CustomType {
  constructor(source_id, target_id, shared_tag, label2, weight) {
    super();
    this.source_id = source_id;
    this.target_id = target_id;
    this.shared_tag = shared_tag;
    this.label = label2;
    this.weight = weight;
  }
}
class ArchiveCard extends CustomType {
}
class RestoreCard extends CustomType {
}
class MoveToTrash extends CustomType {
}
class RecoverToLibrary extends CustomType {
}
class RecoverToArchive extends CustomType {
}
class Space extends CustomType {
  constructor(id, name, description, focus_tag, query_label) {
    super();
    this.id = id;
    this.name = name;
    this.description = description;
    this.focus_tag = focus_tag;
    this.query_label = query_label;
  }
}
class Title extends CustomType {
}
class Description extends CustomType {
}
class Tags extends CustomType {
}
class ReviewItem extends CustomType {
  constructor(id, card_id, kind, current_value, proposed_value, confidence, critique) {
    super();
    this.id = id;
    this.card_id = card_id;
    this.kind = kind;
    this.current_value = current_value;
    this.proposed_value = proposed_value;
    this.confidence = confidence;
    this.critique = critique;
  }
}

// build/dev/javascript/byoa/byoa/cards.mjs
var FILEPATH = "src/byoa/cards.gleam";

class CaptureDraft extends CustomType {
  constructor(title2, source, blurb, tags, card_type) {
    super();
    this.title = title2;
    this.source = source;
    this.blurb = blurb;
    this.tags = tags;
    this.card_type = card_type;
  }
}
function new_draft() {
  return new CaptureDraft("", "", "", "", new Note);
}
function insert4(cards, card) {
  return prepend(card, cards);
}
function accent_for_type(card_type) {
  if (card_type instanceof Article) {
    return "oklch(0.58 0.16 255)";
  } else if (card_type instanceof Image) {
    return "oklch(0.61 0.14 235)";
  } else if (card_type instanceof Video) {
    return "oklch(0.63 0.18 290)";
  } else if (card_type instanceof Note) {
    return "oklch(0.55 0.14 210)";
  } else if (card_type instanceof Book) {
    return "oklch(0.66 0.15 80)";
  } else if (card_type instanceof Social) {
    return "oklch(0.59 0.14 190)";
  } else {
    return "oklch(0.62 0.14 45)";
  }
}
function palette_for_type(card_type) {
  if (card_type instanceof Article) {
    return "linear-gradient(145deg, oklch(0.83 0.03 245), oklch(0.6 0.08 255))";
  } else if (card_type instanceof Image) {
    return "linear-gradient(145deg, oklch(0.84 0.03 220), oklch(0.58 0.1 235))";
  } else if (card_type instanceof Video) {
    return "linear-gradient(145deg, oklch(0.76 0.05 300), oklch(0.47 0.12 290))";
  } else if (card_type instanceof Note) {
    return "linear-gradient(145deg, oklch(0.82 0.03 210), oklch(0.56 0.09 210))";
  } else if (card_type instanceof Book) {
    return "linear-gradient(145deg, oklch(0.83 0.04 85), oklch(0.64 0.1 70))";
  } else if (card_type instanceof Social) {
    return "linear-gradient(145deg, oklch(0.8 0.04 190), oklch(0.55 0.1 190))";
  } else {
    return "linear-gradient(145deg, oklch(0.79 0.03 45), oklch(0.56 0.09 36))";
  }
}
function parse_tags(source) {
  let _pipe = source;
  let _pipe$1 = replace(_pipe, "·", ",");
  let _pipe$2 = split2(_pipe$1, ",");
  let _pipe$3 = map2(_pipe$2, trim);
  return filter(_pipe$3, (tag) => {
    return tag !== "";
  });
}
function prepare2(cards, draft) {
  let title2 = trim(draft.title);
  let source = trim(draft.source);
  let blurb = trim(draft.blurb);
  let tags = parse_tags(draft.tags);
  let $ = title2 === "" || source === "" || blurb === "" || isEqual(tags, toList([]));
  if ($) {
    return new Error2("Every capture needs a title, source, note, and at least one tag.");
  } else {
    let index4 = length(cards) + 1;
    let $1 = modulo(index4 * 17, 68);
    let x_offset;
    if ($1 instanceof Ok) {
      x_offset = $1[0];
    } else {
      throw makeError("let_assert", FILEPATH, "byoa/cards", 46, "prepare", "Pattern match failed, no pattern matched the value.", {
        value: $1,
        start: 1255,
        end: 1311,
        pattern_start: 1266,
        pattern_end: 1278
      });
    }
    let $2 = modulo(index4 * 23, 68);
    let y_offset;
    if ($2 instanceof Ok) {
      y_offset = $2[0];
    } else {
      throw makeError("let_assert", FILEPATH, "byoa/cards", 47, "prepare", "Pattern match failed, no pattern matched the value.", {
        value: $2,
        start: 1318,
        end: 1374,
        pattern_start: 1329,
        pattern_end: 1341
      });
    }
    return new Ok(new Card("c" + to_string(index4), title2, blurb, source, draft.card_type, new Active, tags, palette_for_type(draft.card_type), accent_for_type(draft.card_type), 16 + x_offset, 16 + y_offset));
  }
}
function update_status(cards, id, status) {
  return map2(cards, (card) => {
    let $ = card.id === id;
    if ($) {
      return new Card(card.id, card.title, card.blurb, card.source, card.card_type, status, card.tags, card.palette, card.accent, card.x, card.y);
    } else {
      return card;
    }
  });
}
function apply_action(cards, id, action) {
  let _block;
  if (action instanceof ArchiveCard) {
    _block = new Archived;
  } else if (action instanceof RestoreCard) {
    _block = new Active;
  } else if (action instanceof MoveToTrash) {
    _block = new Trashed;
  } else if (action instanceof RecoverToLibrary) {
    _block = new Active;
  } else {
    _block = new Archived;
  }
  let status = _block;
  return update_status(cards, id, status);
}
function actions_for(screen, status) {
  if (status instanceof Active) {
    return toList([new ArchiveCard, new MoveToTrash]);
  } else if (status instanceof Archived) {
    if (screen instanceof Trash) {
      return toList([new RecoverToLibrary, new RecoverToArchive]);
    } else {
      return toList([new RestoreCard, new MoveToTrash]);
    }
  } else {
    return toList([new RecoverToLibrary, new RecoverToArchive]);
  }
}

// build/dev/javascript/byoa/byoa/ai_ffi.mjs
var STORAGE_KEY = "byoa-local-ai-enabled";
var STOPWORDS = new Set([
  "about",
  "after",
  "again",
  "against",
  "among",
  "because",
  "before",
  "being",
  "between",
  "content",
  "could",
  "design",
  "from",
  "have",
  "into",
  "later",
  "local",
  "meant",
  "more",
  "other",
  "over",
  "should",
  "that",
  "their",
  "there",
  "these",
  "this",
  "through",
  "used",
  "very",
  "what",
  "when",
  "where",
  "which",
  "with",
  "without"
]);
var TAG_RULES = [
  { match: /\b(ai|llm|model|prompt|agent)\b/i, tag: "ai" },
  { match: /\b(system|workflow|pipeline|state)\b/i, tag: "systems" },
  { match: /\b(archive|catalog|library|reference|memory)\b/i, tag: "archives" },
  { match: /\b(tag|metadata|taxonomy|classification)\b/i, tag: "metadata" },
  { match: /\b(graph|cluster|network|connection)\b/i, tag: "graph" },
  { match: /\b(motion|animation|transition)\b/i, tag: "motion" },
  { match: /\b(ui|ux|interface|typography|layout|editorial)\b/i, tag: "design" },
  { match: /\b(photo|image|visual|poster|scan)\b/i, tag: "image" },
  { match: /\b(video|film|cinema|clip)\b/i, tag: "video" },
  { match: /\b(book|essay|reading|chapter)\b/i, tag: "reading" },
  { match: /\b(product|tool|app|hardware)\b/i, tag: "product" },
  { match: /\b(research|study|analysis)\b/i, tag: "research" },
  { match: /\b(space|architecture|room|material)\b/i, tag: "space" },
  { match: /\b(capture|collect|save|saved)\b/i, tag: "capture" }
];
function loadEnabled(callback) {
  try {
    callback(globalThis.localStorage?.getItem(STORAGE_KEY) === "true");
  } catch {
    callback(false);
  }
}
function persistEnabled(enabled) {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, String(enabled));
  } catch {}
}
function analyzeCapture(payload, onSuccess, onError) {
  try {
    const input2 = JSON.parse(payload);
    setTimeout(() => {
      onSuccess(JSON.stringify(buildCaptureSuggestion(input2)));
    }, 180);
  } catch (error) {
    onError(toMessage(error, "Capture analysis failed."));
  }
}
function rewriteReview(payload, onSuccess, onError) {
  try {
    const input2 = JSON.parse(payload);
    setTimeout(() => {
      onSuccess(JSON.stringify(buildReviewSuggestion(input2)));
    }, 160);
  } catch (error) {
    onError(toMessage(error, "Review rewrite failed."));
  }
}
function buildCaptureSuggestion(input2) {
  const seed = [input2.title, input2.source, input2.blurb].filter(Boolean).join(". ");
  const tags = buildTags(seed, input2.tags);
  const cardType = inferCardType(seed, input2.card_type);
  return {
    title: cleanTitle(input2.title) || deriveTitle(seed),
    blurb: summarize(input2.blurb || input2.source || input2.title),
    tags,
    card_type: cardType,
    confidence: confidenceFor(tags, cardType, input2.title),
    note: `Suggested ${cardType} metadata from the current source and description using the local BYOA classifier.`
  };
}
function buildReviewSuggestion(input2) {
  const joinedTags = Array.isArray(input2.tags) ? input2.tags.join(", ") : "";
  const seed = [input2.title, input2.source, input2.blurb, joinedTags].filter(Boolean).join(". ");
  const kind = String(input2.kind || "description");
  if (kind === "title") {
    return {
      proposed_value: deriveTitle(seed),
      confidence: confidenceFor(buildTags(seed, joinedTags), inferCardType(seed, "article"), input2.title),
      critique: "The rewrite tightens the lead noun phrase so the card scans faster in dense archive views."
    };
  }
  if (kind === "tags") {
    return {
      proposed_value: buildTags(seed, joinedTags).join(", "),
      confidence: 82,
      critique: "The tag set shifts toward specific retrieval terms instead of broad archive language."
    };
  }
  return {
    proposed_value: summarize(input2.blurb || input2.current_value || input2.proposed_value || seed),
    confidence: 79,
    critique: "The description compresses the main idea into one calmer sentence that works in list, graph, and review surfaces."
  };
}
function inferCardType(text4, fallback) {
  const value2 = String(text4 || "").toLowerCase();
  if (/\b(youtube|vimeo|video|film|clip|watch)\b/.test(value2))
    return "video";
  if (/\b(photo|image|poster|scan|gallery)\b/.test(value2))
    return "image";
  if (/\b(book|chapter|novel|essay|read)\b/.test(value2))
    return "book";
  if (/\b(thread|tweet|post|social)\b/.test(value2))
    return "social";
  if (/\b(tool|product|hardware|app)\b/.test(value2))
    return "product";
  if (/\b(note|checklist|memo|draft)\b/.test(value2))
    return "note";
  return fallback || "article";
}
function buildTags(text4, existing) {
  const ordered = [];
  const push = (tag) => {
    if (!tag || ordered.includes(tag))
      return;
    ordered.push(tag);
  };
  for (const rule of TAG_RULES) {
    if (rule.match.test(text4))
      push(rule.tag);
  }
  tokenize(existing).forEach((word) => push(normalizeTag(word)));
  tokenize(text4).filter((word) => word.length > 2 && !STOPWORDS.has(word)).map(normalizeTag).forEach(push);
  while (ordered.length < 3) {
    push(["research", "systems", "capture"][ordered.length]);
  }
  return ordered.slice(0, 5);
}
function confidenceFor(tags, cardType, title2) {
  let score = 68;
  score += Math.min(tags.length * 4, 16);
  if (cardType !== "article")
    score += 6;
  if (cleanTitle(title2))
    score += 4;
  return Math.min(score, 92);
}
function summarize(text4) {
  const clean = String(text4 || "").replace(/\s+/g, " ").trim();
  if (!clean) {
    return "A locally classified capture ready for refinement before it enters the archive.";
  }
  const sentence = clean.split(/[.!?]\s/)[0].trim();
  const clipped = sentence.length > 160 ? sentence.slice(0, 157).trimEnd() + "..." : sentence;
  return clipped || clean.slice(0, 157).trimEnd() + "...";
}
function deriveTitle(text4) {
  const words = tokenize(text4).filter((word) => word.length > 2 && !STOPWORDS.has(word)).slice(0, 7).map((word) => word.charAt(0).toUpperCase() + word.slice(1));
  return words.length === 0 ? "Untitled capture" : words.join(" ");
}
function cleanTitle(title2) {
  const value2 = String(title2 || "").replace(/\s+/g, " ").trim();
  return value2.length > 0 ? value2 : "";
}
function tokenize(text4) {
  return String(text4 || "").toLowerCase().replace(/[#.,/!?()[\]:;]/g, " ").split(/\s+/).filter(Boolean);
}
function normalizeTag(tag) {
  return String(tag).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function toMessage(error, fallback) {
  return error instanceof Error ? error.message : fallback;
}

// build/dev/javascript/byoa/byoa/ai.mjs
class AiDisabled extends CustomType {
}
class AiReady extends CustomType {
}
class AiAnalyzing extends CustomType {
}
class AiError extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class CaptureSuggestion extends CustomType {
  constructor(title2, blurb, tags, card_type, confidence, note) {
    super();
    this.title = title2;
    this.blurb = blurb;
    this.tags = tags;
    this.card_type = card_type;
    this.confidence = confidence;
    this.note = note;
  }
}
class ReviewSuggestion extends CustomType {
  constructor(proposed_value, confidence, critique) {
    super();
    this.proposed_value = proposed_value;
    this.confidence = confidence;
    this.critique = critique;
  }
}
function load_enabled(to_message) {
  return from2((dispatch2) => {
    return loadEnabled((enabled) => {
      return dispatch2(to_message(enabled));
    });
  });
}
function persist_enabled(enabled) {
  return from2((_) => {
    return persistEnabled(enabled);
  });
}
function card_type_decoder() {
  return then$(string2, (value2) => {
    if (value2 === "article") {
      return success(new Article);
    } else if (value2 === "image") {
      return success(new Image);
    } else if (value2 === "video") {
      return success(new Video);
    } else if (value2 === "note") {
      return success(new Note);
    } else if (value2 === "book") {
      return success(new Book);
    } else if (value2 === "social") {
      return success(new Social);
    } else if (value2 === "product") {
      return success(new Product);
    } else {
      return failure(new Article, "CardType");
    }
  });
}
function capture_suggestion_decoder() {
  return field("title", string2, (title2) => {
    return field("blurb", string2, (blurb) => {
      return field("tags", list2(string2), (tags) => {
        return field("card_type", card_type_decoder(), (card_type) => {
          return field("confidence", int2, (confidence) => {
            return field("note", string2, (note) => {
              return success(new CaptureSuggestion(title2, blurb, join(tags, ", "), card_type, confidence, note));
            });
          });
        });
      });
    });
  });
}
function parse_capture_suggestion(payload) {
  let $ = parse(payload, capture_suggestion_decoder());
  if ($ instanceof Ok) {
    return $;
  } else {
    return new Error2("The local AI result could not be decoded.");
  }
}
function card_type_name(card_type) {
  if (card_type instanceof Article) {
    return "article";
  } else if (card_type instanceof Image) {
    return "image";
  } else if (card_type instanceof Video) {
    return "video";
  } else if (card_type instanceof Note) {
    return "note";
  } else if (card_type instanceof Book) {
    return "book";
  } else if (card_type instanceof Social) {
    return "social";
  } else {
    return "product";
  }
}
function analyze_capture(draft, on_success, on_error) {
  let title2;
  let source;
  let blurb;
  let tags;
  let card_type;
  title2 = draft.title;
  source = draft.source;
  blurb = draft.blurb;
  tags = draft.tags;
  card_type = draft.card_type;
  let _block;
  let _pipe = object2(toList([
    ["title", string3(title2)],
    ["source", string3(source)],
    ["blurb", string3(blurb)],
    ["tags", string3(tags)],
    ["card_type", string3(card_type_name(card_type))]
  ]));
  _block = to_string2(_pipe);
  let payload = _block;
  return from2((dispatch2) => {
    return analyzeCapture(payload, (raw) => {
      let $ = parse_capture_suggestion(raw);
      if ($ instanceof Ok) {
        let suggestion = $[0];
        return dispatch2(on_success(suggestion));
      } else {
        let message = $[0];
        return dispatch2(on_error(message));
      }
    }, (message) => {
      return dispatch2(on_error(message));
    });
  });
}
function review_suggestion_decoder() {
  return field("proposed_value", string2, (proposed_value) => {
    return field("confidence", int2, (confidence) => {
      return field("critique", string2, (critique) => {
        return success(new ReviewSuggestion(proposed_value, confidence, critique));
      });
    });
  });
}
function parse_review_suggestion(payload) {
  let $ = parse(payload, review_suggestion_decoder());
  if ($ instanceof Ok) {
    return $;
  } else {
    return new Error2("The local AI review result could not be decoded.");
  }
}
function review_kind_name(kind) {
  if (kind instanceof Title) {
    return "title";
  } else if (kind instanceof Description) {
    return "description";
  } else {
    return "tags";
  }
}
function rewrite_review(card, item, on_success, on_error) {
  let _block;
  let _pipe = object2(toList([
    ["title", string3(card.title)],
    ["source", string3(card.source)],
    ["blurb", string3(card.blurb)],
    ["tags", array2(card.tags, string3)],
    ["kind", string3(review_kind_name(item.kind))],
    ["current_value", string3(item.current_value)],
    ["proposed_value", string3(item.proposed_value)]
  ]));
  _block = to_string2(_pipe);
  let payload = _block;
  return from2((dispatch2) => {
    return rewriteReview(payload, (raw) => {
      let $ = parse_review_suggestion(raw);
      if ($ instanceof Ok) {
        let suggestion = $[0];
        return dispatch2(on_success(suggestion));
      } else {
        let message = $[0];
        return dispatch2(on_error(message));
      }
    }, (message) => {
      return dispatch2(on_error(message));
    });
  });
}

// build/dev/javascript/byoa/byoa/api_ffi.mjs
function resolveBaseUrl() {
  const configured = globalThis.BYOA_API_BASE_URL;
  if (typeof configured === "string" && configured.trim() !== "") {
    return configured.replace(/\/$/, "");
  }
  return "http://127.0.0.1:3000";
}
function parseRequest(payload) {
  const parsed = JSON.parse(payload);
  return {
    method: parsed.method,
    path: parsed.path,
    body: parsed.body
  };
}
function parseError(status, text4) {
  if (text4) {
    try {
      const parsed = JSON.parse(text4);
      if (typeof parsed.error === "string" && parsed.error.trim() !== "") {
        return parsed.error;
      }
    } catch (_) {
      return `Rails API request failed (${status}): ${text4}`;
    }
  }
  return `Rails API request failed (${status}).`;
}
function request(payload, onSuccess, onError) {
  let request2;
  try {
    request2 = parseRequest(payload);
  } catch (_) {
    onError("The frontend could not encode a valid Rails API request.");
    return;
  }
  const baseUrl = resolveBaseUrl();
  const url = new URL(request2.path, baseUrl).toString();
  const hasBody = request2.body && request2.body.trim() !== "";
  fetch(url, {
    method: request2.method,
    headers: hasBody ? { "Content-Type": "application/json" } : undefined,
    body: hasBody ? request2.body : undefined
  }).then(async (response) => {
    const text4 = await response.text();
    if (!response.ok) {
      onError(parseError(response.status, text4));
      return;
    }
    onSuccess(text4);
  }).catch(() => {
    onError(`Could not reach the Rails API at ${baseUrl}. Start it with bun run setup:api and bun run dev:api.`);
  });
}

// build/dev/javascript/byoa/byoa/api.mjs
class BootPayload extends CustomType {
  constructor(cards, links, spaces, review_items) {
    super();
    this.cards = cards;
    this.links = links;
    this.spaces = spaces;
    this.review_items = review_items;
  }
}
function review_kind_decoder() {
  return then$(string2, (value2) => {
    if (value2 === "title") {
      return success(new Title);
    } else if (value2 === "description") {
      return success(new Description);
    } else if (value2 === "tags") {
      return success(new Tags);
    } else {
      return failure(new Title, "ReviewKind");
    }
  });
}
function review_item_decoder() {
  return field("id", string2, (id) => {
    return field("card_id", string2, (card_id) => {
      return field("kind", review_kind_decoder(), (kind) => {
        return field("current_value", string2, (current_value) => {
          return field("proposed_value", string2, (proposed_value) => {
            return field("confidence", int2, (confidence) => {
              return field("critique", string2, (critique) => {
                return success(new ReviewItem(id, card_id, kind, current_value, proposed_value, confidence, critique));
              });
            });
          });
        });
      });
    });
  });
}
function space_decoder() {
  return field("id", string2, (id) => {
    return field("name", string2, (name) => {
      return field("description", string2, (description) => {
        return field("focus_tag", string2, (focus_tag) => {
          return field("query_label", string2, (query_label) => {
            return success(new Space(id, name, description, focus_tag, query_label));
          });
        });
      });
    });
  });
}
function link_decoder() {
  return field("source_id", string2, (source_id) => {
    return field("target_id", string2, (target_id) => {
      return field("shared_tag", string2, (shared_tag) => {
        return field("label", string2, (label2) => {
          return field("weight", int2, (weight) => {
            return success(new Link(source_id, target_id, shared_tag, label2, weight));
          });
        });
      });
    });
  });
}
function card_status_decoder() {
  return then$(string2, (value2) => {
    if (value2 === "active") {
      return success(new Active);
    } else if (value2 === "archived") {
      return success(new Archived);
    } else if (value2 === "trashed") {
      return success(new Trashed);
    } else {
      return failure(new Active, "CardStatus");
    }
  });
}
function card_type_decoder2() {
  return then$(string2, (value2) => {
    if (value2 === "article") {
      return success(new Article);
    } else if (value2 === "image") {
      return success(new Image);
    } else if (value2 === "video") {
      return success(new Video);
    } else if (value2 === "note") {
      return success(new Note);
    } else if (value2 === "book") {
      return success(new Book);
    } else if (value2 === "social") {
      return success(new Social);
    } else if (value2 === "product") {
      return success(new Product);
    } else {
      return failure(new Article, "CardType");
    }
  });
}
function card_decoder() {
  return field("id", string2, (id) => {
    return field("title", string2, (title2) => {
      return field("blurb", string2, (blurb) => {
        return field("source", string2, (source) => {
          return field("card_type", card_type_decoder2(), (card_type) => {
            return field("status", card_status_decoder(), (status) => {
              return field("tags", list2(string2), (tags) => {
                return field("palette", string2, (palette) => {
                  return field("accent", string2, (accent) => {
                    return field("x", int2, (x) => {
                      return field("y", int2, (y) => {
                        return success(new Card(id, title2, blurb, source, card_type, status, tags, palette, accent, x, y));
                      });
                    });
                  });
                });
              });
            });
          });
        });
      });
    });
  });
}
function boot_payload_decoder() {
  return field("cards", list2(card_decoder()), (cards) => {
    return field("links", list2(link_decoder()), (links) => {
      return field("spaces", list2(space_decoder()), (spaces) => {
        return field("review_items", list2(review_item_decoder()), (review_items) => {
          return success(new BootPayload(cards, links, spaces, review_items));
        });
      });
    });
  });
}
function request_payload(method, path, body) {
  let _pipe = object2(toList([
    ["method", string3(method)],
    ["path", string3(path)],
    ["body", string3(body)]
  ]));
  return to_string2(_pipe);
}
function request2(method, path, body, on_success, on_error) {
  return from2((dispatch2) => {
    return request(request_payload(method, path, body), (payload) => {
      return dispatch2(on_success(payload));
    }, (message) => {
      return dispatch2(on_error(message));
    });
  });
}
function load_boot(on_success, on_error) {
  return request2("GET", "/api/v1/bootstrap", "", (payload) => {
    let $ = parse(payload, boot_payload_decoder());
    if ($ instanceof Ok) {
      let data2 = $[0];
      return on_success(data2);
    } else {
      return on_error("The Rails bootstrap payload could not be decoded.");
    }
  }, on_error);
}
function nested_user_decoder() {
  return field("email", string2, (email) => {
    return success(email);
  });
}
function user_email_decoder() {
  return field("user", nested_user_decoder(), (user) => {
    return success(user);
  });
}
function auth_payload(email, password) {
  let _pipe = object2(toList([
    ["email", string3(email)],
    ["password", string3(password)]
  ]));
  return to_string2(_pipe);
}
function login(email, password, on_success, on_error) {
  return request2("POST", "/api/v1/auth/login", auth_payload(email, password), (payload) => {
    let $ = parse(payload, user_email_decoder());
    if ($ instanceof Ok) {
      let user_email = $[0];
      return on_success(user_email);
    } else {
      return on_error("The Rails auth response could not be decoded.");
    }
  }, on_error);
}
function signup(email, password, on_success, on_error) {
  return request2("POST", "/api/v1/auth/signup", auth_payload(email, password), (payload) => {
    let $ = parse(payload, user_email_decoder());
    if ($ instanceof Ok) {
      let user_email = $[0];
      return on_success(user_email);
    } else {
      return on_error("The Rails auth response could not be decoded.");
    }
  }, on_error);
}
function card_status_name(status) {
  if (status instanceof Active) {
    return "active";
  } else if (status instanceof Archived) {
    return "archived";
  } else {
    return "trashed";
  }
}
function card_type_name2(card_type) {
  if (card_type instanceof Article) {
    return "article";
  } else if (card_type instanceof Image) {
    return "image";
  } else if (card_type instanceof Video) {
    return "video";
  } else if (card_type instanceof Note) {
    return "note";
  } else if (card_type instanceof Book) {
    return "book";
  } else if (card_type instanceof Social) {
    return "social";
  } else {
    return "product";
  }
}
function card_payload(card) {
  let _pipe = object2(toList([
    ["id", string3(card.id)],
    ["title", string3(card.title)],
    ["blurb", string3(card.blurb)],
    ["source", string3(card.source)],
    ["card_type", string3(card_type_name2(card.card_type))],
    ["status", string3(card_status_name(card.status))],
    ["tags", array2(card.tags, string3)],
    ["palette", string3(card.palette)],
    ["accent", string3(card.accent)],
    ["x", int3(card.x)],
    ["y", int3(card.y)]
  ]));
  return to_string2(_pipe);
}
function request_without_response(method, path, body, on_success, on_error) {
  return request2(method, path, body, (_) => {
    return on_success();
  }, on_error);
}
function create_card(card, on_success, on_error) {
  return request_without_response("POST", "/api/v1/cards", card_payload(card), on_success, on_error);
}
function update_card_status(id, status, on_success, on_error) {
  return request_without_response("PATCH", "/api/v1/cards/" + id, (() => {
    let _pipe = object2(toList([["status", string3(card_status_name(status))]]));
    return to_string2(_pipe);
  })(), on_success, on_error);
}
function review_item_payload(item) {
  let _pipe = object2(toList([
    ["proposed_value", string3(item.proposed_value)],
    ["confidence", int3(item.confidence)],
    ["critique", string3(item.critique)]
  ]));
  return to_string2(_pipe);
}
function apply_review(item, on_success, on_error) {
  return request_without_response("POST", "/api/v1/review_items/" + item.id + "/apply", review_item_payload(item), on_success, on_error);
}
function dismiss_review(id, on_success, on_error) {
  return request_without_response("POST", "/api/v1/review_items/" + id + "/dismiss", "", on_success, on_error);
}

// build/dev/javascript/byoa/byoa/auth.mjs
function authenticate(email, password, blank_error, password_error) {
  let clean_email = trim(email);
  let clean_password = trim(password);
  let $ = string_length(clean_email) === 0 || string_length(clean_password) === 0;
  if ($) {
    return new Error2(blank_error);
  } else {
    let $1 = string_length(clean_password) < 5;
    if ($1) {
      return new Error2(password_error);
    } else {
      return new Ok(clean_email);
    }
  }
}

// build/dev/javascript/byoa/byoa/browser_ffi.mjs
var listeners = new Set;
var attached = false;
function currentLogicalRoute() {
  const { pathname, search, hash } = window.location;
  const hasPathRoute = pathname !== "/" && pathname !== "/index.html";
  if (hasPathRoute) {
    return `${pathname}${search}`;
  }
  const route = hash.startsWith("#") ? hash.slice(1) : hash;
  return route === "" ? "/landing" : route;
}
function notify() {
  const route = currentLogicalRoute();
  listeners.forEach((listener) => listener(route));
}
function currentRoute() {
  return currentLogicalRoute();
}
function listen(listener) {
  listeners.add(listener);
  if (!attached) {
    attached = true;
    window.addEventListener("popstate", notify);
    window.addEventListener("hashchange", notify);
  }
}
function pushRoute(route) {
  const current = currentLogicalRoute();
  if (current === route) {
    return;
  }
  window.history.pushState({}, "", route);
}

// build/dev/javascript/byoa/byoa/browser.mjs
function current_route() {
  return currentRoute();
}
function listen2(to_message) {
  return from2((dispatch2) => {
    return listen((path) => {
      return dispatch2(to_message(path));
    });
  });
}
function sync(route) {
  return from2((_) => {
    return pushRoute(route);
  });
}

// build/dev/javascript/byoa/byoa/data.mjs
function cards() {
  return toList([
    new Card("c1", "Museum labels for the internet", "A research note on how references, thumbnails, and tags can feel curated instead of dumped.", "Are.na essay", new Article, new Active, toList(["design", "research", "systems"]), "linear-gradient(145deg, oklch(0.84 0.03 245), oklch(0.62 0.09 250))", "oklch(0.58 0.16 255)", 18, 24),
    new Card("c2", "Monochrome lobby, Tokyo", "Architectural photograph with graphite flooring and cold daylight spilling across concrete.", "Photo archive", new Image, new Active, toList(["design", "space", "architecture"]), "linear-gradient(150deg, oklch(0.76 0.02 250), oklch(0.49 0.03 248))", "oklch(0.54 0.08 255)", 30, 62),
    new Card("c3", "Motion without ornament", "Captured patterns for transitions that feel native, directional, and absent of chrome.", "Talk notes", new Note, new Active, toList(["motion", "systems", "design"]), "linear-gradient(140deg, oklch(0.82 0.04 225), oklch(0.58 0.1 220))", "oklch(0.62 0.14 225)", 52, 18),
    new Card("c4", "The room tilt interaction", "A prototype study of a graph that looks 2D until the user physically lifts it into space.", "Prototype capture", new Video, new Active, toList(["motion", "graph", "systems"]), "linear-gradient(145deg, oklch(0.72 0.06 275), oklch(0.43 0.12 270))", "oklch(0.64 0.18 280)", 74, 30),
    new Card("c5", "Soft grids and private archives", "A book excerpt on collecting, display, and how interfaces become furniture for memory.", "Reading list", new Book, new Archived, toList(["research", "archives", "design"]), "linear-gradient(145deg, oklch(0.84 0.04 80), oklch(0.63 0.09 65))", "oklch(0.66 0.16 80)", 20, 82),
    new Card("c6", "Local-first intelligence", "A long thread about keeping AI close to the archive instead of outsourcing context to a black box.", "Saved thread", new Social, new Active, toList(["systems", "research", "ai"]), "linear-gradient(150deg, oklch(0.76 0.03 190), oklch(0.55 0.08 190))", "oklch(0.6 0.14 190)", 62, 74),
    new Card("c7", "Industrial shelf study", "Reference object with exposed screws, fine texture, and the exact restraint the product UI needs.", "Object board", new Product, new Active, toList(["systems", "materials", "design"]), "linear-gradient(150deg, oklch(0.79 0.02 45), oklch(0.57 0.07 35))", "oklch(0.62 0.14 45)", 84, 56),
    new Card("c8", "Cinema as interface pacing", "Editing references used to tune reveal timing, negative space, and the cadence of dense screens.", "Film notebook", new Note, new Archived, toList(["cinema", "motion", "research"]), "linear-gradient(145deg, oklch(0.78 0.03 18), oklch(0.53 0.11 18))", "oklch(0.61 0.18 18)", 43, 48),
    new Card("c9", "Tactile capture checklist", "A note card listing the minimum metadata required before a saved reference can be trusted again later.", "Ops notebook", new Note, new Active, toList(["systems", "capture", "research"]), "linear-gradient(150deg, oklch(0.79 0.03 220), oklch(0.54 0.08 240))", "oklch(0.58 0.12 235)", 12, 52),
    new Card("c10", "Signal colors in print rooms", "Reference scan showing how a restrained blue can still hold urgency against quiet paper stock.", "Print archive", new Image, new Archived, toList(["design", "materials", "research"]), "linear-gradient(145deg, oklch(0.85 0.02 230), oklch(0.65 0.1 235))", "oklch(0.56 0.13 238)", 88, 16),
    new Card("c11", "Delete-me duplicate screenshot", "An intentionally bad duplicate kept around to exercise the trash surface in the local rewrite.", "Import backlog", new Image, new Trashed, toList(["cleanup", "space"]), "linear-gradient(145deg, oklch(0.72 0.01 250), oklch(0.46 0.03 250))", "oklch(0.5 0.06 250)", 36, 90),
    new Card("c12", "Broken thumbnail fallback test", "A card retained to validate empty-image copy, archive resilience, and recoverable mistakes.", "QA queue", new Product, new Trashed, toList(["cleanup", "systems"]), "linear-gradient(145deg, oklch(0.73 0.02 25), oklch(0.47 0.08 25))", "oklch(0.54 0.12 25)", 58, 10)
  ]);
}
function links() {
  return toList([
    new Link("c1", "c3", "design", "Museum labels <> Motion without ornament", 3),
    new Link("c1", "c5", "research", "Museum labels <> Soft grids and private archives", 2),
    new Link("c3", "c4", "motion", "Motion without ornament <> The room tilt interaction", 3),
    new Link("c3", "c7", "systems", "Motion without ornament <> Industrial shelf study", 2),
    new Link("c4", "c6", "systems", "The room tilt interaction <> Local-first intelligence", 2),
    new Link("c6", "c8", "research", "Local-first intelligence <> Cinema as interface pacing", 1),
    new Link("c5", "c8", "research", "Soft grids <> Cinema as interface pacing", 2),
    new Link("c2", "c7", "design", "Monochrome lobby <> Industrial shelf study", 3),
    new Link("c9", "c6", "systems", "Capture checklist <> Local-first intelligence", 2),
    new Link("c10", "c2", "design", "Signal colors <> Monochrome lobby", 1)
  ]);
}
function spaces() {
  return toList([
    new Space("native-research", "Native research", "References that make the product feel cut from one material instead of assembled from UI tricks.", "systems", "smart space"),
    new Space("editorial-motion", "Editorial motion", "Transitions, pacing studies, and composition notes for movement that stays quiet but exact.", "motion", "smart space"),
    new Space("archive-grammar", "Archive grammar", "Examples of tags, metadata, and collections behaving like a language rather than a filing cabinet.", "research", "smart space"),
    new Space("visual-restraint", "Visual restraint", "Architecture, objects, and interface fragments that feel precise, blue-tinted, and deliberately sparse.", "design", "manual space")
  ]);
}
function review_items() {
  return toList([
    new ReviewItem("r1", "c1", new Title, "Museum labels for the internet", "Museum labels for the visual internet", 92, "The proposed title sharpens the subject without changing the tone of the source."),
    new ReviewItem("r2", "c6", new Description, "A long thread about keeping AI close to the archive instead of outsourcing context to a black box.", "A saved thread arguing for local AI that stays attached to the archive it is meant to understand.", 88, "The rewrite removes black-box phrasing and makes the product implication easier to scan in dense lists."),
    new ReviewItem("r3", "c9", new Tags, "systems · capture · research", "systems, capture, metadata", 85, "The replacement tag set preserves meaning while making the card more discoverable from operational queries.")
  ]);
}
function fallback_card() {
  return new Card("fallback", "BYOA", "A visual archive baseline for the Gleam rewrite.", "Seed data", new Note, new Active, toList(["design"]), "linear-gradient(145deg, oklch(0.82 0.03 245), oklch(0.6 0.08 255))", "oklch(0.58 0.16 255)", 50, 50);
}
function card_type_label(card_type) {
  if (card_type instanceof Article) {
    return "Article";
  } else if (card_type instanceof Image) {
    return "Image";
  } else if (card_type instanceof Video) {
    return "Video";
  } else if (card_type instanceof Note) {
    return "Note";
  } else if (card_type instanceof Book) {
    return "Book";
  } else if (card_type instanceof Social) {
    return "Social";
  } else {
    return "Product";
  }
}
function card_status_label(status) {
  if (status instanceof Active) {
    return "Library";
  } else if (status instanceof Archived) {
    return "Archive";
  } else {
    return "Trash";
  }
}

// build/dev/javascript/byoa/byoa/search.mjs
function card_has_tag(card, tag) {
  return (() => {
    let _pipe = filter(card.tags, (current) => {
      return current === tag;
    });
    return length(_pipe);
  })() > 0;
}
function tag_string(tags) {
  return join(map2(tags, (tag) => {
    return "#" + tag;
  }), " · ");
}
function query_matches(card, query) {
  let $ = string_length(query) === 0;
  if ($) {
    return $;
  } else {
    let lowered = lowercase(query);
    let haystack = lowercase(card.title + " " + card.blurb + " " + card.source + " " + tag_string(card.tags));
    return contains_string(haystack, lowered);
  }
}
function visible_cards(cards2, query, focus_tag) {
  let trimmed = trim(query);
  let _pipe = cards2;
  let _pipe$1 = filter(_pipe, (card) => {
    return query_matches(card, trimmed);
  });
  return filter(_pipe$1, (card) => {
    if (focus_tag instanceof Some) {
      let tag = focus_tag[0];
      return card_has_tag(card, tag);
    } else {
      return true;
    }
  });
}
function link_matches_focus(link, focus_tag) {
  if (focus_tag instanceof Some) {
    let tag = focus_tag[0];
    return link.shared_tag === tag;
  } else {
    return true;
  }
}
function card_exists(cards2, id) {
  return (() => {
    let _pipe = filter(cards2, (card) => {
      return card.id === id;
    });
    return length(_pipe);
  })() > 0;
}
function visible_links(links2, cards2, min_weight, focus_tag) {
  return filter(links2, (link) => {
    return card_exists(cards2, link.source_id) && card_exists(cards2, link.target_id) && link.weight >= min_weight && link_matches_focus(link, focus_tag);
  });
}
function browseable_cards(cards2) {
  return filter(cards2, (card) => {
    return !(card.status instanceof Trashed);
  });
}
function status_cards(cards2, status) {
  return filter(cards2, (card) => {
    return isEqual(card.status, status);
  });
}
function workspace_cards_for_tag(cards2, tag) {
  let _pipe = cards2;
  let _pipe$1 = browseable_cards(_pipe);
  return filter(_pipe$1, (card) => {
    return card_has_tag(card, tag);
  });
}
function count_cards_for_tag(cards2, tag) {
  let _pipe = cards2;
  let _pipe$1 = filter(_pipe, (card) => {
    return card_has_tag(card, tag);
  });
  return length(_pipe$1);
}
function primary_tag(card) {
  let $ = first(card.tags);
  if ($ instanceof Ok) {
    let tag = $[0];
    return tag;
  } else {
    return "untagged";
  }
}
function card_by_id(cards2, id) {
  let $ = (() => {
    let _pipe = filter(cards2, (card) => {
      return card.id === id;
    });
    return first(_pipe);
  })();
  if ($ instanceof Ok) {
    let card = $[0];
    return card;
  } else {
    return fallback_card();
  }
}
function graph_connections(cards2, links2, selected_id, min_weight) {
  let _pipe = links2;
  let _pipe$1 = filter(_pipe, (link) => {
    return link.weight >= min_weight && (link.source_id === selected_id || link.target_id === selected_id);
  });
  return map2(_pipe$1, (link) => {
    let _block;
    let $ = link.source_id === selected_id;
    if ($) {
      _block = link.target_id;
    } else {
      _block = link.source_id;
    }
    let target_id = _block;
    return [link, card_by_id(cards2, target_id)];
  });
}

// build/dev/javascript/byoa/byoa/export.mjs
class JsonExport extends CustomType {
}
class MarkdownExport extends CustomType {
}
function status_name(status) {
  if (status instanceof Active) {
    return "active";
  } else if (status instanceof Archived) {
    return "archived";
  } else {
    return "trashed";
  }
}
function render_markdown(cards2, spaces2, review_items2) {
  let _block;
  let _pipe = cards2;
  let _pipe$1 = map2(_pipe, (card) => {
    return "- " + card.title + " [" + status_name(card.status) + "] " + tag_string(card.tags);
  });
  _block = join(_pipe$1, `
`);
  let card_lines = _block;
  let _block$1;
  let _pipe$2 = spaces2;
  let _pipe$3 = map2(_pipe$2, (space) => {
    return "- " + space.name + " -> #" + space.focus_tag;
  });
  _block$1 = join(_pipe$3, `
`);
  let space_lines = _block$1;
  return `# BYOA export

## Cards
` + card_lines + `

## Spaces
` + space_lines + `

Pending review items: ` + to_string(length(review_items2));
}
function escape2(value2) {
  let _pipe = value2;
  let _pipe$1 = replace(_pipe, "\\", "\\\\");
  return replace(_pipe$1, '"', "\\\"");
}
function tags_json(tags) {
  let _pipe = tags;
  let _pipe$1 = map2(_pipe, (tag) => {
    return '"' + escape2(tag) + '"';
  });
  return join(_pipe$1, ", ");
}
function render_json(cards2, spaces2, review_items2) {
  let _block;
  let _pipe = cards2;
  let _pipe$1 = map2(_pipe, (card) => {
    return '    {"id":"' + card.id + '","title":"' + escape2(card.title) + '","status":"' + status_name(card.status) + '","tags":[' + tags_json(card.tags) + "]}";
  });
  _block = join(_pipe$1, `,
`);
  let card_items = _block;
  let _block$1;
  let _pipe$2 = spaces2;
  let _pipe$3 = map2(_pipe$2, (space) => {
    return '    {"id":"' + space.id + '","name":"' + escape2(space.name) + '","focusTag":"' + space.focus_tag + '"}';
  });
  _block$1 = join(_pipe$3, `,
`);
  let space_items = _block$1;
  return `{
` + `  "cards": [
` + card_items + `
  ],
` + `  "spaces": [
` + space_items + `
  ],
` + '  "pendingReviewCount": ' + to_string(length(review_items2)) + `
}`;
}
function render(cards2, spaces2, review_items2, format) {
  if (format instanceof JsonExport) {
    return render_json(cards2, spaces2, review_items2);
  } else {
    return render_markdown(cards2, spaces2, review_items2);
  }
}

// build/dev/javascript/byoa/byoa/messages.mjs
class Messages extends CustomType {
  constructor(brand_mark, brand_name, brand_tagline, sidebar_body, sidebar_default_note, sidebar_focus_label, sidebar_promise_label, sidebar_promise_body, nav_aria, nav_home, nav_archive, nav_spaces, nav_graph, nav_serendipity, nav_review, nav_trash, nav_settings, nav_editor, nav_storybook, search_label, search_placeholder, no_focus_label, clear_focus_label, metric_cards_label, metric_cards_body, metric_links_label, metric_links_body, metric_spaces_label, metric_spaces_body, empty_feed_eyebrow, empty_feed_title, empty_feed_body, space_focus_label, space_count_suffix, space_open_library, space_open_graph, space_open_detail, graph_all_tags, graph_shared_via, serendipity_shuffle, serendipity_graph, settings_theme_label, settings_theme_title, settings_accent_label, settings_accent_title, settings_accent_body, settings_principles_label, settings_principles_title, settings_principle_one, settings_principle_two, settings_principle_three, settings_ai_label, settings_ai_title, settings_ai_body, settings_ai_enable, settings_ai_disable, settings_ai_disabled, settings_ai_ready, settings_ai_busy, settings_ai_error, theme_light, theme_dark, accent_cobalt, accent_orange, accent_green, accent_rose, card_graph_action, card_archive_action, card_restore_action, card_trash_action, card_recover_library_action, card_recover_archive_action, landing_primary_action, landing_secondary_action, auth_email_label, auth_password_label, auth_login_action, auth_signup_action, auth_switch_to_login, auth_switch_to_signup, auth_back_action, auth_error_blank, auth_error_password, demo_note, account_label, logout_action, review_apply_action, review_dismiss_action, review_empty_title, review_empty_body, review_confidence_label, review_ai_action, editor_density_label, editor_density_title, editor_preview_label, editor_preview_body, editor_ai_action, editor_ai_hint, ai_disabled_notice, ai_note_label, graph_renderer_label, graph_renderer_title, graph_renderer_empty, graph_weight_label, graph_weight_title, graph_detail_label, graph_detail_empty, review_edit_label, review_reset_action, capture_title_label, capture_source_label, capture_blurb_label, capture_tags_label, capture_type_label, capture_save_action, capture_help_body, capture_error_blank, export_label, export_title, export_body) {
    super();
    this.brand_mark = brand_mark;
    this.brand_name = brand_name;
    this.brand_tagline = brand_tagline;
    this.sidebar_body = sidebar_body;
    this.sidebar_default_note = sidebar_default_note;
    this.sidebar_focus_label = sidebar_focus_label;
    this.sidebar_promise_label = sidebar_promise_label;
    this.sidebar_promise_body = sidebar_promise_body;
    this.nav_aria = nav_aria;
    this.nav_home = nav_home;
    this.nav_archive = nav_archive;
    this.nav_spaces = nav_spaces;
    this.nav_graph = nav_graph;
    this.nav_serendipity = nav_serendipity;
    this.nav_review = nav_review;
    this.nav_trash = nav_trash;
    this.nav_settings = nav_settings;
    this.nav_editor = nav_editor;
    this.nav_storybook = nav_storybook;
    this.search_label = search_label;
    this.search_placeholder = search_placeholder;
    this.no_focus_label = no_focus_label;
    this.clear_focus_label = clear_focus_label;
    this.metric_cards_label = metric_cards_label;
    this.metric_cards_body = metric_cards_body;
    this.metric_links_label = metric_links_label;
    this.metric_links_body = metric_links_body;
    this.metric_spaces_label = metric_spaces_label;
    this.metric_spaces_body = metric_spaces_body;
    this.empty_feed_eyebrow = empty_feed_eyebrow;
    this.empty_feed_title = empty_feed_title;
    this.empty_feed_body = empty_feed_body;
    this.space_focus_label = space_focus_label;
    this.space_count_suffix = space_count_suffix;
    this.space_open_library = space_open_library;
    this.space_open_graph = space_open_graph;
    this.space_open_detail = space_open_detail;
    this.graph_all_tags = graph_all_tags;
    this.graph_shared_via = graph_shared_via;
    this.serendipity_shuffle = serendipity_shuffle;
    this.serendipity_graph = serendipity_graph;
    this.settings_theme_label = settings_theme_label;
    this.settings_theme_title = settings_theme_title;
    this.settings_accent_label = settings_accent_label;
    this.settings_accent_title = settings_accent_title;
    this.settings_accent_body = settings_accent_body;
    this.settings_principles_label = settings_principles_label;
    this.settings_principles_title = settings_principles_title;
    this.settings_principle_one = settings_principle_one;
    this.settings_principle_two = settings_principle_two;
    this.settings_principle_three = settings_principle_three;
    this.settings_ai_label = settings_ai_label;
    this.settings_ai_title = settings_ai_title;
    this.settings_ai_body = settings_ai_body;
    this.settings_ai_enable = settings_ai_enable;
    this.settings_ai_disable = settings_ai_disable;
    this.settings_ai_disabled = settings_ai_disabled;
    this.settings_ai_ready = settings_ai_ready;
    this.settings_ai_busy = settings_ai_busy;
    this.settings_ai_error = settings_ai_error;
    this.theme_light = theme_light;
    this.theme_dark = theme_dark;
    this.accent_cobalt = accent_cobalt;
    this.accent_orange = accent_orange;
    this.accent_green = accent_green;
    this.accent_rose = accent_rose;
    this.card_graph_action = card_graph_action;
    this.card_archive_action = card_archive_action;
    this.card_restore_action = card_restore_action;
    this.card_trash_action = card_trash_action;
    this.card_recover_library_action = card_recover_library_action;
    this.card_recover_archive_action = card_recover_archive_action;
    this.landing_primary_action = landing_primary_action;
    this.landing_secondary_action = landing_secondary_action;
    this.auth_email_label = auth_email_label;
    this.auth_password_label = auth_password_label;
    this.auth_login_action = auth_login_action;
    this.auth_signup_action = auth_signup_action;
    this.auth_switch_to_login = auth_switch_to_login;
    this.auth_switch_to_signup = auth_switch_to_signup;
    this.auth_back_action = auth_back_action;
    this.auth_error_blank = auth_error_blank;
    this.auth_error_password = auth_error_password;
    this.demo_note = demo_note;
    this.account_label = account_label;
    this.logout_action = logout_action;
    this.review_apply_action = review_apply_action;
    this.review_dismiss_action = review_dismiss_action;
    this.review_empty_title = review_empty_title;
    this.review_empty_body = review_empty_body;
    this.review_confidence_label = review_confidence_label;
    this.review_ai_action = review_ai_action;
    this.editor_density_label = editor_density_label;
    this.editor_density_title = editor_density_title;
    this.editor_preview_label = editor_preview_label;
    this.editor_preview_body = editor_preview_body;
    this.editor_ai_action = editor_ai_action;
    this.editor_ai_hint = editor_ai_hint;
    this.ai_disabled_notice = ai_disabled_notice;
    this.ai_note_label = ai_note_label;
    this.graph_renderer_label = graph_renderer_label;
    this.graph_renderer_title = graph_renderer_title;
    this.graph_renderer_empty = graph_renderer_empty;
    this.graph_weight_label = graph_weight_label;
    this.graph_weight_title = graph_weight_title;
    this.graph_detail_label = graph_detail_label;
    this.graph_detail_empty = graph_detail_empty;
    this.review_edit_label = review_edit_label;
    this.review_reset_action = review_reset_action;
    this.capture_title_label = capture_title_label;
    this.capture_source_label = capture_source_label;
    this.capture_blurb_label = capture_blurb_label;
    this.capture_tags_label = capture_tags_label;
    this.capture_type_label = capture_type_label;
    this.capture_save_action = capture_save_action;
    this.capture_help_body = capture_help_body;
    this.capture_error_blank = capture_error_blank;
    this.export_label = export_label;
    this.export_title = export_title;
    this.export_body = export_body;
  }
}
class SectionCopy extends CustomType {
  constructor(label2, title2, body) {
    super();
    this.label = label2;
    this.title = title2;
    this.body = body;
  }
}
function english() {
  return new Messages("BYOA", "Build Your Own Algorithm", "A crystalline visual archive for ideas that need to connect later.", "A typed Gleam/Lustre frontend over a small Rails API so the archive stays teachable while the data stops being pretend.", "No graph tag pinned.", "Focus", "Operating rule", "Asset-first, mobile-aware, and quiet enough that the content remains the object.", "Primary sections", "Library", "Archive", "Spaces", "Graph", "Shuffle", "Review", "Trash", "Settings", "Editor", "Storybook", "Search", "Search title, source, or tag", "All tags", "clear", "Cards", "Saved fragments visible inside the active lens.", "Links", "Shared-tag relationships carried into the graph stage.", "Spaces", "Reusable curation presets for narrowing the archive.", "No hits", "The current lens is too tight.", "Widen the search or clear the focused tag to bring the archive back into view.", "Focus", "cards", "Open in library", "Open in graph", "Open space", "All tags", "Shared via", "Shuffle again", "Open in graph", "Appearance", "Theme", "Signal color", "Accent", "These accent presets drive borders, chips, and graph emphasis through CSS variables.", "Port stance", "What this rewrite keeps", "Typed local state rather than implicit UI mutation.", "A dark graph stage even when the rest of the shell stays light.", "Tag-led navigation, so connections explain themselves before anything looks fancy.", "Local AI", "Metadata assistant", "Still runs inside this browser on purpose. The archive is Rails-backed now, but metadata suggestions remain a local seam until server-side AI exists.", "Enable", "Disable", "Disabled", "Ready", "Thinking", "Error", "Light", "Dark", "Cobalt", "Ember", "Moss", "Rose", "Peek in graph", "Archive", "Restore", "Move to trash", "Recover to library", "Recover to archive", "Create account", "Sign in", "Email", "Password", "Sign in", "Create account", "Already have an account?", "Need an account?", "Back to landing", "Email and password are required.", "Use at least five characters.", "Run bun run dev:full for the full Rails-backed archive. The landing preview can still render from the seeded frontend snapshot while the API is booting.", "Account", "Sign out", "Apply suggestion", "Dismiss", "The review queue is clear.", "All proposed title, description, and tag changes have been resolved in the current archive snapshot.", "Confidence", "Rewrite with AI", "Density", "Card rhythm", "Preview", "Use the editor to study how density and color choices affect the archive before they become defaults.", "Analyze draft", "Use local AI to fill missing title, tags, and type from the current source and note.", "Enable local AI in settings before requesting draft or review suggestions.", "Assistant note", "Renderer", "Stage controls", "Select a node to inspect its neighbors and keep the tag explanation in view.", "Signal floor", "Minimum shared strength", "Selected card", "No card selected.", "Editable proposal", "Use current value", "Title", "Source", "Description", "Tags", "Type", "Save to library", "Capture stays reducer-driven in Gleam, but the saved card now writes through the Rails API instead of a local repository.", "Every capture needs a title, source, note, and at least one tag.", "Export", "Portable snapshot", "Export preview is rendered from the current Rails-backed archive snapshot so the frontend stays inspectable while the backend owns persistence.");
}
function section2(screen) {
  if (screen instanceof Landing) {
    return new SectionCopy("Visual knowledge", "Build Your Own Algorithm", "A private, visual research archive where tags become edges and rediscovery feels native instead of algorithmic.");
  } else if (screen instanceof Login) {
    return new SectionCopy("Authentication", "Welcome back", "Sign in against the Rails API to open the full archive shell with persisted cards, spaces, links, and review state.");
  } else if (screen instanceof Signup) {
    return new SectionCopy("Authentication", "Start your archive", "Create a lightweight Rails-backed account for the seeded BYOA archive and continue into the same typed Lustre shell.");
  } else if (screen instanceof Home) {
    return new SectionCopy("Surface", "Library", "Dense cards with visual weight first, metadata second, and tag-led jumps into the graph.");
  } else if (screen instanceof Archive) {
    return new SectionCopy("Recovery", "Archive", "Saved work that left the main feed without leaving the system. Nothing important disappears too early.");
  } else if (screen instanceof Spaces) {
    return new SectionCopy("Collections", "Spaces", "Smart collections that compress the archive into reusable lenses instead of folders.");
  } else if (screen instanceof SpaceDetail) {
    return new SectionCopy("Collection", "Space", "A focused slice of the archive built from a shared tag and enough surrounding context to be reusable.");
  } else if (screen instanceof Graph) {
    return new SectionCopy("Connections", "Knowledge graph", "A dark canvas that keeps the graph as the signature surface while the app chrome stays restrained.");
  } else if (screen instanceof Serendipity) {
    return new SectionCopy("Rediscovery", "Serendipity", "A deterministic shuffle through saved work, tuned to feel like rediscovery rather than roulette.");
  } else if (screen instanceof Review) {
    return new SectionCopy("Editorial loop", "Review queue", "Human-in-the-loop corrections for titles, descriptions, and tags before they harden into archive metadata.");
  } else if (screen instanceof Settings) {
    return new SectionCopy("System", "Settings", "Theme and accent controls for the Gleam rewrite, with archive data now hydrated from the Rails API.");
  } else if (screen instanceof Trash) {
    return new SectionCopy("Recovery", "Trash", "Mistakes remain recoverable. Deletion is a visible state, not a hidden cliff edge.");
  } else if (screen instanceof Editor) {
    return new SectionCopy("Craft", "Theme editor", "A small teaching surface for inspecting the visual system inside the same typed state model as the rest of the app.");
  } else if (screen instanceof Storybook) {
    return new SectionCopy("System", "Design storybook", "A live token and component lab wired to the same immutable state model as the production surfaces.");
  } else {
    return new SectionCopy("Routing", "Surface missing", "The requested route does not exist in this BYOA slice.");
  }
}
function landing_features() {
  return toList([
    [
      "Save anything",
      "Links, notes, images, and objects stay visual instead of collapsing into raw URLs."
    ],
    [
      "See the graph",
      "Shared tags become explicit edges so the archive can explain its own shape."
    ],
    [
      "Recover mistakes",
      "Archive and trash are first-class surfaces, not irreversible hidden actions."
    ]
  ]);
}
function review_kind_label(kind) {
  if (kind instanceof Title) {
    return "Title rewrite";
  } else if (kind instanceof Description) {
    return "Description rewrite";
  } else {
    return "Tag normalization";
  }
}
function graph_renderer_label(renderer) {
  if (renderer instanceof Constellation) {
    return "Constellation";
  } else {
    return "Outline";
  }
}
function export_format_label(format) {
  if (format instanceof JsonExport) {
    return "JSON";
  } else {
    return "Markdown";
  }
}

// build/dev/javascript/byoa/byoa/review_queue.mjs
function current(items) {
  let $ = first(items);
  if ($ instanceof Ok) {
    let item = $[0];
    return new Some(item);
  } else {
    return new None;
  }
}
function update_proposed_value(items, id, value2) {
  return map2(items, (item) => {
    let $ = item.id === id;
    if ($) {
      return new ReviewItem(item.id, item.card_id, item.kind, item.current_value, value2, item.confidence, item.critique);
    } else {
      return item;
    }
  });
}
function dismiss(items, id) {
  return filter(items, (item) => {
    return item.id !== id;
  });
}
function replace_suggestion(items, id, proposed_value, confidence, critique) {
  return map2(items, (item) => {
    let $ = item.id === id;
    if ($) {
      return new ReviewItem(item.id, item.card_id, item.kind, item.current_value, proposed_value, confidence, critique);
    } else {
      return item;
    }
  });
}
function apply_to_card(card, item) {
  let $ = item.kind;
  if ($ instanceof Title) {
    return new Card(card.id, trim(item.proposed_value), card.blurb, card.source, card.card_type, card.status, card.tags, card.palette, card.accent, card.x, card.y);
  } else if ($ instanceof Description) {
    return new Card(card.id, card.title, trim(item.proposed_value), card.source, card.card_type, card.status, card.tags, card.palette, card.accent, card.x, card.y);
  } else {
    let _block;
    let _pipe = item.proposed_value;
    let _pipe$1 = replace(_pipe, "·", ",");
    let _pipe$2 = split2(_pipe$1, ",");
    let _pipe$3 = map2(_pipe$2, trim);
    _block = filter(_pipe$3, (tag) => {
      return tag !== "";
    });
    let tags = _block;
    if (tags instanceof Empty) {
      return card;
    } else {
      return new Card(card.id, card.title, card.blurb, card.source, card.card_type, card.status, tags, card.palette, card.accent, card.x, card.y);
    }
  }
}
function apply_item(cards2, item) {
  return map2(cards2, (card) => {
    let $ = card.id === item.card_id;
    if ($) {
      return apply_to_card(card, item);
    } else {
      return card;
    }
  });
}
function find_item(items, id) {
  let $ = (() => {
    let _pipe = filter(items, (item) => {
      return item.id === id;
    });
    return first(_pipe);
  })();
  if ($ instanceof Ok) {
    let item = $[0];
    return new Some(item);
  } else {
    return new None;
  }
}
function apply(cards2, items, id) {
  let $ = find_item(items, id);
  if ($ instanceof Some) {
    let item = $[0];
    return [apply_item(cards2, item), dismiss(items, id)];
  } else {
    return [cards2, items];
  }
}

// build/dev/javascript/byoa/byoa/routes.mjs
class ParsedRoute extends CustomType {
  constructor(screen, redirect_to) {
    super();
    this.screen = screen;
    this.redirect_to = redirect_to;
  }
}
function normalize(input2) {
  let _block;
  let $ = starts_with(input2, "#");
  if ($) {
    _block = drop_start(input2, 1);
  } else {
    _block = input2;
  }
  let without_hash = _block;
  let _block$1;
  let $1 = trim(without_hash);
  if ($1 === "") {
    _block$1 = "/landing";
  } else {
    _block$1 = $1;
  }
  let base = _block$1;
  let _block$2;
  let $2 = starts_with(base, "/");
  if ($2) {
    _block$2 = base;
  } else {
    _block$2 = "/" + base;
  }
  let with_slash = _block$2;
  if (with_slash === "/index.html") {
    return "/landing";
  } else {
    let $3 = ends_with(with_slash, "/") && with_slash !== "/";
    if ($3) {
      return drop_end(with_slash, 1);
    } else {
      return with_slash;
    }
  }
}
function screen_from_path(pathname) {
  if (pathname === "/landing") {
    return new Landing;
  } else if (pathname === "/login") {
    return new Login;
  } else if (pathname === "/signup") {
    return new Signup;
  } else if (pathname === "/") {
    return new Home;
  } else if (pathname === "/archive") {
    return new Archive;
  } else if (pathname === "/spaces") {
    return new Spaces;
  } else if (pathname === "/graph") {
    return new Graph;
  } else if (pathname === "/serendipity") {
    return new Serendipity;
  } else if (pathname === "/review") {
    return new Review;
  } else if (pathname === "/settings") {
    return new Settings;
  } else if (pathname === "/trash") {
    return new Trash;
  } else if (pathname === "/editor") {
    return new Editor;
  } else if (pathname === "/storybook") {
    return new Storybook;
  } else if (pathname === "/not-found") {
    return new NotFound;
  } else {
    let $ = starts_with(pathname, "/spaces/");
    if ($) {
      return new SpaceDetail(drop_start(pathname, 8));
    } else {
      return new NotFound;
    }
  }
}
function first_match(loop$items, loop$predicate) {
  while (true) {
    let items = loop$items;
    let predicate = loop$predicate;
    if (items instanceof Empty) {
      return new None;
    } else {
      let first2 = items.head;
      let rest = items.tail;
      let $ = predicate(first2);
      if ($ instanceof Some) {
        return $;
      } else {
        loop$items = rest;
        loop$predicate = predicate;
      }
    }
  }
}
function query_value(query, key) {
  let _pipe = query;
  let _pipe$1 = split2(_pipe, "&");
  return first_match(_pipe$1, (part) => {
    let $ = split_once(part, "=");
    if ($ instanceof Ok) {
      let current_key = $[0][0];
      if (current_key === key) {
        let value2 = $[0][1];
        return new Some(value2);
      } else {
        return new None;
      }
    } else {
      return new None;
    }
  });
}
function redirect_target(pathname, query) {
  let $ = pathname === "/login";
  if ($) {
    let $1 = query_value(query, "redirectTo");
    if ($1 instanceof Some) {
      let target = $1[0];
      let $2 = screen_from_path(normalize(target));
      if ($2 instanceof Home) {
        return new Some(new Home);
      } else if ($2 instanceof Archive) {
        return new Some(new Archive);
      } else if ($2 instanceof Spaces) {
        return new Some(new Spaces);
      } else if ($2 instanceof SpaceDetail) {
        let id = $2[0];
        return new Some(new SpaceDetail(id));
      } else if ($2 instanceof Graph) {
        return new Some(new Graph);
      } else if ($2 instanceof Serendipity) {
        return new Some(new Serendipity);
      } else if ($2 instanceof Review) {
        return new Some(new Review);
      } else if ($2 instanceof Settings) {
        return new Some(new Settings);
      } else if ($2 instanceof Trash) {
        return new Some(new Trash);
      } else if ($2 instanceof Editor) {
        return new Some(new Editor);
      } else if ($2 instanceof Storybook) {
        return new Some(new Storybook);
      } else {
        return new None;
      }
    } else {
      return $1;
    }
  } else {
    return new None;
  }
}
function split_query(path) {
  let $ = split_once(path, "?");
  if ($ instanceof Ok) {
    let parts = $[0];
    return parts;
  } else {
    return [path, ""];
  }
}
function parse2(input2) {
  let path = normalize(input2);
  let $ = split_query(path);
  let pathname;
  let query;
  pathname = $[0];
  query = $[1];
  let screen = screen_from_path(pathname);
  let redirect_to = redirect_target(pathname, query);
  return new ParsedRoute(screen, redirect_to);
}
function format(screen) {
  if (screen instanceof Landing) {
    return "/landing";
  } else if (screen instanceof Login) {
    return "/login";
  } else if (screen instanceof Signup) {
    return "/signup";
  } else if (screen instanceof Home) {
    return "/";
  } else if (screen instanceof Archive) {
    return "/archive";
  } else if (screen instanceof Spaces) {
    return "/spaces";
  } else if (screen instanceof SpaceDetail) {
    let id = screen[0];
    return "/spaces/" + id;
  } else if (screen instanceof Graph) {
    return "/graph";
  } else if (screen instanceof Serendipity) {
    return "/serendipity";
  } else if (screen instanceof Review) {
    return "/review";
  } else if (screen instanceof Settings) {
    return "/settings";
  } else if (screen instanceof Trash) {
    return "/trash";
  } else if (screen instanceof Editor) {
    return "/editor";
  } else if (screen instanceof Storybook) {
    return "/storybook";
  } else {
    return "/not-found";
  }
}
function login_redirect_path(screen) {
  return "/login?redirectTo=" + format(screen);
}
function canonical(input2) {
  let parsed = parse2(input2);
  let $ = parsed.screen;
  if ($ instanceof Login) {
    let $1 = parsed.redirect_to;
    if ($1 instanceof Some) {
      let screen = $1[0];
      return login_redirect_path(screen);
    } else {
      return "/login";
    }
  } else {
    return format(parsed.screen);
  }
}

// build/dev/javascript/byoa/byoa/ui.mjs
function metric_card(label2, value2, body) {
  return article(toList([class$("metric-card")]), toList([
    p(toList([class$("eyebrow")]), toList([text3(label2)])),
    p(toList([class$("metric-value")]), toList([text3(value2)])),
    p(toList([class$("page-body compact")]), toList([text3(body)]))
  ]));
}
function mini_stat(label2, value2) {
  return div(toList([class$("mini-stat")]), toList([
    span(toList([class$("eyebrow")]), toList([text3(label2)])),
    span(toList([class$("mini-stat-value")]), toList([text3(value2)]))
  ]));
}
function stat_row(label2, value2) {
  return div(toList([class$("stat-row")]), toList([
    dt(toList([]), toList([text3(label2)])),
    dd(toList([]), toList([text3(value2)]))
  ]));
}
function class_when(condition, when_true, when_false) {
  if (condition) {
    return when_true;
  } else {
    return when_false;
  }
}
function toggle_button(label2, active, on_click2) {
  return button(toList([
    class$(class_when(active, "toggle-button active", "toggle-button")),
    type_("button"),
    aria_pressed(class_when(active, "true", "false")),
    on_click(on_click2)
  ]), toList([text3(label2)]));
}
function status_badge(label2, tone_class) {
  return span(toList([class$("status-badge " + tone_class)]), toList([text3(label2)]));
}
function accent_name(accent) {
  if (accent instanceof Cobalt) {
    return "cobalt";
  } else if (accent instanceof Ember) {
    return "ember";
  } else if (accent instanceof Moss) {
    return "moss";
  } else {
    return "rose";
  }
}
function swatch(label2, accent, current2, on_click2) {
  return button(toList([
    class$(class_when(isEqual(accent, current2), "swatch active", "swatch")),
    type_("button"),
    attribute2("data-swatch", accent_name(accent)),
    on_click(on_click2),
    aria_label(label2),
    title(label2)
  ]), toList([text3(label2)]));
}
function form_field(label2, value2, on_input2) {
  return label(toList([class$("search-wrap")]), toList([
    span(toList([class$("search-label")]), toList([text3(label2)])),
    input(toList([
      class$("search-input"),
      type_("text"),
      value(value2),
      aria_label(label2),
      on_input(on_input2)
    ]))
  ]));
}
function text_area_field(label2, value2, on_input2) {
  return label(toList([class$("search-wrap wide-field")]), toList([
    span(toList([class$("search-label")]), toList([text3(label2)])),
    textarea(toList([
      class$("search-input review-input"),
      value(value2),
      attribute2("rows", "5"),
      aria_label(label2),
      on_input(on_input2)
    ]), value2)
  ]));
}

// build/dev/javascript/byoa/byoa/storybook.mjs
class Controls extends CustomType {
  constructor(theme, accent, density, ai_enabled, ai_status_label, ai_status_class, title2, source, blurb, tags, preview_cards, on_theme, on_accent, on_density, on_toggle_ai, on_title, on_source, on_blurb, on_tags) {
    super();
    this.theme = theme;
    this.accent = accent;
    this.density = density;
    this.ai_enabled = ai_enabled;
    this.ai_status_label = ai_status_label;
    this.ai_status_class = ai_status_class;
    this.title = title2;
    this.source = source;
    this.blurb = blurb;
    this.tags = tags;
    this.preview_cards = preview_cards;
    this.on_theme = on_theme;
    this.on_accent = on_accent;
    this.on_density = on_density;
    this.on_toggle_ai = on_toggle_ai;
    this.on_title = on_title;
    this.on_source = on_source;
    this.on_blurb = on_blurb;
    this.on_tags = on_tags;
  }
}
class TokenSample extends CustomType {
  constructor(label2, css_name, figma_name, sample_value, preview_style, note) {
    super();
    this.label = label2;
    this.css_name = css_name;
    this.figma_name = figma_name;
    this.sample_value = sample_value;
    this.preview_style = preview_style;
    this.note = note;
  }
}
function sample_value(sample) {
  let sample_value$1;
  sample_value$1 = sample.sample_value;
  return sample_value$1;
}
function figma_name(sample) {
  let figma_name$1;
  figma_name$1 = sample.figma_name;
  return figma_name$1;
}
function note(sample) {
  let note$1;
  note$1 = sample.note;
  return note$1;
}
function css_name(sample) {
  let css_name$1;
  css_name$1 = sample.css_name;
  return css_name$1;
}
function label2(sample) {
  let label$1;
  label$1 = sample.label;
  return label$1;
}
function preview_style(sample) {
  let preview_style$1;
  preview_style$1 = sample.preview_style;
  return preview_style$1;
}
function token_card(sample) {
  return article(toList([class$("token-card")]), toList([
    div(toList([
      class$("token-swatch"),
      attribute2("style", preview_style(sample))
    ]), toList([])),
    div(toList([class$("token-meta")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(label2(sample))])),
      p(toList([class$("token-code")]), toList([text3(css_name(sample))])),
      p(toList([class$("page-body compact")]), toList([text3(note(sample))])),
      p(toList([class$("token-subtle")]), toList([
        text3(figma_name(sample) + " -> " + sample_value(sample))
      ]))
    ]))
  ]));
}
function token_samples() {
  return toList([
    new TokenSample("Canvas", "--color-bg-canvas", "color/bg/canvas", "oklch(0.97 0.01 248)", "background: oklch(0.97 0.01 248);", "Primary app canvas for light mode."),
    new TokenSample("Surface", "--color-surface-1", "color/surface/1", "oklch(0.94 0.01 248)", "background: oklch(0.94 0.01 248);", "Default cards, panels, and inspection surfaces."),
    new TokenSample("Text", "--color-text-strong", "color/text/strong", "oklch(0.24 0.03 252)", "background: oklch(0.24 0.03 252);", "High-emphasis product copy."),
    new TokenSample("Accent", "--color-accent", "color/accent/current", "oklch(0.58 0.16 255)", "background: oklch(0.58 0.16 255);", "Mutable signal color chosen in settings."),
    new TokenSample("Line", "--color-line-soft", "color/line/soft", "oklch(0.84 0.018 248)", "background: oklch(0.84 0.018 248);", "Low-contrast borders that keep the shell quiet."),
    new TokenSample("Space", "--space-5", "space/5", "24px", "background: linear-gradient(90deg, oklch(0.92 0.03 252), oklch(0.92 0.03 252)) no-repeat center / 24px 100%;", "Primary comfortable gap used in layouts and panels.")
  ]);
}
function view(copy, controls) {
  let theme;
  let accent;
  let density;
  let ai_enabled;
  let ai_status_label;
  let ai_status_class;
  let title2;
  let source;
  let blurb;
  let tags;
  let preview_cards;
  let on_theme;
  let on_accent;
  let on_density;
  let on_toggle_ai;
  let on_title;
  let on_source;
  let on_blurb;
  let on_tags;
  theme = controls.theme;
  accent = controls.accent;
  density = controls.density;
  ai_enabled = controls.ai_enabled;
  ai_status_label = controls.ai_status_label;
  ai_status_class = controls.ai_status_class;
  title2 = controls.title;
  source = controls.source;
  blurb = controls.blurb;
  tags = controls.tags;
  preview_cards = controls.preview_cards;
  on_theme = controls.on_theme;
  on_accent = controls.on_accent;
  on_density = controls.on_density;
  on_toggle_ai = controls.on_toggle_ai;
  on_title = controls.on_title;
  on_source = controls.on_source;
  on_blurb = controls.on_blurb;
  on_tags = controls.on_tags;
  let section3 = section2(new Storybook);
  return section(toList([class$("storybook-shell")]), toList([
    article(toList([class$("storybook-surface storybook-hero")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(section3.label)])),
      h3(toList([class$("page-title storybook-title")]), toList([text3(section3.title)])),
      p(toList([class$("page-body")]), toList([text3(section3.body)])),
      ul(toList([class$("storybook-foundation-list")]), toList([
        li(toList([]), toList([
          text3("FRP: every preview here is a pure projection of the shared Lustre model.")
        ])),
        li(toList([]), toList([
          text3("SRP: small primitives live in byoa/ui.gleam, while this surface only composes and explains them.")
        ])),
        li(toList([]), toList([
          text3("Token Studio and Figma variables map directly to CSS custom properties under src/theme/tokens.json.")
        ]))
      ]))
    ])),
    div(toList([class$("storybook-grid")]), toList([
      article(toList([class$("storybook-surface")]), toList([
        p(toList([class$("eyebrow")]), toList([text3("Live controls")])),
        h3(toList([class$("space-title")]), toList([text3("System state")])),
        div(toList([class$("storybook-control-stack")]), toList([
          div(toList([class$("toggle-row")]), toList([
            toggle_button("Default", theme instanceof Default, on_theme(new Default)),
            toggle_button("Dark", theme instanceof Dark, on_theme(new Dark))
          ])),
          div(toList([class$("swatch-row")]), toList([
            swatch(copy.accent_cobalt, new Cobalt, accent, on_accent(new Cobalt)),
            swatch(copy.accent_orange, new Ember, accent, on_accent(new Ember)),
            swatch(copy.accent_green, new Moss, accent, on_accent(new Moss)),
            swatch(copy.accent_rose, new Rose, accent, on_accent(new Rose))
          ])),
          div(toList([class$("toggle-row")]), toList([
            toggle_button("Compact", density instanceof Compact, on_density(new Compact)),
            toggle_button("Cozy", density instanceof Cozy, on_density(new Cozy))
          ])),
          div(toList([class$("storybook-inline")]), toList([
            status_badge(ai_status_label, ai_status_class),
            toggle_button((() => {
              if (ai_enabled) {
                return copy.settings_ai_disable;
              } else {
                return copy.settings_ai_enable;
              }
            })(), ai_enabled, on_toggle_ai)
          ]))
        ]))
      ])),
      article(toList([class$("storybook-surface")]), toList([
        p(toList([class$("eyebrow")]), toList([text3("Atoms")])),
        h3(toList([class$("space-title")]), toList([text3("Buttons, badges, and inputs")])),
        div(toList([class$("storybook-control-stack")]), toList([
          div(toList([class$("space-actions")]), toList([
            button(toList([
              class$("primary-action"),
              type_("button")
            ]), toList([text3("Primary action")])),
            button(toList([
              class$("ghost-action"),
              type_("button")
            ]), toList([text3("Ghost action")])),
            button(toList([
              class$("focus-chip active"),
              type_("button")
            ]), toList([text3("#focused")]))
          ])),
          div(toList([class$("storybook-inline")]), toList([
            status_badge("Ready", "is-ready"),
            status_badge("Thinking", "is-busy"),
            status_badge("Disabled", "is-disabled")
          ])),
          form_field("Title", title2, on_title),
          form_field("Source", source, on_source),
          text_area_field("Description", blurb, on_blurb),
          form_field("Tags", tags, on_tags)
        ]))
      ])),
      article(toList([class$("storybook-surface storybook-wide")]), toList([
        p(toList([class$("eyebrow")]), toList([text3("Tokens")])),
        h3(toList([class$("space-title")]), toList([text3("CSS variables mapped to Figma")])),
        div(toList([class$("token-grid")]), map2(token_samples(), (sample) => {
          return token_card(sample);
        }))
      ])),
      article(toList([class$("storybook-surface")]), toList([
        p(toList([class$("eyebrow")]), toList([text3("Compositions")])),
        h3(toList([class$("space-title")]), toList([text3("Small surfaces built from the same atoms")])),
        div(toList([class$("metric-strip")]), toList([
          metric_card("Cards", "128", "Count keeps the live shell legible."),
          metric_card("Spaces", "12", "Collections stay reusable and explicit."),
          metric_card("Edges", "486", "Graph links inherit shared token styling.")
        ]))
      ])),
      article(toList([class$("storybook-surface storybook-wide")]), toList([
        p(toList([class$("eyebrow")]), toList([text3("Preview")])),
        h3(toList([class$("space-title")]), toList([text3("Production cards inside the system lab")])),
        div(toList([class$("feed-grid preview-only")]), preview_cards)
      ]))
    ]))
  ]));
}

// build/dev/javascript/byoa/byoa.mjs
var FILEPATH2 = "src/byoa.gleam";

class Model extends CustomType {
  constructor(screen, pending_screen, query, theme, skin, typography, accent, density, serendipity_index, focus_tag, signed_in, user_email, auth_email, auth_password, auth_error, api_loading, api_error, cards2, links2, spaces2, review_items2, graph_min_weight, graph_renderer, selected_graph_card_id, capture_draft, capture_error, export_format, ai_enabled, ai_status, ai_note) {
    super();
    this.screen = screen;
    this.pending_screen = pending_screen;
    this.query = query;
    this.theme = theme;
    this.skin = skin;
    this.typography = typography;
    this.accent = accent;
    this.density = density;
    this.serendipity_index = serendipity_index;
    this.focus_tag = focus_tag;
    this.signed_in = signed_in;
    this.user_email = user_email;
    this.auth_email = auth_email;
    this.auth_password = auth_password;
    this.auth_error = auth_error;
    this.api_loading = api_loading;
    this.api_error = api_error;
    this.cards = cards2;
    this.links = links2;
    this.spaces = spaces2;
    this.review_items = review_items2;
    this.graph_min_weight = graph_min_weight;
    this.graph_renderer = graph_renderer;
    this.selected_graph_card_id = selected_graph_card_id;
    this.capture_draft = capture_draft;
    this.capture_error = capture_error;
    this.export_format = export_format;
    this.ai_enabled = ai_enabled;
    this.ai_status = ai_status;
    this.ai_note = ai_note;
  }
}
class RouteChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class Navigate extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class SearchChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class ThemeChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class SkinChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class TypographyChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class AccentChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class DensityChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class CycleSerendipity extends CustomType {
}
class FocusTag extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class ClearFocus extends CustomType {
}
class OpenSpaceLibrary extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class OpenSpaceGraph extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class OpenSpaceDetail extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class JumpToGraph extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class AuthEmailChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class AuthPasswordChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class SubmitLogin extends CustomType {
}
class SubmitSignup extends CustomType {
}
class Logout extends CustomType {
}
class RunCardAction extends CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
class ReviewApply extends CustomType {
}
class ReviewDismiss extends CustomType {
}
class ReviewProposedChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class ReviewReset extends CustomType {
}
class GraphMinWeightChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class GraphRendererChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class SelectGraphCard extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class CaptureTitleChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class CaptureSourceChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class CaptureBlurbChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class CaptureTagsChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class CaptureTypeChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class SaveCapture extends CustomType {
}
class ExportFormatChanged extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class AiPreferenceLoaded extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class ToggleAiEnabled extends CustomType {
}
class AnalyzeCaptureWithAi extends CustomType {
}
class CaptureAiFinished extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class CaptureAiFailed extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class RewriteReviewWithAi extends CustomType {
}
class ReviewAiFinished extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class ReviewAiFailed extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class ApiBootLoaded extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class ApiBootFailed extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class AuthSucceeded extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class AuthFailed extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class CapturePersisted extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class CardActionPersisted extends CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
class ReviewApplied extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class ReviewDismissed extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
class ApiMutationFailed extends CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
function nav_matches(current2, target) {
  if (current2 instanceof SpaceDetail && target instanceof Spaces) {
    return true;
  } else {
    return isEqual(current2, target);
  }
}
function class_when2(condition, when_true, when_false) {
  if (condition) {
    return when_true;
  } else {
    return when_false;
  }
}
function nav_button(label3, target, current2) {
  return button(toList([
    class$(class_when2(nav_matches(current2, target), "nav-button active", "nav-button")),
    type_("button"),
    aria_pressed(class_when2(nav_matches(current2, target), "true", "false")),
    on_click(new Navigate(target))
  ]), toList([text3(label3)]));
}
function mobile_nav(copy, screen) {
  return nav(toList([
    class$("mobile-nav"),
    aria_label(copy.nav_aria)
  ]), toList([
    nav_button(copy.nav_home, new Home, screen),
    nav_button(copy.nav_archive, new Archive, screen),
    nav_button(copy.nav_graph, new Graph, screen),
    nav_button(copy.nav_review, new Review, screen),
    nav_button(copy.nav_storybook, new Storybook, screen),
    nav_button(copy.nav_settings, new Settings, screen)
  ]));
}
function not_found_view(section3) {
  return section(toList([class$("empty-state guest-empty")]), toList([
    p(toList([class$("eyebrow")]), toList([text3(section3.label)])),
    h1(toList([class$("empty-title")]), toList([text3(section3.title)])),
    p(toList([class$("page-body")]), toList([text3(section3.body)]))
  ]));
}
function ai_status_class(status) {
  if (status instanceof AiDisabled) {
    return "is-disabled";
  } else if (status instanceof AiReady) {
    return "is-ready";
  } else if (status instanceof AiAnalyzing) {
    return "is-busy";
  } else {
    return "is-error";
  }
}
function ai_status_label(copy, status) {
  if (status instanceof AiDisabled) {
    return copy.settings_ai_disabled;
  } else if (status instanceof AiReady) {
    return copy.settings_ai_ready;
  } else if (status instanceof AiAnalyzing) {
    return copy.settings_ai_busy;
  } else {
    return copy.settings_ai_error;
  }
}
function card_action_label(copy, action) {
  if (action instanceof ArchiveCard) {
    return copy.card_archive_action;
  } else if (action instanceof RestoreCard) {
    return copy.card_restore_action;
  } else if (action instanceof MoveToTrash) {
    return copy.card_trash_action;
  } else if (action instanceof RecoverToLibrary) {
    return copy.card_recover_library_action;
  } else {
    return copy.card_recover_archive_action;
  }
}
function card_action_button(copy, id, action) {
  return button(toList([
    class$("ghost-action"),
    type_("button"),
    on_click(new RunCardAction(id, action))
  ]), toList([text3(card_action_label(copy, action))]));
}
function card_tile(copy, card, model) {
  let _block;
  let $ = model.focus_tag;
  if ($ instanceof Some) {
    let tag = $[0];
    _block = card_has_tag(card, tag);
  } else {
    _block = true;
  }
  let is_focused = _block;
  return article(toList([
    class$("card-tile"),
    class$(class_when2(is_focused, "is-focused", "is-muted")),
    style("--card-gradient", card.palette),
    style("--card-accent", card.accent)
  ]), toList([
    div(toList([class$("card-preview")]), toList([
      div(toList([class$("status-row")]), toList([
        span(toList([class$("card-kind")]), toList([text3(card_type_label(card.card_type))])),
        span(toList([class$("status-pill")]), toList([text3(card_status_label(card.status))]))
      ])),
      h3(toList([class$("card-title")]), toList([text3(card.title)]))
    ])),
    div(toList([class$("card-copy")]), toList([
      p(toList([class$("card-source")]), toList([text3(card.source)])),
      p(toList([class$("page-body compact")]), toList([text3(card.blurb)])),
      p(toList([class$("tag-line")]), toList([text3(tag_string(card.tags))]))
    ])),
    div(toList([class$("card-actions")]), toList([
      button(toList([
        class$("ghost-action"),
        type_("button"),
        on_click(new JumpToGraph(primary_tag(card)))
      ]), toList([text3(copy.card_graph_action)])),
      div(toList([class$("card-action-stack")]), map2(actions_for(model.screen, card.status), (action) => {
        return card_action_button(copy, card.id, action);
      }))
    ]))
  ]));
}
function storybook_view(copy, model) {
  let _block;
  let _pipe = browseable_cards(model.cards);
  let _pipe$1 = take(_pipe, 2);
  _block = map2(_pipe$1, (card) => {
    return card_tile(copy, card, model);
  });
  let preview_cards = _block;
  return view(copy, new Controls(model.theme, model.accent, model.density, model.ai_enabled, ai_status_label(copy, model.ai_status), ai_status_class(model.ai_status), model.capture_draft.title, model.capture_draft.source, model.capture_draft.blurb, model.capture_draft.tags, preview_cards, (var0) => {
    return new ThemeChanged(var0);
  }, (var0) => {
    return new AccentChanged(var0);
  }, (var0) => {
    return new DensityChanged(var0);
  }, new ToggleAiEnabled, (var0) => {
    return new CaptureTitleChanged(var0);
  }, (var0) => {
    return new CaptureSourceChanged(var0);
  }, (var0) => {
    return new CaptureBlurbChanged(var0);
  }, (var0) => {
    return new CaptureTagsChanged(var0);
  }));
}
function toggle_button2(label3, active, msg) {
  return toggle_button(label3, active, msg);
}
function capture_type_button(current2, next) {
  return toggle_button2(card_type_label(next), isEqual(current2, next), new CaptureTypeChanged(next));
}
function ai_feedback(model) {
  let $ = model.ai_status;
  if ($ instanceof AiError) {
    let message = $[0];
    return p(toList([class$("auth-error")]), toList([text3(message)]));
  } else {
    let $1 = model.ai_note;
    if ($1 instanceof Some) {
      let note2 = $1[0];
      return p(toList([class$("ai-note")]), toList([text3(note2)]));
    } else {
      return none2();
    }
  }
}
function capture_error(error) {
  if (error instanceof Some) {
    let message = error[0];
    return p(toList([class$("auth-error")]), toList([text3(message)]));
  } else {
    return none2();
  }
}
function editor_view(copy, model) {
  let preview_cards = take(browseable_cards(model.cards), 3);
  return section(toList([class$("editor-grid")]), toList([
    article(toList([class$("setting-card")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.editor_density_label)])),
      h3(toList([class$("space-title")]), toList([text3(copy.editor_density_title)])),
      div(toList([class$("toggle-row")]), toList([
        toggle_button2("Compact", model.density instanceof Compact, new DensityChanged(new Compact)),
        toggle_button2("Cozy", model.density instanceof Cozy, new DensityChanged(new Cozy))
      ]))
    ])),
    article(toList([class$("setting-card wide")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.capture_type_label)])),
      h3(toList([class$("space-title")]), toList([text3(copy.capture_save_action)])),
      p(toList([class$("page-body compact")]), toList([text3(copy.capture_help_body)])),
      div(toList([class$("space-actions")]), toList([
        button(toList([
          class$("ghost-action"),
          type_("button"),
          on_click(new AnalyzeCaptureWithAi)
        ]), toList([text3(copy.editor_ai_action)])),
        p(toList([class$("page-body compact inline-hint")]), toList([text3(copy.editor_ai_hint)]))
      ])),
      capture_error(model.capture_error),
      ai_feedback(model),
      div(toList([class$("editor-form-grid")]), toList([
        form_field(copy.capture_title_label, model.capture_draft.title, (var0) => {
          return new CaptureTitleChanged(var0);
        }),
        form_field(copy.capture_source_label, model.capture_draft.source, (var0) => {
          return new CaptureSourceChanged(var0);
        }),
        text_area_field(copy.capture_blurb_label, model.capture_draft.blurb, (var0) => {
          return new CaptureBlurbChanged(var0);
        }),
        form_field(copy.capture_tags_label, model.capture_draft.tags, (var0) => {
          return new CaptureTagsChanged(var0);
        })
      ])),
      div(toList([class$("toggle-row")]), toList([
        capture_type_button(model.capture_draft.card_type, new Article),
        capture_type_button(model.capture_draft.card_type, new Image),
        capture_type_button(model.capture_draft.card_type, new Note),
        capture_type_button(model.capture_draft.card_type, new Video),
        capture_type_button(model.capture_draft.card_type, new Book),
        capture_type_button(model.capture_draft.card_type, new Social),
        capture_type_button(model.capture_draft.card_type, new Product)
      ])),
      button(toList([
        class$("primary-action"),
        type_("button"),
        on_click(new SaveCapture)
      ]), toList([text3(copy.capture_save_action)]))
    ])),
    article(toList([class$("setting-card wide")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.editor_preview_label)])),
      h3(toList([class$("space-title")]), toList([text3(copy.editor_preview_body)])),
      div(toList([class$("feed-grid preview-only")]), map2(preview_cards, (card) => {
        return card_tile(copy, card, model);
      }))
    ]))
  ]));
}
function feed_view(copy, model, cards2) {
  if (cards2 instanceof Empty) {
    return section(toList([class$("empty-state")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.empty_feed_eyebrow)])),
      h3(toList([class$("empty-title")]), toList([text3(copy.empty_feed_title)])),
      p(toList([class$("page-body")]), toList([text3(copy.empty_feed_body)]))
    ]));
  } else {
    return section(toList([class$("feed-grid")]), map2(cards2, (card) => {
      return card_tile(copy, card, model);
    }));
  }
}
function accent_swatch(label3, accent, current2) {
  return swatch(label3, accent, current2, new AccentChanged(accent));
}
function ai_toggle_label(copy, enabled) {
  if (enabled) {
    return copy.settings_ai_disable;
  } else {
    return copy.settings_ai_enable;
  }
}
function ai_status_badge(copy, status) {
  return status_badge(ai_status_label(copy, status), ai_status_class(status));
}
function settings_view(copy, model) {
  let export_text = render(model.cards, model.spaces, model.review_items, model.export_format);
  return section(toList([class$("settings-grid")]), toList([
    article(toList([class$("setting-card")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.settings_ai_label)])),
      h3(toList([class$("space-title")]), toList([text3(copy.settings_ai_title)])),
      div(toList([class$("setting-meta")]), toList([
        ai_status_badge(copy, model.ai_status),
        button(toList([
          class$("ghost-action"),
          type_("button"),
          on_click(new ToggleAiEnabled)
        ]), toList([text3(ai_toggle_label(copy, model.ai_enabled))]))
      ])),
      p(toList([class$("page-body compact")]), toList([text3(copy.settings_ai_body)])),
      ai_feedback(model)
    ])),
    article(toList([class$("setting-card")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.account_label)])),
      h3(toList([class$("space-title")]), toList([text3(model.user_email)])),
      button(toList([
        class$("ghost-action"),
        type_("button"),
        on_click(new Logout)
      ]), toList([text3(copy.logout_action)]))
    ])),
    article(toList([class$("setting-card")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.settings_theme_label)])),
      h3(toList([class$("space-title")]), toList([text3(copy.settings_theme_title)])),
      div(toList([class$("toggle-row")]), toList([
        toggle_button2("Default", model.theme instanceof Default, new ThemeChanged(new Default)),
        toggle_button2("BYOA", model.theme instanceof Byoa, new ThemeChanged(new Byoa)),
        toggle_button2("Brutalist", model.theme instanceof Brutalist, new ThemeChanged(new Brutalist)),
        toggle_button2("Neubrutalism", model.theme instanceof Neubrutalism, new ThemeChanged(new Neubrutalism)),
        toggle_button2("Muji", model.theme instanceof Muji, new ThemeChanged(new Muji)),
        toggle_button2("Glass", model.theme instanceof Glassmorphism, new ThemeChanged(new Glassmorphism)),
        toggle_button2("NASA", model.theme instanceof Nasa, new ThemeChanged(new Nasa)),
        toggle_button2("Nord", model.theme instanceof Nord, new ThemeChanged(new Nord)),
        toggle_button2("Terminal", model.theme instanceof RetroTerminal, new ThemeChanged(new RetroTerminal)),
        toggle_button2("Dark", model.theme instanceof Dark, new ThemeChanged(new Dark))
      ]))
    ])),
    article(toList([class$("setting-card")]), toList([
      p(toList([class$("eyebrow")]), toList([text3("Skin")])),
      h3(toList([class$("space-title")]), toList([text3("Visual Treatment")])),
      div(toList([class$("toggle-row")]), toList([
        toggle_button2("Default", model.skin instanceof SkinDefault, new SkinChanged(new SkinDefault)),
        toggle_button2("shadcn", model.skin instanceof Shadcn, new SkinChanged(new Shadcn)),
        toggle_button2("Material", model.skin instanceof Material, new SkinChanged(new Material)),
        toggle_button2("Brutalist", model.skin instanceof SkinBrutalist, new SkinChanged(new SkinBrutalist)),
        toggle_button2("Glass", model.skin instanceof Glassmorphic, new SkinChanged(new Glassmorphic)),
        toggle_button2("Native", model.skin instanceof Native, new SkinChanged(new Native))
      ]))
    ])),
    article(toList([class$("setting-card")]), toList([
      p(toList([class$("eyebrow")]), toList([text3("Typography")])),
      h3(toList([class$("space-title")]), toList([text3("Font Pairing")])),
      div(toList([class$("toggle-row")]), toList([
        toggle_button2("Editorial", model.typography instanceof Editorial, new TypographyChanged(new Editorial)),
        toggle_button2("Technical", model.typography instanceof Technical, new TypographyChanged(new Technical)),
        toggle_button2("Warm", model.typography instanceof Warm, new TypographyChanged(new Warm)),
        toggle_button2("Helvetica", model.typography instanceof Helvetica, new TypographyChanged(new Helvetica)),
        toggle_button2("Inter", model.typography instanceof InterMono, new TypographyChanged(new InterMono))
      ]))
    ])),
    article(toList([class$("setting-card")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.settings_accent_label)])),
      h3(toList([class$("space-title")]), toList([text3(copy.settings_accent_title)])),
      div(toList([class$("swatch-row")]), toList([
        accent_swatch(copy.accent_cobalt, new Cobalt, model.accent),
        accent_swatch(copy.accent_orange, new Ember, model.accent),
        accent_swatch(copy.accent_green, new Moss, model.accent),
        accent_swatch(copy.accent_rose, new Rose, model.accent)
      ])),
      p(toList([class$("page-body compact")]), toList([text3(copy.settings_accent_body)]))
    ])),
    article(toList([class$("setting-card wide")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.settings_principles_label)])),
      h3(toList([class$("space-title")]), toList([text3(copy.settings_principles_title)])),
      ul(toList([class$("principle-list")]), toList([
        li(toList([]), toList([text3(copy.settings_principle_one)])),
        li(toList([]), toList([text3(copy.settings_principle_two)])),
        li(toList([]), toList([text3(copy.settings_principle_three)]))
      ]))
    ])),
    article(toList([class$("setting-card wide")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.export_label)])),
      h3(toList([class$("space-title")]), toList([text3(copy.export_title)])),
      p(toList([class$("page-body compact")]), toList([text3(copy.export_body)])),
      div(toList([class$("toggle-row")]), toList([
        toggle_button2(export_format_label(new JsonExport), model.export_format instanceof JsonExport, new ExportFormatChanged(new JsonExport)),
        toggle_button2(export_format_label(new MarkdownExport), model.export_format instanceof MarkdownExport, new ExportFormatChanged(new MarkdownExport))
      ])),
      pre(toList([class$("export-preview")]), toList([text3(export_text)]))
    ]))
  ]));
}
function review_value(label3, value2) {
  return div(toList([class$("review-value")]), toList([
    p(toList([class$("eyebrow")]), toList([text3(label3)])),
    p(toList([class$("page-body compact")]), toList([text3(value2)]))
  ]));
}
function card_by_id2(cards2, id) {
  let $ = (() => {
    let _pipe = filter(cards2, (card) => {
      return card.id === id;
    });
    return first(_pipe);
  })();
  if ($ instanceof Ok) {
    let card = $[0];
    return new Some(card);
  } else {
    return new None;
  }
}
function unsafe_card(cards2, id) {
  let $ = card_by_id2(cards2, id);
  if ($ instanceof Some) {
    let card = $[0];
    return card;
  } else {
    return fallback_card();
  }
}
function review_view(copy, model) {
  let $ = current(model.review_items);
  if ($ instanceof Some) {
    let item = $[0];
    let card = unsafe_card(model.cards, item.card_id);
    return section(toList([class$("review-shell")]), toList([
      article(toList([class$("review-card")]), toList([
        div(toList([class$("review-header")]), toList([
          p(toList([class$("eyebrow")]), toList([text3(review_kind_label(item.kind))])),
          p(toList([class$("review-confidence")]), toList([
            text3(copy.review_confidence_label + " " + to_string(item.confidence) + "%")
          ]))
        ])),
        h3(toList([class$("space-title")]), toList([text3(card.title)])),
        p(toList([class$("page-body compact")]), toList([text3(item.critique)])),
        div(toList([class$("review-grid")]), toList([
          review_value("Current", item.current_value),
          label(toList([class$("review-value review-editor")]), toList([
            p(toList([class$("eyebrow")]), toList([text3(copy.review_edit_label)])),
            textarea(toList([
              class$("search-input review-input"),
              value(item.proposed_value),
              attribute2("rows", "4"),
              on_input((var0) => {
                return new ReviewProposedChanged(var0);
              })
            ]), item.proposed_value)
          ]))
        ])),
        div(toList([class$("space-actions")]), toList([
          button(toList([
            class$("ghost-action"),
            type_("button"),
            on_click(new RewriteReviewWithAi)
          ]), toList([text3(copy.review_ai_action)])),
          button(toList([
            class$("primary-action"),
            type_("button"),
            on_click(new ReviewApply)
          ]), toList([text3(copy.review_apply_action)])),
          button(toList([
            class$("ghost-action"),
            type_("button"),
            on_click(new ReviewDismiss)
          ]), toList([text3(copy.review_dismiss_action)])),
          button(toList([
            class$("ghost-action"),
            type_("button"),
            on_click(new ReviewReset)
          ]), toList([text3(copy.review_reset_action)]))
        ])),
        ai_feedback(model)
      ]))
    ]));
  } else {
    return section(toList([class$("empty-state")]), toList([
      p(toList([class$("eyebrow")]), toList([text3("Review")])),
      h3(toList([class$("empty-title")]), toList([text3(copy.review_empty_title)])),
      p(toList([class$("page-body")]), toList([text3(copy.review_empty_body)]))
    ]));
  }
}
function serendipity_view(copy, card) {
  return section(toList([class$("serendipity-shell")]), toList([
    article(toList([
      class$("serendipity-card"),
      style("--card-gradient", card.palette),
      style("--card-accent", card.accent)
    ]), toList([
      div(toList([class$("card-preview hero")]), toList([
        span(toList([class$("card-kind")]), toList([text3(card_type_label(card.card_type))])),
        h3(toList([class$("hero-title")]), toList([text3(card.title)])),
        p(toList([class$("hero-body")]), toList([text3(card.blurb)]))
      ])),
      div(toList([class$("hero-meta")]), toList([
        span(toList([]), toList([text3(card.source)])),
        span(toList([]), toList([text3(tag_string(card.tags))]))
      ])),
      div(toList([class$("space-actions")]), toList([
        button(toList([
          class$("primary-action"),
          type_("button"),
          on_click(new CycleSerendipity)
        ]), toList([text3(copy.serendipity_shuffle)])),
        button(toList([
          class$("ghost-action"),
          type_("button"),
          on_click(new JumpToGraph(primary_tag(card)))
        ]), toList([text3(copy.serendipity_graph)]))
      ]))
    ]))
  ]));
}
function link_is_active(link, focus_tag) {
  if (focus_tag instanceof Some) {
    let tag = focus_tag[0];
    return link.shared_tag === tag;
  } else {
    return true;
  }
}
function connection_row(copy, link, focus_tag) {
  let is_active = link_is_active(link, focus_tag);
  return button(toList([
    class$("connection-row"),
    class$(class_when2(is_active, "active", "muted")),
    type_("button"),
    on_click(new FocusTag(link.shared_tag))
  ]), toList([
    span(toList([class$("eyebrow")]), toList([
      text3(copy.graph_shared_via + " #" + link.shared_tag + " · " + to_string(link.weight))
    ])),
    span(toList([class$("connection-title")]), toList([text3(link.label)]))
  ]));
}
function chip_class(focus_tag, current2) {
  if (focus_tag instanceof Some) {
    if (current2 instanceof Some) {
      let active = focus_tag[0];
      let current_tag = current2[0];
      if (active === current_tag) {
        return "focus-chip active";
      } else {
        return "focus-chip";
      }
    } else {
      return "focus-chip";
    }
  } else if (current2 instanceof None) {
    return "focus-chip active";
  } else {
    return "focus-chip";
  }
}
function tag_chip(tag, focus_tag) {
  return button(toList([
    class$(chip_class(focus_tag, new Some(tag))),
    type_("button"),
    on_click(new FocusTag(tag))
  ]), toList([text3("#" + tag)]));
}
function graph_connection_detail(connection) {
  let link;
  let card;
  link = connection[0];
  card = connection[1];
  return div(toList([class$("connection-row active")]), toList([
    span(toList([class$("eyebrow")]), toList([
      text3("Weight " + to_string(link.weight) + " · #" + link.shared_tag)
    ])),
    span(toList([class$("connection-title")]), toList([text3(card.title)]))
  ]));
}
function graph_detail_panel(copy, model, cards2, links2, selected) {
  if (selected instanceof Some) {
    let card = selected[0];
    let connections = graph_connections(cards2, links2, card.id, model.graph_min_weight);
    return article(toList([class$("setting-card")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.graph_detail_label)])),
      h3(toList([class$("space-title")]), toList([text3(card.title)])),
      p(toList([class$("page-body compact")]), toList([text3(card.blurb)])),
      p(toList([class$("tag-line")]), toList([text3(tag_string(card.tags))])),
      div(toList([class$("graph-detail-list")]), map2(connections, (connection) => {
        return graph_connection_detail(connection);
      }))
    ]));
  } else {
    return article(toList([class$("setting-card")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.graph_detail_label)])),
      h3(toList([class$("space-title")]), toList([text3(copy.graph_detail_empty)])),
      p(toList([class$("page-body compact")]), toList([text3(copy.graph_renderer_empty)]))
    ]));
  }
}
function weight_button(current2, weight) {
  return toggle_button2(to_string(weight), current2 === weight, new GraphMinWeightChanged(weight));
}
function card_is_active(card, focus_tag) {
  if (focus_tag instanceof Some) {
    let tag = focus_tag[0];
    return card_has_tag(card, tag);
  } else {
    return true;
  }
}
function graph_node(card, model) {
  let active = card_is_active(card, model.focus_tag);
  let _block;
  let $ = model.selected_graph_card_id;
  if ($ instanceof Some) {
    let id = $[0];
    _block = id === card.id;
  } else {
    _block = false;
  }
  let selected = _block;
  return button(toList([
    class$("graph-node"),
    class$(class_when2(active, "active", "muted")),
    class$(class_when2(selected, "selected", "")),
    type_("button"),
    style("left", to_string(card.x) + "%"),
    style("top", to_string(card.y) + "%"),
    style("--node-accent", card.accent),
    on_click(new SelectGraphCard(card.id)),
    aria_label(card.title)
  ]), toList([
    span(toList([class$("graph-node-title")]), toList([text3(card.title)])),
    span(toList([class$("graph-node-tag")]), toList([text3("#" + primary_tag(card))]))
  ]));
}
function graph_svg(cards2, links2, focus_tag) {
  return svg(toList([
    class$("graph-svg"),
    attribute2("viewBox", "0 0 100 100"),
    attribute2("preserveAspectRatio", "none"),
    aria_hidden(true)
  ]), map2(links2, (link) => {
    let source = unsafe_card(cards2, link.source_id);
    let target = unsafe_card(cards2, link.target_id);
    let active = link_is_active(link, focus_tag);
    return line(toList([
      attribute2("x1", to_string(source.x)),
      attribute2("y1", to_string(source.y)),
      attribute2("x2", to_string(target.x)),
      attribute2("y2", to_string(target.y)),
      attribute2("stroke", class_when2(active, "var(--accent-strong)", "var(--line-muted)")),
      attribute2("stroke-width", class_when2(active, to_string(link.weight), "0.6")),
      attribute2("stroke-linecap", "round")
    ]));
  }));
}
function graph_renderer_class(renderer) {
  if (renderer instanceof Constellation) {
    return "renderer-constellation";
  } else {
    return "renderer-outline";
  }
}
function selected_graph_card(model, cards2) {
  let $ = model.selected_graph_card_id;
  if ($ instanceof Some) {
    let id = $[0];
    return card_by_id2(cards2, id);
  } else {
    return $;
  }
}
function graph_view(copy, model, cards2) {
  let links2 = visible_links(model.links, cards2, model.graph_min_weight, model.focus_tag);
  let selected = selected_graph_card(model, cards2);
  return section(toList([class$("graph-layout")]), toList([
    div(toList([
      class$("graph-stage"),
      class$(graph_renderer_class(model.graph_renderer))
    ]), toList([
      graph_svg(cards2, links2, model.focus_tag),
      div(toList([class$("graph-overlay")]), map2(cards2, (card) => {
        return graph_node(card, model);
      }))
    ])),
    div(toList([class$("graph-panel")]), toList([
      article(toList([class$("setting-card")]), toList([
        p(toList([class$("eyebrow")]), toList([text3(copy.graph_renderer_label)])),
        h3(toList([class$("space-title")]), toList([text3(copy.graph_renderer_title)])),
        div(toList([class$("toggle-row")]), toList([
          toggle_button2(graph_renderer_label(new Constellation), model.graph_renderer instanceof Constellation, new GraphRendererChanged(new Constellation)),
          toggle_button2(graph_renderer_label(new Outline), model.graph_renderer instanceof Outline, new GraphRendererChanged(new Outline))
        ])),
        p(toList([class$("eyebrow")]), toList([text3(copy.graph_weight_label)])),
        div(toList([class$("toggle-row")]), toList([
          weight_button(model.graph_min_weight, 1),
          weight_button(model.graph_min_weight, 2),
          weight_button(model.graph_min_weight, 3)
        ]))
      ])),
      graph_detail_panel(copy, model, cards2, links2, selected),
      div(toList([class$("chip-row")]), toList([
        button(toList([
          class$(chip_class(model.focus_tag, new None)),
          type_("button"),
          on_click(new ClearFocus)
        ]), toList([text3(copy.graph_all_tags)])),
        tag_chip("design", model.focus_tag),
        tag_chip("motion", model.focus_tag),
        tag_chip("research", model.focus_tag),
        tag_chip("systems", model.focus_tag),
        tag_chip("cinema", model.focus_tag)
      ])),
      div(toList([class$("connection-list")]), map2(links2, (link) => {
        return connection_row(copy, link, model.focus_tag);
      }))
    ]))
  ]));
}
function space_by_id(spaces2, id) {
  let $ = (() => {
    let _pipe = filter(spaces2, (space) => {
      return space.id === id;
    });
    return first(_pipe);
  })();
  if ($ instanceof Ok) {
    let space = $[0];
    return new Some(space);
  } else {
    return new None;
  }
}
function space_detail_view(copy, model, id) {
  let $ = space_by_id(model.spaces, id);
  if ($ instanceof Some) {
    let space = $[0];
    let cards2 = visible_cards(workspace_cards_for_tag(model.cards, space.focus_tag), model.query, model.focus_tag);
    return section(toList([class$("space-detail-shell")]), toList([
      article(toList([class$("setting-card wide")]), toList([
        p(toList([class$("eyebrow")]), toList([text3(space.query_label)])),
        h3(toList([class$("page-title space-detail-title")]), toList([text3(space.name)])),
        p(toList([class$("page-body")]), toList([text3(space.description)])),
        div(toList([class$("space-meta")]), toList([
          span(toList([]), toList([
            text3(copy.space_focus_label + " #" + space.focus_tag)
          ])),
          span(toList([]), toList([
            text3(to_string(length(cards2)) + " " + copy.space_count_suffix)
          ]))
        ])),
        div(toList([class$("space-actions")]), toList([
          button(toList([
            class$("ghost-action"),
            type_("button"),
            on_click(new OpenSpaceLibrary(space.focus_tag))
          ]), toList([text3(copy.space_open_library)])),
          button(toList([
            class$("primary-action"),
            type_("button"),
            on_click(new OpenSpaceGraph(space.focus_tag))
          ]), toList([text3(copy.space_open_graph)]))
        ]))
      ])),
      feed_view(copy, model, cards2)
    ]));
  } else {
    return not_found_view(section2(new NotFound));
  }
}
function spaces_view(copy, spaces2, cards2) {
  return section(toList([class$("space-grid")]), map2(spaces2, (space) => {
    let total = count_cards_for_tag(cards2, space.focus_tag);
    return article(toList([class$("space-card")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(space.query_label)])),
      h3(toList([class$("space-title")]), toList([text3(space.name)])),
      p(toList([class$("page-body compact")]), toList([text3(space.description)])),
      div(toList([class$("space-meta")]), toList([
        span(toList([]), toList([
          text3(copy.space_focus_label + " #" + space.focus_tag)
        ])),
        span(toList([]), toList([
          text3(to_string(total) + " " + copy.space_count_suffix)
        ]))
      ])),
      div(toList([class$("space-actions")]), toList([
        button(toList([
          class$("ghost-action"),
          type_("button"),
          on_click(new OpenSpaceLibrary(space.focus_tag))
        ]), toList([text3(copy.space_open_library)])),
        button(toList([
          class$("ghost-action"),
          type_("button"),
          on_click(new OpenSpaceGraph(space.focus_tag))
        ]), toList([text3(copy.space_open_graph)])),
        button(toList([
          class$("primary-action"),
          type_("button"),
          on_click(new OpenSpaceDetail(space.id))
        ]), toList([text3(copy.space_open_detail)]))
      ]))
    ]));
  }));
}
function page_view(copy, model, visible, workspace_cards, featured) {
  let $ = model.screen;
  if ($ instanceof Home) {
    return feed_view(copy, model, visible);
  } else if ($ instanceof Archive) {
    return feed_view(copy, model, visible);
  } else if ($ instanceof Spaces) {
    return spaces_view(copy, model.spaces, workspace_cards);
  } else if ($ instanceof SpaceDetail) {
    let id = $[0];
    return space_detail_view(copy, model, id);
  } else if ($ instanceof Graph) {
    return graph_view(copy, model, workspace_cards);
  } else if ($ instanceof Serendipity) {
    return serendipity_view(copy, featured);
  } else if ($ instanceof Review) {
    return review_view(copy, model);
  } else if ($ instanceof Settings) {
    return settings_view(copy, model);
  } else if ($ instanceof Trash) {
    return feed_view(copy, model, visible);
  } else if ($ instanceof Editor) {
    return editor_view(copy, model);
  } else if ($ instanceof Storybook) {
    return storybook_view(copy, model);
  } else {
    return not_found_view(section2(new NotFound));
  }
}
function metric_strip(copy, cards2, links2, spaces2) {
  return section(toList([class$("metric-strip")]), toList([
    metric_card(copy.metric_cards_label, to_string(length(cards2)), copy.metric_cards_body),
    metric_card(copy.metric_links_label, to_string(length(links2)), copy.metric_links_body),
    metric_card(copy.metric_spaces_label, to_string(length(spaces2)), copy.metric_spaces_body)
  ]));
}
function section_for_screen(model) {
  let $ = model.screen;
  if ($ instanceof SpaceDetail) {
    let id = $[0];
    let $1 = space_by_id(model.spaces, id);
    if ($1 instanceof Some) {
      let space = $1[0];
      return new SectionCopy("Collection", space.name, space.description);
    } else {
      return section2(new NotFound);
    }
  } else {
    return section2(model.screen);
  }
}
function topbar(copy, model, cards2, links2) {
  let section3 = section_for_screen(model);
  let _block;
  let $ = model.focus_tag;
  if ($ instanceof Some) {
    let tag = $[0];
    _block = button(toList([
      class$("focus-chip active"),
      type_("button"),
      on_click(new ClearFocus)
    ]), toList([text3("#" + tag + " " + copy.clear_focus_label)]));
  } else {
    _block = span(toList([class$("focus-chip passive")]), toList([text3(copy.no_focus_label)]));
  }
  let active_focus = _block;
  return header(toList([class$("topbar")]), toList([
    div(toList([class$("section-copy")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(section3.label)])),
      h2(toList([class$("page-title")]), toList([text3(section3.title)])),
      p(toList([class$("page-body")]), toList([text3(section3.body)]))
    ])),
    div(toList([class$("search-row")]), toList([
      label(toList([class$("search-wrap")]), toList([
        span(toList([class$("search-label")]), toList([text3(copy.search_label)])),
        input(toList([
          class$("search-input"),
          type_("text"),
          placeholder(copy.search_placeholder),
          value(model.query),
          aria_label(copy.search_placeholder),
          on_input((var0) => {
            return new SearchChanged(var0);
          })
        ]))
      ])),
      active_focus,
      div(toList([class$("mini-stat-grid")]), toList([
        mini_stat(copy.metric_cards_label, to_string(length(cards2))),
        mini_stat(copy.metric_links_label, to_string(length(links2)))
      ]))
    ]))
  ]));
}
function sidebar(copy, model, cards2, links2) {
  let _block;
  let $ = model.focus_tag;
  if ($ instanceof Some) {
    let tag = $[0];
    _block = p(toList([class$("sidebar-note")]), toList([text3("#" + tag)]));
  } else {
    _block = p(toList([class$("sidebar-note")]), toList([text3(copy.sidebar_default_note)]));
  }
  let focus_copy = _block;
  return aside(toList([class$("sidebar")]), toList([
    div(toList([class$("brand-block")]), toList([
      button(toList([
        class$("brand-mark"),
        type_("button"),
        on_click(new Navigate(new Home))
      ]), toList([text3(copy.brand_mark)])),
      div(toList([class$("brand-copy")]), toList([
        p(toList([class$("eyebrow")]), toList([text3(copy.brand_name)])),
        h1(toList([class$("sidebar-title")]), toList([text3(copy.brand_tagline)])),
        p(toList([class$("sidebar-body")]), toList([text3(copy.sidebar_body)]))
      ]))
    ])),
    nav(toList([
      class$("primary-nav"),
      aria_label(copy.nav_aria)
    ]), toList([
      nav_button(copy.nav_home, new Home, model.screen),
      nav_button(copy.nav_archive, new Archive, model.screen),
      nav_button(copy.nav_spaces, new Spaces, model.screen),
      nav_button(copy.nav_graph, new Graph, model.screen),
      nav_button(copy.nav_serendipity, new Serendipity, model.screen),
      nav_button(copy.nav_review, new Review, model.screen),
      nav_button(copy.nav_trash, new Trash, model.screen),
      nav_button(copy.nav_settings, new Settings, model.screen),
      nav_button(copy.nav_editor, new Editor, model.screen),
      nav_button(copy.nav_storybook, new Storybook, model.screen)
    ])),
    div(toList([class$("sidebar-panel")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.sidebar_focus_label)])),
      focus_copy,
      dl(toList([class$("sidebar-stats")]), toList([
        stat_row(copy.metric_cards_label, to_string(length(cards2))),
        stat_row(copy.metric_links_label, to_string(length(links2))),
        stat_row(copy.metric_spaces_label, to_string(length(model.spaces)))
      ]))
    ])),
    div(toList([class$("sidebar-panel compact")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.account_label)])),
      p(toList([class$("sidebar-note")]), toList([text3(model.user_email)])),
      button(toList([
        class$("ghost-action"),
        type_("button"),
        on_click(new Logout)
      ]), toList([text3(copy.logout_action)]))
    ])),
    div(toList([class$("sidebar-panel compact")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(copy.sidebar_promise_label)])),
      p(toList([class$("sidebar-body")]), toList([text3(copy.sidebar_promise_body)]))
    ]))
  ]));
}
function api_status_banner(model) {
  let $ = model.api_loading;
  let $1 = model.api_error;
  if ($) {
    return p(toList([class$("api-banner")]), toList([
      text3("Connecting to the Rails API for cards, spaces, links, and review items.")
    ]));
  } else if ($1 instanceof Some) {
    let message = $1[0];
    return p(toList([class$("auth-error api-banner")]), toList([text3(message)]));
  } else {
    return none2();
  }
}
function density_name(density) {
  if (density instanceof Compact) {
    return "compact";
  } else {
    return "cozy";
  }
}
function accent_name2(accent) {
  if (accent instanceof Cobalt) {
    return "cobalt";
  } else if (accent instanceof Ember) {
    return "ember";
  } else if (accent instanceof Moss) {
    return "moss";
  } else {
    return "rose";
  }
}
function typography_name(typo) {
  if (typo instanceof Editorial) {
    return "editorial";
  } else if (typo instanceof Technical) {
    return "technical";
  } else if (typo instanceof Warm) {
    return "warm";
  } else if (typo instanceof Helvetica) {
    return "helvetica";
  } else {
    return "inter";
  }
}
function skin_name(skin) {
  if (skin instanceof SkinDefault) {
    return "default";
  } else if (skin instanceof Shadcn) {
    return "shadcn";
  } else if (skin instanceof Material) {
    return "material";
  } else if (skin instanceof SkinBrutalist) {
    return "brutalist";
  } else if (skin instanceof Glassmorphic) {
    return "glassmorphic";
  } else {
    return "native";
  }
}
function theme_name(theme) {
  if (theme instanceof Default) {
    return "default";
  } else if (theme instanceof Byoa) {
    return "byoa";
  } else if (theme instanceof Brutalist) {
    return "brutalist";
  } else if (theme instanceof Neubrutalism) {
    return "neubrutalism";
  } else if (theme instanceof Muji) {
    return "muji";
  } else if (theme instanceof Glassmorphism) {
    return "glassmorphism";
  } else if (theme instanceof Nasa) {
    return "nasa";
  } else if (theme instanceof Nord) {
    return "nord";
  } else if (theme instanceof RetroTerminal) {
    return "retro-terminal";
  } else {
    return "dark";
  }
}
function serendipity_card(cards2, index4) {
  let candidates = browseable_cards(cards2);
  let $ = (() => {
    let _pipe = drop(candidates, index4);
    return first(_pipe);
  })();
  if ($ instanceof Ok) {
    let card = $[0];
    return card;
  } else {
    return fallback_card();
  }
}
function cards_for_screen(model, screen) {
  if (screen instanceof Home) {
    return status_cards(model.cards, new Active);
  } else if (screen instanceof Archive) {
    return status_cards(model.cards, new Archived);
  } else if (screen instanceof SpaceDetail) {
    let id = screen[0];
    let $ = space_by_id(model.spaces, id);
    if ($ instanceof Some) {
      let space = $[0];
      return workspace_cards_for_tag(model.cards, space.focus_tag);
    } else {
      return toList([]);
    }
  } else if (screen instanceof Trash) {
    return status_cards(model.cards, new Trashed);
  } else if (screen instanceof Storybook) {
    return browseable_cards(model.cards);
  } else {
    return browseable_cards(model.cards);
  }
}
function app_view(copy, model) {
  let workspace_cards = browseable_cards(model.cards);
  let visible = visible_cards(cards_for_screen(model, model.screen), model.query, model.focus_tag);
  let shell_links = visible_links(model.links, workspace_cards, 1, new None);
  let featured = serendipity_card(model.cards, model.serendipity_index);
  return div(toList([
    class$("app-shell"),
    attribute2("data-theme", theme_name(model.theme)),
    attribute2("data-skin", skin_name(model.skin)),
    attribute2("data-typography", typography_name(model.typography)),
    attribute2("data-accent", accent_name2(model.accent)),
    attribute2("data-density", density_name(model.density))
  ]), toList([
    api_status_banner(model),
    div(toList([class$("frame")]), toList([
      sidebar(copy, model, workspace_cards, shell_links),
      div(toList([class$("main-panel")]), toList([
        topbar(copy, model, visible, shell_links),
        metric_strip(copy, visible, shell_links, model.spaces),
        page_view(copy, model, visible, workspace_cards, featured)
      ]))
    ])),
    mobile_nav(copy, model.screen)
  ]));
}
function marketing_card(card) {
  return article(toList([
    class$("card-tile"),
    style("--card-gradient", card.palette),
    style("--card-accent", card.accent)
  ]), toList([
    div(toList([class$("card-preview")]), toList([
      span(toList([class$("card-kind")]), toList([text3(card_type_label(card.card_type))])),
      h3(toList([class$("card-title")]), toList([text3(card.title)]))
    ])),
    p(toList([class$("tag-line")]), toList([text3(tag_string(card.tags))]))
  ]));
}
function landing_view(copy, model) {
  let section3 = section2(new Landing);
  let demo_cards = take(model.cards, 6);
  return div(toList([class$("guest-shell")]), toList([
    section(toList([class$("guest-hero")]), toList([
      div(toList([class$("brand-lockup")]), toList([
        p(toList([class$("eyebrow")]), toList([text3(section3.label)])),
        h1(toList([class$("landing-title")]), toList([text3(section3.title)])),
        p(toList([class$("landing-body")]), toList([text3(section3.body)]))
      ])),
      div(toList([class$("landing-actions")]), toList([
        button(toList([
          class$("primary-action"),
          type_("button"),
          on_click(new Navigate(new Signup))
        ]), toList([text3(copy.landing_primary_action)])),
        button(toList([
          class$("ghost-action"),
          type_("button"),
          on_click(new Navigate(new Login))
        ]), toList([text3(copy.landing_secondary_action)]))
      ])),
      p(toList([class$("sidebar-body")]), toList([text3(copy.demo_note)])),
      div(toList([class$("feature-grid")]), map2(landing_features(), (feature) => {
        return article(toList([class$("feature-card")]), toList([
          h3(toList([class$("space-title")]), toList([text3(feature[0])])),
          p(toList([class$("page-body compact")]), toList([text3(feature[1])]))
        ]));
      }))
    ])),
    section(toList([class$("landing-preview-grid")]), toList([
      div(toList([class$("feed-grid preview-only")]), map2(demo_cards, (card) => {
        return marketing_card(card);
      }))
    ]))
  ]));
}
function auth_error(error) {
  if (error instanceof Some) {
    let message = error[0];
    return p(toList([class$("auth-error")]), toList([text3(message)]));
  } else {
    return none2();
  }
}
function auth_view(copy, model, is_signup) {
  let _block;
  if (is_signup) {
    _block = section2(new Signup);
  } else {
    _block = section2(new Login);
  }
  let section3 = _block;
  let _block$1;
  if (is_signup) {
    _block$1 = new SubmitSignup;
  } else {
    _block$1 = new SubmitLogin;
  }
  let primary_action = _block$1;
  let _block$2;
  if (is_signup) {
    _block$2 = copy.auth_signup_action;
  } else {
    _block$2 = copy.auth_login_action;
  }
  let button_label = _block$2;
  let _block$3;
  if (is_signup) {
    _block$3 = copy.auth_switch_to_login;
  } else {
    _block$3 = copy.auth_switch_to_signup;
  }
  let switch_prompt = _block$3;
  let _block$4;
  if (is_signup) {
    _block$4 = new Login;
  } else {
    _block$4 = new Signup;
  }
  let switch_target = _block$4;
  let _block$5;
  if (is_signup) {
    _block$5 = copy.auth_login_action;
  } else {
    _block$5 = copy.auth_signup_action;
  }
  let switch_label = _block$5;
  return div(toList([class$("auth-shell")]), toList([
    article(toList([class$("auth-card")]), toList([
      p(toList([class$("eyebrow")]), toList([text3(section3.label)])),
      h1(toList([class$("landing-title auth-title")]), toList([text3(section3.title)])),
      p(toList([class$("landing-body")]), toList([text3(section3.body)])),
      auth_error(model.auth_error),
      label(toList([class$("search-wrap")]), toList([
        span(toList([class$("search-label")]), toList([text3(copy.auth_email_label)])),
        input(toList([
          class$("search-input"),
          type_("email"),
          value(model.auth_email),
          placeholder("you@example.com"),
          aria_label(copy.auth_email_label),
          on_input((var0) => {
            return new AuthEmailChanged(var0);
          })
        ]))
      ])),
      label(toList([class$("search-wrap")]), toList([
        span(toList([class$("search-label")]), toList([text3(copy.auth_password_label)])),
        input(toList([
          class$("search-input"),
          type_("password"),
          value(model.auth_password),
          placeholder("At least 5 characters"),
          aria_label(copy.auth_password_label),
          on_input((var0) => {
            return new AuthPasswordChanged(var0);
          })
        ]))
      ])),
      div(toList([class$("landing-actions auth-actions")]), toList([
        button(toList([
          class$("primary-action"),
          type_("button"),
          on_click(primary_action)
        ]), toList([text3(button_label)])),
        button(toList([
          class$("ghost-action"),
          type_("button"),
          on_click(new Navigate(new Landing))
        ]), toList([text3(copy.auth_back_action)]))
      ])),
      div(toList([class$("auth-footer")]), toList([
        span(toList([class$("page-body compact")]), toList([text3(switch_prompt)])),
        button(toList([
          class$("text-action"),
          type_("button"),
          on_click(new Navigate(switch_target))
        ]), toList([text3(switch_label)]))
      ]))
    ]))
  ]));
}
function guest_view(copy, model) {
  return div(toList([
    class$("app-shell guest-mode"),
    attribute2("data-theme", theme_name(model.theme)),
    attribute2("data-skin", skin_name(model.skin)),
    attribute2("data-typography", typography_name(model.typography)),
    attribute2("data-accent", accent_name2(model.accent)),
    attribute2("data-density", density_name(model.density))
  ]), toList([
    api_status_banner(model),
    (() => {
      let $ = model.screen;
      if ($ instanceof Landing) {
        return landing_view(copy, model);
      } else if ($ instanceof Login) {
        return auth_view(copy, model, false);
      } else if ($ instanceof Signup) {
        return auth_view(copy, model, true);
      } else if ($ instanceof NotFound) {
        return not_found_view(section2(new NotFound));
      } else {
        return landing_view(copy, model);
      }
    })()
  ]));
}
function is_public_screen(screen) {
  if (screen instanceof Landing) {
    return true;
  } else if (screen instanceof Login) {
    return true;
  } else if (screen instanceof Signup) {
    return true;
  } else if (screen instanceof NotFound) {
    return true;
  } else {
    return false;
  }
}
function view2(model) {
  let copy = english();
  let $ = is_public_screen(model.screen);
  if ($) {
    return guest_view(copy, model);
  } else {
    return app_view(copy, model);
  }
}
function status_for_action(action) {
  if (action instanceof ArchiveCard) {
    return new Archived;
  } else if (action instanceof RestoreCard) {
    return new Active;
  } else if (action instanceof MoveToTrash) {
    return new Trashed;
  } else if (action instanceof RecoverToLibrary) {
    return new Active;
  } else {
    return new Archived;
  }
}
function api_effect(model, msg) {
  let copy = english();
  if (msg instanceof SubmitLogin) {
    let $ = authenticate(model.auth_email, model.auth_password, copy.auth_error_blank, copy.auth_error_password);
    if ($ instanceof Ok) {
      return login(model.auth_email, model.auth_password, (var0) => {
        return new AuthSucceeded(var0);
      }, (var0) => {
        return new AuthFailed(var0);
      });
    } else {
      return none();
    }
  } else if (msg instanceof SubmitSignup) {
    let $ = authenticate(model.auth_email, model.auth_password, copy.auth_error_blank, copy.auth_error_password);
    if ($ instanceof Ok) {
      return signup(model.auth_email, model.auth_password, (var0) => {
        return new AuthSucceeded(var0);
      }, (var0) => {
        return new AuthFailed(var0);
      });
    } else {
      return none();
    }
  } else if (msg instanceof RunCardAction) {
    let id = msg[0];
    let action = msg[1];
    let $ = card_by_id2(model.cards, id);
    if ($ instanceof Some) {
      let card = $[0];
      return update_card_status(card.id, status_for_action(action), () => {
        return new CardActionPersisted(id, action);
      }, (var0) => {
        return new ApiMutationFailed(var0);
      });
    } else {
      return none();
    }
  } else if (msg instanceof ReviewApply) {
    let $ = current(model.review_items);
    if ($ instanceof Some) {
      let item = $[0];
      return apply_review(item, () => {
        return new ReviewApplied(item.id);
      }, (var0) => {
        return new ApiMutationFailed(var0);
      });
    } else {
      return none();
    }
  } else if (msg instanceof ReviewDismiss) {
    let $ = current(model.review_items);
    if ($ instanceof Some) {
      let item = $[0];
      return dismiss_review(item.id, () => {
        return new ReviewDismissed(item.id);
      }, (var0) => {
        return new ApiMutationFailed(var0);
      });
    } else {
      return none();
    }
  } else if (msg instanceof SaveCapture) {
    let $ = prepare2(model.cards, model.capture_draft);
    if ($ instanceof Ok) {
      let card = $[0];
      return create_card(card, () => {
        return new CapturePersisted(card);
      }, (var0) => {
        return new ApiMutationFailed(var0);
      });
    } else {
      return none();
    }
  } else if (msg instanceof CapturePersisted) {
    return load_boot((var0) => {
      return new ApiBootLoaded(var0);
    }, (var0) => {
      return new ApiBootFailed(var0);
    });
  } else if (msg instanceof CardActionPersisted) {
    return load_boot((var0) => {
      return new ApiBootLoaded(var0);
    }, (var0) => {
      return new ApiBootFailed(var0);
    });
  } else if (msg instanceof ReviewApplied) {
    return load_boot((var0) => {
      return new ApiBootLoaded(var0);
    }, (var0) => {
      return new ApiBootFailed(var0);
    });
  } else if (msg instanceof ReviewDismissed) {
    return load_boot((var0) => {
      return new ApiBootLoaded(var0);
    }, (var0) => {
      return new ApiBootFailed(var0);
    });
  } else {
    return none();
  }
}
function ai_effect(model, msg) {
  if (msg instanceof ToggleAiEnabled) {
    return persist_enabled(!model.ai_enabled);
  } else if (msg instanceof AnalyzeCaptureWithAi) {
    let $ = model.ai_enabled;
    if ($) {
      return analyze_capture(model.capture_draft, (var0) => {
        return new CaptureAiFinished(var0);
      }, (var0) => {
        return new CaptureAiFailed(var0);
      });
    } else {
      return none();
    }
  } else if (msg instanceof RewriteReviewWithAi) {
    let $ = model.ai_enabled;
    let $1 = current(model.review_items);
    if ($ && $1 instanceof Some) {
      let item = $1[0];
      return rewrite_review(unsafe_card(model.cards, item.card_id), item, (var0) => {
        return new ReviewAiFinished(var0);
      }, (var0) => {
        return new ReviewAiFailed(var0);
      });
    } else {
      return none();
    }
  } else {
    return none();
  }
}
function current_route2(model) {
  let $ = model.screen;
  if ($ instanceof Login) {
    let $1 = model.pending_screen;
    if ($1 instanceof Some) {
      let screen = $1[0];
      return login_redirect_path(screen);
    } else {
      return format(new Login);
    }
  } else {
    return format(model.screen);
  }
}
function complete_auth_success(model, email) {
  let _block;
  let $ = model.pending_screen;
  if ($ instanceof Some) {
    let target = $[0];
    _block = target;
  } else {
    _block = new Home;
  }
  let screen = _block;
  return new Model(screen, new None, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, true, email, model.auth_email, "", new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
}
function string_is_blank(value2) {
  return trim(value2) === "";
}
function ai_status_for_enabled(enabled) {
  if (enabled) {
    return new AiReady;
  } else {
    return new AiDisabled;
  }
}
function navigate(model, screen) {
  let $ = is_public_screen(screen);
  let $1 = model.signed_in;
  if ($) {
    return new Model(screen, new None, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if ($1) {
    return new Model(screen, new None, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else {
    return new Model(new Login, new Some(screen), model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  }
}
function next_serendipity_index(current2, total) {
  let $ = total < 1;
  if ($) {
    return 0;
  } else {
    let $1 = modulo(current2 + 1, total);
    let next;
    if ($1 instanceof Ok) {
      next = $1[0];
    } else {
      throw makeError("let_assert", FILEPATH2, "byoa", 2297, "next_serendipity_index", "Pattern match failed, no pattern matched the value.", {
        value: $1,
        start: 70911,
        end: 70967,
        pattern_start: 70922,
        pattern_end: 70930
      });
    }
    return next;
  }
}
function apply_requested_route(model, requested_screen, redirect_to) {
  let $ = model.signed_in;
  if ($) {
    if (requested_screen instanceof Landing) {
      return new Model(new Home, new None, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else if (requested_screen instanceof Login) {
      return new Model(new Home, new None, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else if (requested_screen instanceof Signup) {
      return new Model(new Home, new None, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else {
      return new Model(requested_screen, new None, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    }
  } else {
    if (requested_screen instanceof Landing) {
      return new Model(requested_screen, redirect_to, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else if (requested_screen instanceof Login) {
      return new Model(requested_screen, redirect_to, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else if (requested_screen instanceof Signup) {
      return new Model(requested_screen, redirect_to, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else if (requested_screen instanceof NotFound) {
      return new Model(requested_screen, redirect_to, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else {
      return new Model(new Login, new Some(requested_screen), model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    }
  }
}
function update_model(model, msg) {
  let copy = english();
  if (msg instanceof RouteChanged) {
    let path = msg[0];
    let parsed = parse2(path);
    return apply_requested_route(model, parsed.screen, parsed.redirect_to);
  } else if (msg instanceof Navigate) {
    let screen = msg[0];
    return navigate(model, screen);
  } else if (msg instanceof SearchChanged) {
    let query = msg[0];
    return new Model(model.screen, model.pending_screen, query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof ThemeChanged) {
    let theme = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof SkinChanged) {
    let skin = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof TypographyChanged) {
    let typo = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, typo, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof AccentChanged) {
    let accent = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof DensityChanged) {
    let density = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof CycleSerendipity) {
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, next_serendipity_index(model.serendipity_index, length(browseable_cards(model.cards))), model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof FocusTag) {
    let tag = msg[0];
    return new Model(new Graph, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, new Some(tag), model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof ClearFocus) {
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, new None, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof OpenSpaceLibrary) {
    let tag = msg[0];
    return new Model(new Home, model.pending_screen, tag, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, new Some(tag), model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, new None, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof OpenSpaceGraph) {
    let tag = msg[0];
    return new Model(new Graph, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, new Some(tag), model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, new None, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof OpenSpaceDetail) {
    let id = msg[0];
    return navigate(model, new SpaceDetail(id));
  } else if (msg instanceof JumpToGraph) {
    let tag = msg[0];
    return new Model(new Graph, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, new Some(tag), model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, new None, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof AuthEmailChanged) {
    let email = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, email, model.auth_password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof AuthPasswordChanged) {
    let password = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, password, new None, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof SubmitLogin) {
    let $ = authenticate(model.auth_email, model.auth_password, copy.auth_error_blank, copy.auth_error_password);
    if ($ instanceof Ok) {
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, new None, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else {
      let message = $[0];
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new Some(message), model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    }
  } else if (msg instanceof SubmitSignup) {
    let $ = authenticate(model.auth_email, model.auth_password, copy.auth_error_blank, copy.auth_error_password);
    if ($ instanceof Ok) {
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new None, model.api_loading, new None, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else {
      let message = $[0];
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new Some(message), model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    }
  } else if (msg instanceof Logout) {
    return new Model(new Landing, new None, "", model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, new None, false, "", "", "", new None, model.api_loading, new None, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, new None, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof RunCardAction) {
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, new None, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof ReviewApply) {
    let $ = current(model.review_items);
    if ($ instanceof Some) {
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, new None, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else {
      return model;
    }
  } else if (msg instanceof ReviewDismiss) {
    let $ = current(model.review_items);
    if ($ instanceof Some) {
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, new None, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else {
      return model;
    }
  } else if (msg instanceof ReviewProposedChanged) {
    let value2 = msg[0];
    let $ = current(model.review_items);
    if ($ instanceof Some) {
      let item = $[0];
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, update_proposed_value(model.review_items, item.id, value2), model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else {
      return model;
    }
  } else if (msg instanceof ReviewReset) {
    let $ = current(model.review_items);
    if ($ instanceof Some) {
      let item = $[0];
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, update_proposed_value(model.review_items, item.id, item.current_value), model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else {
      return model;
    }
  } else if (msg instanceof GraphMinWeightChanged) {
    let weight = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof GraphRendererChanged) {
    let renderer = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof SelectGraphCard) {
    let id = msg[0];
    let $ = card_by_id2(browseable_cards(model.cards), id);
    if ($ instanceof Some) {
      let card = $[0];
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, new Some(primary_tag(card)), model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, new Some(id), model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else {
      return model;
    }
  } else if (msg instanceof CaptureTitleChanged) {
    let title2 = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, (() => {
      let _record = model.capture_draft;
      return new CaptureDraft(title2, _record.source, _record.blurb, _record.tags, _record.card_type);
    })(), new None, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof CaptureSourceChanged) {
    let source = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, (() => {
      let _record = model.capture_draft;
      return new CaptureDraft(_record.title, source, _record.blurb, _record.tags, _record.card_type);
    })(), new None, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof CaptureBlurbChanged) {
    let blurb = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, (() => {
      let _record = model.capture_draft;
      return new CaptureDraft(_record.title, _record.source, blurb, _record.tags, _record.card_type);
    })(), new None, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof CaptureTagsChanged) {
    let tags = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, (() => {
      let _record = model.capture_draft;
      return new CaptureDraft(_record.title, _record.source, _record.blurb, tags, _record.card_type);
    })(), new None, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof CaptureTypeChanged) {
    let card_type = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, (() => {
      let _record = model.capture_draft;
      return new CaptureDraft(_record.title, _record.source, _record.blurb, _record.tags, card_type);
    })(), model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof SaveCapture) {
    let $ = prepare2(model.cards, model.capture_draft);
    if ($ instanceof Ok) {
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, new None, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, new None, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    } else {
      let message = $[0];
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, new Some(message), model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    }
  } else if (msg instanceof ExportFormatChanged) {
    let format2 = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, format2, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof AiPreferenceLoaded) {
    let enabled = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, enabled, ai_status_for_enabled(enabled), new None);
  } else if (msg instanceof ToggleAiEnabled) {
    let enabled = !model.ai_enabled;
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, enabled, ai_status_for_enabled(enabled), new None);
  } else if (msg instanceof AnalyzeCaptureWithAi) {
    let $ = model.ai_enabled;
    if ($) {
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, new None, model.export_format, model.ai_enabled, new AiAnalyzing, new None);
    } else {
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, new Some(copy.ai_disabled_notice), model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
    }
  } else if (msg instanceof CaptureAiFinished) {
    let suggestion = msg[0];
    let $ = model.capture_draft;
    let title2;
    let source;
    let blurb;
    let tags;
    title2 = $.title;
    source = $.source;
    blurb = $.blurb;
    tags = $.tags;
    let _block;
    let $1 = string_is_blank(title2);
    if ($1) {
      _block = suggestion.title;
    } else {
      _block = title2;
    }
    let next_title = _block;
    let _block$1;
    let $2 = string_is_blank(blurb);
    if ($2) {
      _block$1 = suggestion.blurb;
    } else {
      _block$1 = blurb;
    }
    let next_blurb = _block$1;
    let _block$2;
    let $3 = string_is_blank(tags);
    if ($3) {
      _block$2 = suggestion.tags;
    } else {
      _block$2 = tags;
    }
    let next_tags = _block$2;
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, new CaptureDraft(next_title, source, next_blurb, next_tags, suggestion.card_type), model.capture_error, model.export_format, model.ai_enabled, new AiReady, new Some(copy.ai_note_label + ": " + suggestion.note + " " + copy.review_confidence_label + " " + to_string(suggestion.confidence) + "%"));
  } else if (msg instanceof CaptureAiFailed) {
    let message = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, new AiError(message), new None);
  } else if (msg instanceof RewriteReviewWithAi) {
    let $ = model.ai_enabled;
    if ($) {
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, new AiAnalyzing, new None);
    } else {
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, new AiError(copy.ai_disabled_notice), model.ai_note);
    }
  } else if (msg instanceof ReviewAiFinished) {
    let suggestion = msg[0];
    let $ = current(model.review_items);
    if ($ instanceof Some) {
      let item = $[0];
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, replace_suggestion(model.review_items, item.id, suggestion.proposed_value, suggestion.confidence, suggestion.critique), model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, new AiReady, new Some(copy.ai_note_label + ": " + suggestion.critique));
    } else {
      return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, new AiReady, model.ai_note);
    }
  } else if (msg instanceof ReviewAiFailed) {
    let message = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, new AiError(message), new None);
  } else if (msg instanceof ApiBootLoaded) {
    let payload = msg[0];
    let cards2;
    let links2;
    let spaces2;
    let review_items2;
    cards2 = payload.cards;
    links2 = payload.links;
    spaces2 = payload.spaces;
    review_items2 = payload.review_items;
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, false, new None, cards2, links2, spaces2, review_items2, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof ApiBootFailed) {
    let message = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, false, new Some(message), model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof AuthSucceeded) {
    let email = msg[0];
    return complete_auth_success(model, email);
  } else if (msg instanceof AuthFailed) {
    let message = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, new Some(message), model.api_loading, model.api_error, model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof CapturePersisted) {
    let card = msg[0];
    return new Model(new Home, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, model.api_error, insert4(model.cards, card), model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, new_draft(), new None, model.export_format, model.ai_enabled, model.ai_status, new None);
  } else if (msg instanceof CardActionPersisted) {
    let id = msg[0];
    let action = msg[1];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, new None, apply_action(model.cards, id, action), model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof ReviewApplied) {
    let id = msg[0];
    let $ = apply(model.cards, model.review_items, id);
    let next_cards;
    let next_items;
    next_cards = $[0];
    next_items = $[1];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, new None, next_cards, model.links, model.spaces, next_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else if (msg instanceof ReviewDismissed) {
    let id = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, new None, model.cards, model.links, model.spaces, dismiss(model.review_items, id), model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  } else {
    let message = msg[0];
    return new Model(model.screen, model.pending_screen, model.query, model.theme, model.skin, model.typography, model.accent, model.density, model.serendipity_index, model.focus_tag, model.signed_in, model.user_email, model.auth_email, model.auth_password, model.auth_error, model.api_loading, new Some(message), model.cards, model.links, model.spaces, model.review_items, model.graph_min_weight, model.graph_renderer, model.selected_graph_card_id, model.capture_draft, model.capture_error, model.export_format, model.ai_enabled, model.ai_status, model.ai_note);
  }
}
function update2(model, msg) {
  let next = update_model(model, msg);
  let next_route = current_route2(next);
  let _block;
  if (msg instanceof RouteChanged) {
    let path = msg[0];
    let $ = next_route !== canonical(path);
    if ($) {
      _block = sync(next_route);
    } else {
      _block = none();
    }
  } else {
    let $ = next_route !== current_route2(model);
    if ($) {
      _block = sync(next_route);
    } else {
      _block = none();
    }
  }
  let route_effect = _block;
  return [
    next,
    batch(toList([route_effect, ai_effect(model, msg), api_effect(model, msg)]))
  ];
}
function init_model(start_path) {
  let base = new Model(new Landing, new None, "", new Default, new SkinDefault, new Editorial, new Cobalt, new Cozy, 0, new None, false, "", "", "", new None, true, new None, cards(), links(), spaces(), review_items(), 1, new Constellation, new None, new_draft(), new None, new JsonExport, false, new AiDisabled, new None);
  let parsed = parse2(start_path);
  return apply_requested_route(base, parsed.screen, parsed.redirect_to);
}
function init(start_path) {
  let model = init_model(start_path);
  return [
    model,
    batch(toList([
      sync(current_route2(model)),
      listen2((var0) => {
        return new RouteChanged(var0);
      }),
      load_enabled((var0) => {
        return new AiPreferenceLoaded(var0);
      }),
      load_boot((var0) => {
        return new ApiBootLoaded(var0);
      }, (var0) => {
        return new ApiBootFailed(var0);
      })
    ]))
  ];
}
function main() {
  let app = application(init, update2, view2);
  let $ = start4(app, "#app", current_route());
  if (!($ instanceof Ok)) {
    throw makeError("let_assert", FILEPATH2, "byoa", 135, "main", "Pattern match failed, no pattern matched the value.", {
      value: $,
      start: 3884,
      end: 3953,
      pattern_start: 3895,
      pattern_end: 3900
    });
  }
  return;
}

// .lustre/build/byoa.dev.mjs
main();
