// Task 6: immutable-basket
// A class that replaces its data and never changes it.
//
// - items is a public field of type Item[] that starts empty.
// - add(title, price) adds a item with count 1. When the title is already there, its count grows by 1.
// - Every add puts a NEW array in items. A changed item is a NEW object.
// - The getter total returns price times count of all items. Do not use push or splice.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 1 1
// 2 2
// 16

interface Item {
  title: string;
  price: number;
  count: number;
}

// Write the class Basket here. Do not change old arrays or objects: make new ones.
class Basket {
  public items: Item[] = [];

  add(title: string, price: number) {
    const itemExists = this.items.find((i) => i.title === title);
    if (itemExists) {
      this.items = this.items.map((i) => i.title == title ? { ...itemExists, count: itemExists.count + 1 } : i);
    } else {
      this.items = [...this.items, { title, price, count: 1 }];
    }
  }
  get total(): number{
    return this.items.reduce((sum, i) => sum + i.price * i.count, 0);
  }
}

const basket = new Basket();
basket.add("Pen", 2);
const before = basket.items;

basket.add("Book", 12);
basket.add("Pen", 2);

console.log(before.length, before[0].count);
console.log(basket.items.length, basket.items[0].count);
console.log(basket.total);
