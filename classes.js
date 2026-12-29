class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

class LinkedList {
  constructor() {
    this._head = null;
    this._tail = null;
    // using this because is faster in the long run
    this._size = 0;
  }

  append(value) {
    const node = new Node(value);
    if (this._head === null) {
      this._head = node;
      this._tail = node;
    } else {
      // set previous _tail to point to the new _tail
      this._tail.nextNode = node;
      // set _tail to be the new node
      this._tail = node;
    }
    this._size++;
  }
  prepend(value) {
    // node.nextNode = this._head already
    const node = new Node(value, this._head);
    if (this._head === null) {
      this._head = node;
      this._tail = node;
    } else {
      // so here this._head.nextNode is already set correctly
      this._head = node;
    }
    this._size++;
  }

  // using the class property
  size() {
    return this._size;
  }

  // while loop
  sizeIter() {
    if (this._head === null) {
      return 0;
    }
    let node = this._head;
    let count = 1;
    while (node.nextNode) {
      count++;
      node = node.nextNode;
    }
    return count;
  }

  // Recursion variant of size()
  sizeRec(node = this._head) {
    if (node === null) {
      return 0;
    }
    return 1 + this.size(node.nextNode);
  }

  head() {
    if (this._head === null) {
      return undefined;
    } else {
      return this._head.value;
    }
  }

  tail() {
    if (this._head === null) {
      return undefined;
    } else {
      return this._tail.value;
    }
  }

  at(index) {
    if (this._size <= 0 || this._size - 1 < index || index < 0) {
      return undefined;
    }
    let curNode = this._head;
    let counter = 0;
    while (counter < index) {
      counter++;
      curNode = curNode.nextNode;
    }
    return curNode.value;
  }
}
