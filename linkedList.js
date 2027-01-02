class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

export class LinkedList {
  constructor() {
    this._head = null;
    this._tail = null;
    // using this because is faster in the long run
    this._size = 0;
  }

  append(value) {
    const node = new Node(value);

    // If the list was empty set both HEAD and TAIL
    // equal to the new node
    if (this._size <= 0) {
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

    // If the list was empty set both HEAD and TAIL
    // equal to the new node
    if (this._size <= 0) {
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

  // Iteration variant
  //   sizeIter() {
  //     if (this._head === null) {
  //       return 0;
  //     }
  //     let node = this._head;
  //     let count = 1;
  //     while (node.nextNode) {
  //       count++;
  //       node = node.nextNode;
  //     }
  //     return count;
  //   }

  // Recursion variant of size()
  //   sizeRec(node = this._head) {
  //     if (node === null) {
  //       return 0;
  //     }
  //     return 1 + this.sizeRec(node.nextNode);
  //   }

  //   head() {
  //     if (this._head === null) {
  //       return undefined;
  //     } else {
  //       return this._head.value;
  //     }
  //   }

  head() {
    if (this._size <= 0) {
      return undefined;
    } else {
      return this._head.value;
    }
  }

  tail() {
    if (this._size <= 0) {
      return undefined;
    } else {
      return this._tail.value;
    }
  }

  at(index) {
    if (this._size <= 0 || this._size - 1 < index || index < 0) {
      return undefined;
    }
    let current = this._head;
    let counter = 0;
    // Loop until we find that index
    while (counter < index) {
      counter++;
      current = current.nextNode;
    }
    return current.value;
  }

  shift() {
    if (this._size <= 0) {
      return undefined;
    }
    const value = this._head.value;

    // If the list has only 1 items, just
    // Set both HEAD and TAIL to null
    if (this._size === 1) {
      this._head = null;
      this._tail = null;
    } else {
      this._head = this._head.nextNode;
    }
    this._size--;
    return value;
  }

  pop() {
    if (this._size <= 0) return undefined;
    const value = this._tail.value;

    // If the list has only 1 items, just
    // Set both HEAD and TAIL to null
    if (this._size === 1) {
      this._head = null;
      this._tail = null;
    } else {
      // Find second last node and store in temp
      let temp = this._head;
      while (temp.nextNode.nextNode) {
        temp = temp.nextNode;
      }
      // Second last node becomes the tail
      this._tail = temp;
      // It points to null now
      this._tail.nextNode = null;
    }
    this._size--;
    return value;
  }

  // Refactored to use the new findIndex()
  contains(value) {
    return this.findIndex(value) === -1 ? false : true;
  }

  // Refactored this so it can also receive
  // a callback (used for HashMap)
  findIndex(target) {
    if (this._size <= 0) return -1;

    let current = this._head;
    let counter = 0;

    // Evaluates to callback or value
    const isCallback = typeof target === "function" ? true : false;

    while (current) {
      // Simplify the loop (dynamically picks the right
      // flow evaluated above)
      // isMatch is either a callback (that returns true of false)
      // or a simple equality check
      const isMatch = isCallback
        ? target(current.value, counter)
        : current.value === target;
      if (isMatch) {
        return counter;
      } else {
        current = current.nextNode;
        counter++;
      }
    }
    return -1;
  }

  // Reworked this to print objects as well
  toString() {
    if (this._size <= 0) return "";
    let current = this._head;
    let result = "";
    while (current) {
      // Added support for {key: value} printing
      if (typeof current.value === "object" && current.value !== null) {
        result += "( ";
        result += Object.entries(current.value)
          .map(([key, value]) => `${key}: ${value}`)
          .join(", ");
        result += " )  -> ";
      } else {
        result += `( ${current.value} ) -> `;
      }
      current = current.nextNode;
    }
    result += "null";
    return result;
  }

  insertAt(index, ...values) {
    // Throw error if index is greater than size
    // e.g. index 3, size is 2 (valid indexes: 0, 1, 2)
    if (index > this._size || index < 0) {
      throw new RangeError(
        `The index is too big (last valid list index is <list-size>: ${this._size}) or the index is negative.`,
      );
    }

    // If the index is equal to the list size, append
    if (index === this._size) {
      for (const value of values) {
        // Auto increments _size
        this.append(value);
      }
      return;
    }

    // If index is zero, prepend
    if (index === 0) {
      // Reverse loop so that adding 10, 11 to 1,2
      // will become 10, 11, 1, 2
      for (let i = values.length - 1; i >= 0; i--) {
        // Auto increments _size
        this.prepend(values[i]);
      }
      return;
    }

    // Find starting node and the next one, because
    // this will be the interval where we add nodes
    let startNode = this._head;
    let counter = 0;
    while (index - 1 > counter) {
      startNode = startNode.nextNode;
      counter++;
    }
    const endNode = startNode.nextNode;

    for (let i = 0; i < values.length; i++) {
      const node = new Node(values[i]);
      // Place node between the start and the end
      startNode.nextNode = node;
      node.nextNode = endNode;
      // New start node is the node we created
      startNode = node;
      this._size++;
    }
  }

  replaceAt(index, value) {
    if (index >= this._size || index < 0) {
      throw new RangeError(
        `The index is too big (last valid index is <list-size - 1>: ${this._size - 1}) or the index is negative.`,
      );
    }

    let targetNode = this._head;
    let counter = 0;
    while (counter < index) {
      targetNode = targetNode.nextNode;
      counter++;
    }

    targetNode.value = value;
  }

  removeAt(index) {
    if (index >= this._size || index < 0) {
      throw new RangeError(
        `The index is too big (last valid index is <list-size - 1>: ${this._size - 1}) or the index is negative.`,
      );
    }

    // Same as I did for the insertAt()
    if (index === 0) {
      this.shift();
      return;
    }

    if (index === this._size - 1) {
      this.pop();
      return;
    }

    let nodeBefore = this._head;
    let counter = 0;
    while (counter < index - 1) {
      nodeBefore = nodeBefore.nextNode;
      counter++;
    }
    // The node between nodeBefore and nodeAfter is
    // the one that we'll delete
    // e.g. removeAt(1) for 1->2->3: 1 = nodeBefore
    // 2=node to delete, 3 = nodeAfter
    const nodeAfter = nodeBefore.nextNode.nextNode;

    // Store the value for the node to be deleted
    const value = nodeBefore.nextNode.value;

    // Unlink the node to be deleted by linking
    // nodeBefore to nodeAfter
    nodeBefore.nextNode = nodeAfter;
    this._size--;

    return value;
  }
}
