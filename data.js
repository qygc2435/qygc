const drivers = [
    {
        id: 1,
        number: 1,
        name: 'Max Verstappen',
        team: 'Red Bull Racing',
        emoji: '🏎️',
        wins: 15,
        podiums: 18,
        points: 403
    },
    {
        id: 2,
        number: 81,
        name: 'Lando Norris',
        team: 'McLaren',
        emoji: '🏎️',
        wins: 3,
        podiums: 12,
        points: 340
    },
    {
        id: 3,
        number: 44,
        name: 'Lewis Hamilton',
        team: 'Mercedes',
        emoji: '🏎️',
        wins: 5,
        podiums: 15,
        points: 280
    },
    {
        id: 4,
        number: 63,
        name: 'George Russell',
        team: 'Mercedes',
        emoji: '🏎️',
        wins: 0,
        podiums: 8,
        points: 245
    },
    {
        id: 5,
        number: 10,
        name: 'Carlos Sainz',
        team: 'Ferrari',
        emoji: '🏎️',
        wins: 2,
        podiums: 11,
        points: 210
    },
    {
        id: 6,
        number: 16,
        name: 'Charles Leclerc',
        team: 'Ferrari',
        emoji: '🏎️',
        wins: 1,
        podiums: 9,
        points: 195
    }
];

const driverStandings = [
    { position: 1, driver: 'Max Verstappen', constructor: 'Red Bull Racing', points: 403 },
    { position: 2, driver: 'Lando Norris', constructor: 'McLaren', points: 340 },
    { position: 3, driver: 'Lewis Hamilton', constructor: 'Mercedes', points: 280 },
    { position: 4, driver: 'George Russell', constructor: 'Mercedes', points: 245 },
    { position: 5, driver: 'Carlos Sainz', constructor: 'Ferrari', points: 210 },
    { position: 6, driver: 'Charles Leclerc', constructor: 'Ferrari', points: 195 },
    { position: 7, driver: 'Oscar Piastri', constructor: 'McLaren', points: 187 },
    { position: 8, driver: 'Yuki Tsunoda', constructor: 'AlphaTauri', points: 142 },
    { position: 9, driver: 'Fernando Alonso', constructor: 'Aston Martin', points: 131 },
    { position: 10, driver: 'Lance Stroll', constructor: 'Aston Martin', points: 78 }
];

const constructorStandings = [
    { position: 1, constructor: 'Red Bull Racing', points: 575 },
    { position: 2, constructor: 'McLaren', points: 527 },
    { position: 3, constructor: 'Mercedes', points: 525 },
    { position: 4, constructor: 'Ferrari', points: 405 },
    { position: 5, constructor: 'Aston Martin', points: 209 },
    { position: 6, constructor: 'AlphaTauri', points: 177 },
    { position: 7, constructor: 'Haas F1 Team', points: 62 },
    { position: 8, constructor: 'Alpine F1 Team', points: 45 },
    { position: 9, constructor: 'Williams', points: 36 },
    { position: 10, constructor: 'Kick Sauber', points: 12 }
];

const schedule = [
    {
        round: 1,
        circuit: 'Bahrain Grand Prix',
        country: 'Bahrain',
        venue: 'Sakhir',
        date: '2024-03-02',
        status: 'completed'
    },
    {
        round: 2,
        circuit: 'Saudi Arabian Grand Prix',
        country: 'Saudi Arabia',
        venue: 'Jeddah',
        date: '2024-03-09',
        status: 'completed'
    },
    {
        round: 3,
        circuit: 'Australian Grand Prix',
        country: 'Australia',
        venue: 'Melbourne',
        date: '2024-03-24',
        status: 'completed'
    },
    {
        round: 4,
        circuit: 'Japanese Grand Prix',
        country: 'Japan',
        venue: 'Suzuka',
        date: '2024-04-07',
        status: 'completed'
    },
    {
        round: 5,
        circuit: 'Chinese Grand Prix',
        country: 'China',
        venue: 'Shanghai',
        date: '2024-04-21',
        status: 'completed'
    },
    {
        round: 6,
        circuit: 'Miami Grand Prix',
        country: 'United States',
        venue: 'Miami',
        date: '2024-05-05',
        status: 'upcoming'
    },
    {
        round: 7,
        circuit: 'Monaco Grand Prix',
        country: 'Monaco',
        venue: 'Monte Carlo',
        date: '2024-05-26',
        status: 'upcoming'
    },
    {
        round: 8,
        circuit: 'Canadian Grand Prix',
        country: 'Canada',
        venue: 'Montreal',
        date: '2024-06-09',
        status: 'upcoming'
    },
    {
        round: 9,
        circuit: 'Spanish Grand Prix',
        country: 'Spain',
        venue: 'Barcelona',
        date: '2024-06-23',
        status: 'upcoming'
    },
    {
        round: 10,
        circuit: 'Austrian Grand Prix',
        country: 'Austria',
        venue: 'Spielberg',
        date: '2024-07-07',
        status: 'upcoming'
    },
    {
        round: 11,
        circuit: 'British Grand Prix',
        country: 'United Kingdom',
        venue: 'Silverstone',
        date: '2024-07-07',
        status: 'upcoming'
    },
    {
        round: 12,
        circuit: 'Hungarian Grand Prix',
        country: 'Hungary',
        venue: 'Budapest',
        date: '2024-08-04',
        status: 'upcoming'
    }
];
