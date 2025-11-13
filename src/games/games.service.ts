import { Injectable } from '@nestjs/common';
import games from './bgg_dataset.json';
import { Game } from './games.entities';

@Injectable()
export class GamesService {
  games: Game[];
  constructor() {
    this.games = games;
  }

  findAll() {
    return this.games;
  }

  findOne(name: string) {
    return this.games.find((e) => e.name == name);
  }

  //   create(game: string) {
  //     this.games.push(game);
  //   }

  //   deleteOne(name: string) {
  //     // return this.games.splice(name);
  //   }
}
