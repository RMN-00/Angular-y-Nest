import { Controller, Get } from '@nestjs/common';
import { Player } from './player.interface.js';
import { PlayersService } from './players.service.js';

@Controller('players')
export class PlayersController {
  constructor(private readonly playersService: PlayersService) {}

  @Get()
  public getPlayers(): Promise<Player[]> {
    return this.playersService.getPlayers();
  }
}
