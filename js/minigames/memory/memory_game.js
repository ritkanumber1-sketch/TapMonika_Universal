// TapMonika Pro v16: Cat Memory Game
window.TapMonikaMemoryGame = {
  cats: ['images/monika_01.jpg', 'images/sarabi_01.jpg', 'images/simba_01.jpg', 'images/fortuna_01.jpg'],
  createDeck() {
    const deck = [...this.cats, ...this.cats];
    return deck.sort(() => Math.random() - 0.5);
  }
};
