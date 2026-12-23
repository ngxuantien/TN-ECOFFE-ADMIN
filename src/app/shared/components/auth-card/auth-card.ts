import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Logo } from '@shared/components/logo/logo';

@Component({
  selector: 'app-auth-card',
  imports: [Logo],
  templateUrl: './auth-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthCard {
  readonly heading = input.required<string>();
}
