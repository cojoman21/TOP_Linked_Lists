import { LinkedList } from "./linkedList.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());

console.log(`append("duck")`);
list.append("duck");
console.log(list.toString());

console.log(`insertAt(2, "horse", "rat")`);
list.insertAt(2, "horse", "rat");
console.log(list.toString());

console.log(`pop()`);
list.pop();
console.log(list.toString());

console.log(`shift()`);
list.shift();
console.log(list.toString());
