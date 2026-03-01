require('dotenv').config();
const mongoose = require('mongoose');
const Game = require('./models/gameModel');
const Player = require('./models/playerModel');
const Developer = require('./models/developerModel');
const Collaboration = require('./models/collaborationModel');

async function seed() {
  try {
    await mongoose.connect(process.env.MongoDB_URI);
    console.log('Connected to MongoDB for seeding');

    await Game.deleteMany({});
    await Player.deleteMany({});
    await Developer.deleteMany({});
    await Collaboration.deleteMany({});

    const games = await Game.insertMany([
      { title: 'Dragon Quest', genre: 'RPG', rating: 8.5, multiplayer: false },
      { title: 'Call of Duty', genre: 'FPS', rating: 9, multiplayer: true },
      { title: 'Tetris Ultimate', genre: 'Puzzle', rating: 7.5, multiplayer: true },
      { title: 'Civilization VI', genre: 'Strategy', rating: 8.8, multiplayer: true },
      { title: 'The Sims 4', genre: 'Simulation', rating: 8.2, multiplayer: false },
      { title: 'Elden Ring', genre: 'RPG', rating: 9.5, multiplayer: true },
    ]);

    const players = await Player.insertMany([
      { name: 'Alice Chen', email: 'alice@example.com', age: 25, membershipLevel: 'elite', active: true },
      { name: 'Bob Smith', email: 'bob@example.com', age: 30, membershipLevel: 'premium', active: true },
      { name: 'Carol Davis', email: 'carol@example.com', age: 22, membershipLevel: 'premium', active: true },
      { name: 'David Lee', email: 'david@example.com', age: 28, membershipLevel: 'elite', active: true },
      { name: 'Eva Wilson', email: 'eva@example.com', age: 19, membershipLevel: 'free', active: true },
      { name: 'Frank Brown', email: 'frank@example.com', age: 35, membershipLevel: 'elite', active: true },
    ]);

    const developers = await Developer.insertMany([
      { name: 'Jane Dev', email: 'jane@dev.com', specializations: ['RPG', 'Simulation'], experienceYears: 5, hourlyRate: 50, available: true, certifications: ['Unity'] },
      { name: 'Mike Coder', email: 'mike@dev.com', specializations: ['FPS'], experienceYears: 8, hourlyRate: 70, available: true, certifications: ['Unreal'] },
      { name: 'Sarah Build', email: 'sarah@dev.com', specializations: ['Puzzle', 'Strategy'], experienceYears: 3, hourlyRate: 40, available: true },
      { name: 'Tom Engine', email: 'tom@dev.com', specializations: ['RPG', 'Strategy'], experienceYears: 10, hourlyRate: 90, available: true },
      { name: 'Lisa Script', email: 'lisa@dev.com', specializations: ['Simulation'], experienceYears: 4, hourlyRate: 45, available: true },
      { name: 'Alex Game', email: 'alex@dev.com', specializations: ['FPS', 'RPG'], experienceYears: 6, hourlyRate: 55, available: true },
    ]);

    const premiumPlayers = players.filter(p => ['premium', 'elite'].includes(p.membershipLevel));
    const collaborations = await Collaboration.insertMany([
      { playerId: premiumPlayers[0]._id, developerId: developers[0]._id, gameId: games[0]._id, requestDescription: 'Custom quest design', estimatedHours: 20, cost: 1000, status: 'completed' },
      { playerId: premiumPlayers[1]._id, developerId: developers[1]._id, gameId: games[1]._id, requestDescription: 'Multiplayer map', estimatedHours: 15, cost: 1050, status: 'in-progress' },
      { playerId: premiumPlayers[2]._id, developerId: developers[2]._id, gameId: games[2]._id, requestDescription: 'New puzzle levels', estimatedHours: 10, cost: 400, status: 'accepted' },
      { playerId: premiumPlayers[3]._id, developerId: developers[3]._id, gameId: games[3]._id, requestDescription: 'Campaign expansion', estimatedHours: 40, cost: 3600, status: 'pending' },
      { playerId: premiumPlayers[0]._id, developerId: developers[4]._id, gameId: games[4]._id, requestDescription: 'Mod support', estimatedHours: 25, cost: 1125, status: 'completed' },
      { playerId: premiumPlayers[4]._id, developerId: developers[5]._id, gameId: games[5]._id, requestDescription: 'Boss design', estimatedHours: 30, cost: 1650, status: 'pending' },
    ]);

    console.log('Seeded:', games.length, 'games,', players.length, 'players,', developers.length, 'developers,', collaborations.length, 'collaborations');
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
