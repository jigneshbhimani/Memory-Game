import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type CardType = {
  id: number;
  pokemonId: number;
  matched: boolean;
};

type GameState = {
  deck: CardType[];
  openCards: number[];
  moves: number;
  timeLeft: number;
  showPopup: boolean;
};

const generatePokemonIds = () => {
  const set = new Set<number>();
  while (set.size < 8) set.add(Math.floor(Math.random() * 800) + 1);
  return [...set];
};

const generateDeck = () => {
  const ids = generatePokemonIds();
  let deck: CardType[] = [];
  let cid = 1;

  ids.forEach((id) => {
    deck.push({ id: cid++, pokemonId: id, matched: false });
    deck.push({ id: cid++, pokemonId: id, matched: false });
  });

  return deck.sort(() => Math.random() - 0.5);
};

const initialState: GameState = {
  deck: generateDeck(),
  openCards: [],
  moves: 0,
  timeLeft: 5 * 60,
  showPopup: false,
};

export const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    tick: (state) => {
      if (state.timeLeft > 0) {
        state.timeLeft -= 1;
      } else {
        state.showPopup = true;
      }
    },

    flipCard: (state, action: PayloadAction<number>) => {
      const index = action.payload;

      if (
        state.openCards.length === 2 ||
        state.openCards.includes(index) ||
        state.deck[index].matched
      ) {
        return;
      }
      if (state.openCards.length === 1) state.moves++;

      state.openCards.push(index);
    },

    checkMath: (state) => {
      if (state.openCards.length === 2) {
        const [a, b] = state.openCards;
        if (state.deck[a].pokemonId === state.deck[b].pokemonId) {
          state.deck[a].matched = true;
          state.deck[b].matched = true;
        }
        state.openCards = [];
      }
    },

    resetGame: (state) => {
      state.deck = generateDeck();
      state.openCards = [];
      state.moves = 0;
      state.timeLeft = 5 * 60;
      state.showPopup = false;
    },
  },
});

export const { tick, resetGame, checkMath, flipCard } = gameSlice.actions;
export default gameSlice.reducer;
