export interface Team {
  id: string;
  name: string;
  city: string;
  logo: string;
  conference: 'Eastern' | 'Western';
  division: string;
  stats: {
    wins: number;
    losses: number;
    rank: number;
  };
  history: string;
  legendaryPlayers: string[];
}

export interface Player {
  id: string;
  name: string;
  teamId: string;
  number: number;
  position: string;
  stats: {
    points: number;
    rebounds: number;
    assists: number;
  };
  image: string;
}

export interface Game {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  date: string;
  time: string;
  status: 'Upcoming' | 'Live' | 'Final';
  score?: {
    home: number;
    away: number;
  };
}

export interface Quote {
  text: string;
  author: string;
}
