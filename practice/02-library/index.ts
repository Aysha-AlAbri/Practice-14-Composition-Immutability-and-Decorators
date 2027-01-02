// Task 2: library
// One class keeps the data, another class has the rules.
//
// - BookStore has a private array of books. It has add(book), find(title) and all().
// - Library receives a BookStore in the constructor (private).
// - Library has add(title). It saves a book that is not borrowed.
// - borrow(title) returns true when the book exists and is free, and marks it borrowed. In other cases it returns false.
// - available() returns the titles of the free books.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// true
// false
// false
// Emma

interface Book {
  title: string;
  borrowed: boolean;
}

// Write the classes BookStore and Library here.
class BookStore {
  private books: Book[] = [];

  add(book: Book): void {
    this.books.push(book);
  }

  find(title: string): Book | undefined {
    return this.books.find(book => book.title === title);
  }

  all(): Book[] {
    return this.books;
  }
}

class Library {
  constructor(private store: BookStore) { }

  add(title: string): void {
    this.store.add({
      title: title,
      borrowed: false
    });
  }

  borrow(title: string): boolean {
    const book = this.store.find(title);

    if (!book || book.borrowed) {
      return false;
    }

    book.borrowed = true;
    return true;
  }

  available(): string[] {
    return this.store
      .all()
      .filter(book => !book.borrowed)
      .map(book => book.title);
  }
}

const library = new Library(new BookStore());

library.add("Dune");
library.add("Emma");

console.log(library.borrow("Dune"));
console.log(library.borrow("Dune"));
console.log(library.borrow("Ulysses"));
console.log(library.available().join(", "));
