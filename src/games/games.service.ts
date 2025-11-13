import { Injectable } from '@nestjs/common';

@Injectable()
export class GamesService {
  games: string[];
  constructor() {
    this.games = ['jeu1', 'jeu2'];
  }

  findAll() {
    return this.games;
  }

  findOne(name: string) {
    return this.games[+name];
  }

  create(game: string) {
    this.games.push(game);
  }
}
