import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import {
  DummyJsonUser,
  DummyJsonUsersResponse,
  Player,
} from './player.interface.js';

export const DEFAULT_PLAYERS_API_URL =
  'https://dummyjson.com/users?limit=12';

const REQUEST_TIMEOUT_MS = 5_000;

@Injectable()
export class PlayersService {
  private readonly logger = new Logger(PlayersService.name);
  private readonly apiUrl =
    process.env.PLAYERS_API_URL ?? DEFAULT_PLAYERS_API_URL;

  public async getPlayers(): Promise<Player[]> {
    let payload: DummyJsonUsersResponse;

    try {
      const response = await fetch(this.apiUrl, {
        headers: { accept: 'application/json' },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      if (!response.ok) {
        this.logger.error(
          `Players API responded with ${response.status} ${response.statusText}`,
        );
        throw new ServiceUnavailableException('Players provider is unavailable');
      }

      payload = (await response.json()) as DummyJsonUsersResponse;
    } catch (error) {
      if (error instanceof ServiceUnavailableException) {
        throw error;
      }
      this.logger.error(
        'Could not reach the players API',
        error instanceof Error ? error.stack : String(error),
      );
      throw new ServiceUnavailableException('Players provider is unavailable');
    }

    if (!Array.isArray(payload?.users)) {
      this.logger.error('Players API returned an unexpected payload shape');
      throw new ServiceUnavailableException('Players provider returned invalid data');
    }

    return payload.users.map((user) => this.toPlayer(user));
  }

  private toPlayer(user: DummyJsonUser): Player {
    return {
      name: `${user.firstName} ${user.lastName}`.trim(),
      imgURL: user.image,
      info: this.describe(user),
    };
  }

  private describe(user: DummyJsonUser): string {
    const details = [`${user.age} years old`];
    if (user.address?.city) {
      details.push(user.address.city);
    }
    return details.join(' · ');
  }
}
