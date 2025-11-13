import { Bind, Body, Controller, Get, Param, Post } from '@nestjs/common';
import { GamesService } from './games.service';

@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}
  @Get()
  findAll() {
    // return 'cette action retourne tout les jeux';
    return this.gamesService.findAll();
  }

  @Get(':name')
  @Bind(Param())
  findOne(params: { name: string }) {
    // return 'cette action retourne le jeu : ' + params.name;
    this.gamesService.findOne(params.name);
  }

  @Post()
  create(@Body() game: string) {
    return this.gamesService.create(game);
  }
}
