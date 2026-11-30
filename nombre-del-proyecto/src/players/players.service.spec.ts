import { ServiceUnavailableException } from '@nestjs/common';
import { PlayersService } from './players.service.js';

const externalUser = (overrides: Record<string, unknown> = {}) => ({
  firstName: 'Thibaut',
  lastName: 'Courtois',
  age: 32,
  image: 'https://example.com/courtois.png',
  address: { city: 'Madrid' },
  ...overrides,
});

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });

describe('PlayersService', () => {
  let service: PlayersService;

  beforeEach(() => {
    service = new PlayersService();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('maps the public API payload to players', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse({
          users: [
            externalUser(),
            externalUser({ firstName: 'Sergio', lastName: 'Ramos', age: 38 }),
          ],
          total: 2,
          skip: 0,
          limit: 12,
        }),
      ),
    );

    const players = await service.getPlayers();

    expect(players).toEqual([
      {
        name: 'Thibaut Courtois',
        imgURL: 'https://example.com/courtois.png',
        info: '32 years old · Madrid',
      },
      {
        name: 'Sergio Ramos',
        imgURL: 'https://example.com/courtois.png',
        info: '38 years old · Madrid',
      },
    ]);
  });

  it('omits the city when the provider does not send one', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        jsonResponse({ users: [externalUser({ address: undefined })] }),
      ),
    );

    const players = await service.getPlayers();

    expect(players[0].info).toBe('32 years old');
  });

  it('translates a provider error into 503', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse({ message: 'nope' }, 500)),
    );

    await expect(service.getPlayers()).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
  });

  it('translates a network failure into 503', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new TypeError('fetch failed')),
    );

    await expect(service.getPlayers()).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
  });

  it('rejects an unexpected payload shape', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse({ data: [] })),
    );

    await expect(service.getPlayers()).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
  });
});
