/** OMP's glyph table, whose `symbol` reads a private field. */
class Symbols {
  readonly spinnerFrames = ["-"];

  symbol(key: string): string {
    return this.#glyph(key);
  }

  #glyph(key: string): string {
    return key;
  }
}

/** A host theme that writes its styling calls into the output. */
export const theme = {
  fg: (color: string, text: string): string => `${color}(${text})`,
  symbols: new Symbols(),
};
