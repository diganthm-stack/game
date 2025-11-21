export enum GameMode {
  SQUAT = 'SQUAT',
  ARM_RAISE = 'ARM_RAISE',
  LUNGE = 'LUNGE'
}

export enum GameState {
  MENU = 'MENU',
  TUTORIAL = 'TUTORIAL',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER'
}

export enum Difficulty {
  EASY = 'EASY',
  MEDIUM = 'MEDIUM',
  HARD = 'HARD'
}

export interface Point {
  x: number;
  y: number;
  visibility?: number;
}

export interface GameStats {
  score: number;
  highScore: number;
  calories: number;
}