import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-field',
  templateUrl: './field.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class Field {
  readonly label = input.required<string>();
  readonly optional = input(false);
  readonly error = input<string | null>(null);
}
