import { Team, Player, Game, Quote } from './types';

export const TEAMS: Team[] = [
  {
    id: 'lal',
    name: 'Lakers',
    city: 'Los Angeles',
    logo: 'https://picsum.photos/seed/lakers/200/200',
    conference: 'Western',
    division: 'Pacific',
    stats: { wins: 47, losses: 35, rank: 8 },
    history: 'The Los Angeles Lakers are an American professional basketball team based in Los Angeles. The Lakers compete in the National Basketball Association (NBA) as a member of the league\'s Western Conference Pacific Division.',
    legendaryPlayers: ['Kobe Bryant', 'Magic Johnson', 'Kareem Abdul-Jabbar', 'Shaquille O\'Neal', 'LeBron James']
  },
  {
    id: 'gsw',
    name: 'Warriors',
    city: 'Golden State',
    logo: 'https://picsum.photos/seed/warriors/200/200',
    conference: 'Western',
    division: 'Pacific',
    stats: { wins: 46, losses: 36, rank: 10 },
    history: 'The Golden State Warriors are an American professional basketball team based in San Francisco. The Warriors compete in the National Basketball Association (NBA) as a member of the league\'s Western Conference Pacific Division.',
    legendaryPlayers: ['Stephen Curry', 'Wilt Chamberlain', 'Rick Barry', 'Chris Mullin']
  },
  {
    id: 'bos',
    name: 'Celtics',
    city: 'Boston',
    logo: 'https://picsum.photos/seed/celtics/200/200',
    conference: 'Eastern',
    division: 'Atlantic',
    stats: { wins: 64, losses: 18, rank: 1 },
    history: 'The Boston Celtics are an American professional basketball team based in Boston. The Celtics compete in the National Basketball Association (NBA) as a member of the league\'s Eastern Conference Atlantic Division.',
    legendaryPlayers: ['Bill Russell', 'Larry Bird', 'Paul Pierce', 'Kevin Garnett']
  },
  {
    id: 'chi',
    name: 'Bulls',
    city: 'Chicago',
    logo: 'https://picsum.photos/seed/bulls/200/200',
    conference: 'Eastern',
    division: 'Central',
    stats: { wins: 39, losses: 43, rank: 9 },
    history: 'The Chicago Bulls are an American professional basketball team based in Chicago. The Bulls compete in the National Basketball Association (NBA) as a member of the league\'s Eastern Conference Central Division.',
    legendaryPlayers: ['Michael Jordan', 'Scottie Pippen', 'Derrick Rose']
  }
];

export const PLAYERS: Player[] = [
  {
    id: 'kobe',
    name: 'Kobe Bryant',
    teamId: 'lal',
    number: 24,
    position: 'Shooting Guard',
    stats: { points: 25.0, rebounds: 5.2, assists: 4.7 },
    image: 'https://picsum.photos/seed/kobe/400/600'
  },
  {
    id: 'lebron',
    name: 'LeBron James',
    teamId: 'lal',
    number: 23,
    position: 'Small Forward',
    stats: { points: 25.7, rebounds: 7.3, assists: 8.3 },
    image: 'https://picsum.photos/seed/lebron/400/600'
  },
  {
    id: 'curry',
    name: 'Stephen Curry',
    teamId: 'gsw',
    number: 30,
    position: 'Point Guard',
    stats: { points: 26.4, rebounds: 4.5, assists: 5.1 },
    image: 'https://picsum.photos/seed/curry/400/600'
  }
];

export const GAMES: Game[] = [
  {
    id: 'g1',
    homeTeamId: 'lal',
    awayTeamId: 'gsw',
    date: '2026-04-01',
    time: '20:00',
    status: 'Upcoming'
  },
  {
    id: 'g2',
    homeTeamId: 'bos',
    awayTeamId: 'chi',
    date: '2026-04-01',
    time: '19:00',
    status: 'Upcoming'
  }
];

export const QUOTES: Quote[] = [
  { text: "Mamba Mentality is all about focusing on the process and trusting in the hard work when it matters most.", author: "Kobe Bryant" },
  { text: "The most important thing is to try and inspire people so that they can be great in whatever they want to do.", author: "Kobe Bryant" },
  { text: "Rest at the end, not in the middle.", author: "Kobe Bryant" },
  { text: "If you're afraid to fail, then you're probably going to fail.", author: "Kobe Bryant" }
];
