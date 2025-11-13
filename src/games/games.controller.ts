import {
  Bind,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  //   Post,
} from '@nestjs/common';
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
  findOneName(params: { name: string }) {
    // return 'cette action retourne le jeu : ' + params.name;
    return this.gamesService.findOneName(params.name);
  }

  @Get('id/:id')
  @Bind(Param())
  findOneId(params: { id: number }) {
    // return 'cette action retourne le jeu : ' + params.name;
    return this.gamesService.findOneId(params.id);
  }

  //   @Post()
  //   create(@Body('name') game: string) {
  //     return this.gamesService.create(game);
  //   }

  @Delete(':id')
  deleteCat(@Param('id') id: number) {
    return this.gamesService.deleteOne(id);
  }
}
