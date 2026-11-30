import { Test, TestingModule } from '@nestjs/testing';
import { PlayersController } from './players.controller.js';
import { PlayersService } from './players.service.js';

describe('PlayersController', () => {
  let controller: PlayersController;
  let playersService: { getPlayers: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    playersService = { getPlayers: vi.fn() };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlayersController],
      providers: [{ provide: PlayersService, useValue: playersService }],
    }).compile();

    controller = module.get<PlayersController>(PlayersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('returns the players from the service', async () => {
    const players = [
      { name: 'Thibaut Courtois', imgURL: 'https://example.com/a.png', info: 'Madrid' },
    ];
    playersService.getPlayers.mockResolvedValue(players);

    await expect(controller.getPlayers()).resolves.toEqual(players);
  });
});
