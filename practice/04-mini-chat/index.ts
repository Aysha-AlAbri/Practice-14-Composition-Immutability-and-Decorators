// Task 4: mini-chat
// Put composition, an interface and private data together.
//
// - PlainFormatter returns: Ana: hi
// - LoudFormatter returns the text in big letters: IRA: WAIT
// - Chat receives a Formatter in the constructor (private) and keeps a private list of messages.
// - send(author, text) formats the message and saves it.
// - history() returns all messages joined with " | ". The getter count returns their number.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// Ana: hi | Max: hello
// IRA: WAIT
// 2

interface Formatter {
  format(author: string, text: string): string;
}

// Write the classes PlainFormatter, LoudFormatter and Chat here.
class PlainFormatter implements Formatter{
   format(author: string, text: string): string {
     return `${author}: ${text}`;
   }
} 
class LoudFormatter implements Formatter {
  format(author: string, text: string): string {
    return `${author}: ${text}`.toUpperCase();
  }
}
  class Chat {
    private _history: string[] = [];

    constructor(private formatter: Formatter) { }

    send(author: string, text: string): void {
      this._history.push(this.formatter.format(author, text));
    }

    history(): string {
      return this._history.join(" | ");
    }

    get count(): number {
      return this._history.length;
    }
  }


const plain = new Chat(new PlainFormatter());
const loud = new Chat(new LoudFormatter());

plain.send("Ana", "hi");
plain.send("Max", "hello");
loud.send("Ira", "wait");

console.log(plain.history());
console.log(loud.history());
console.log(plain.count);
