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

  findOneName(name: string) {
    return this.games.find((e) => e.name == name);
  }

  findOneId(id: number) {
    return this.games.find((e) => e.id == id);
  }

  //   create(game: string) {
  //     this.games.push(game);
  //   }

  deleteOne(id: number) {
    return this.games.splice(
      this.games.findIndex((e) => e.id == id),
      1,
    );
  }
}
