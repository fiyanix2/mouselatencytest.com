export interface Game {
  id: string;
  name: string;
  /** Degrees of yaw per mouse count at in-game sensitivity 1. */
  yaw: number;
  /** How the sensitivity setting appears in the game's menu. */
  hint: string;
  short: string;
}

// Yaw values are community-maintained constants (degrees per count at sensitivity 1).
// Only games with a single, stable hipfire scale are listed. Games that apply extra
// sight or mode multipliers are left out on purpose so the numbers stay honest.
export const games: Game[] = [
  {
    id: 'valorant',
    name: 'Valorant',
    yaw: 0.07,
    hint: 'Use the in-game sensitivity value, for example 0.35.',
    short: 'Valorant',
  },
  {
    id: 'cs2',
    name: 'CS2 / CS:GO',
    yaw: 0.022,
    hint: 'Use the in-game sensitivity value, for example 1.0.',
    short: 'CS2',
  },
  {
    id: 'apex',
    name: 'Apex Legends',
    yaw: 0.022,
    hint: 'Use the mouse/hipfire sensitivity, for example 1.5.',
    short: 'Apex',
  },
  {
    id: 'overwatch2',
    name: 'Overwatch 2',
    yaw: 0.0066,
    hint: 'Use the sensitivity shown in controls, for example 4.0.',
    short: 'Overwatch 2',
  },
  {
    id: 'tf2',
    name: 'Team Fortress 2',
    yaw: 0.022,
    hint: 'Use the in-game sensitivity value, for example 1.5.',
    short: 'TF2',
  },
  {
    id: 'quake',
    name: 'Quake Champions',
    yaw: 0.022,
    hint: 'Use the in-game sensitivity value, for example 1.2.',
    short: 'Quake',
  },
];

export const gameById = (id: string) => games.find((g) => g.id === id) ?? games[0];

/** Centimetres of mouse travel for one full 360-degree turn. */
export const cmPer360 = (dpi: number, sens: number, yaw: number) =>
  360 / (dpi * sens * yaw);

/** Degrees turned per inch of mouse travel. */
export const degPerInch = (dpi: number, sens: number, yaw: number) => dpi * sens * yaw;
