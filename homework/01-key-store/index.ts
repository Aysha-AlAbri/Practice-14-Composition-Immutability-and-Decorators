// Task 1: key-store
// The service does not care where the data is saved.
//
// - MemoryStore implements KeyStore with a private Map.
// - LoggingStore also implements KeyStore. It receives another KeyStore, prints "save <key>" in set, and passes the work to it.
// - Settings receives a KeyStore. setTheme(theme) saves it under "theme". The getter theme returns it, or "light" when nothing is saved.
// - A Map is made with new Map<string, string>(). It has set(key, value) and get(key).
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// light
// save theme
// dark

interface KeyStore {
  set(key: string, value: string): void;
  get(key: string): string | undefined;
}

// Write the classes MemoryStore, LoggingStore and Settings here.
class MemoryStore implements KeyStore {
  private data = new Map<string, string>();

  set(key: string, value: string): void {
    this.data.set(key, value);
  }

  get(key: string): string | undefined {
    return this.data.get(key);
  }
}
class LoggingStore implements KeyStore {
  constructor(private store: KeyStore) { }

  set(key: string, value: string): void {
    console.log(`save ${key}`);
    this.store.set(key, value);
  }

  get(key: string): string | undefined {
    return this.store.get(key);
  }
}
class Settings {
  constructor(private store: KeyStore) { }

  setTheme(theme: string): void {
    this.store.set("theme", theme);
  }

  get theme(): string {
    return this.store.get("theme") ?? "light";
  }
}

const settings = new Settings(new LoggingStore(new MemoryStore()));

console.log(settings.theme);
settings.setTheme("dark");
console.log(settings.theme);
