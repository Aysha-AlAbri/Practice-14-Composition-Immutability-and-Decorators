// Task 1: composition-logger
// A class can receive another object and use it. This is composition.
//
// - Logger has a method log(text) that prints: LOG: text
// - OrderService receives a Logger in the constructor (private).
// - create(id) logs the text "Order <id> created". It also counts the orders.
// - The getter count returns the number of orders.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// LOG: Order 1 created
// LOG: Order 2 created
// 2

// Write the classes Logger and OrderService here.
class Logger{
    log(text: string) {
        console.log(`LOG: ${text}`)
    }
}
class OrderService{
    private _count = 0;
    constructor(private logger: Logger) { }
    create(id: number) {
        this._count++;
        this.logger.log(`Order ${id} created`);
    }
    get count() {
        return this._count;
    }
}

const orders = new OrderService(new Logger());

orders.create(1);
orders.create(2);
console.log(orders.count);
