export type GameType = 'draw-and-guess' | 'mafia';

export type Player = {
  id: string;
  name: string;
  avatar: string;
  score: number;
  connected: boolean;
};

export type RoomState = {
  code: string;
  tvCode: string;
  game: GameType;
  hostId: string;
  phase: 'lobby' | 'word_select' | 'drawing' | 'round_end' | 'match_end' | 'role_reveal' | 'night' | 'night_reveal' | 'discuss' | 'vote' | 'verdict';
  players: Player[];
  createdAt: number;
};
