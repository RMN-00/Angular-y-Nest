import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Player, PlayersService } from '../players.service';

@Component({
  selector: 'app-players',
  imports: [],
  templateUrl: './players.component.html',
  styleUrl: './players.component.css',
})
export class PlayersComponent {
  private readonly playersService = inject(PlayersService);

  public readonly players = toSignal(this.playersService.getPlayers(), {
    initialValue: [] as Player[],
  });
}
