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

console.log(list.contains("duck"));
list.append({ key: "test", value: "value" });

console.log(list.toString());

console.log(list.at(list.findIndex((item) => item.key === "test")));
console.log(list.at(list.findIndex((item) => item.value === "value")));

console.log(list.contains((item) => item.key === "test"));
list.replaceAt(
  list.findIndex((item) => item.key === "test"),
  {
    key: "test",
    value: "value2",
  },
);

console.log(list.at(list.findIndex((item) => item.key === "test")));

console.log(list.toString());
