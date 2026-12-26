import {Component, Injectable, computed, inject, input, output, signal} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {Subject} from 'rxjs';

@Injectable()
class MiniQueue {
  private readonly ids = signal<readonly string[]>(['R-101', 'R-104']);
  readonly next = computed(() => this.ids()[0] ?? null);
  readonly count = computed(() => this.ids().length);
  private readonly accepted = new Subject<string>();
  readonly taken$ = this.accepted.asObservable();

  take(id: string) {
    if (!this.ids().includes(id)) return;
    this.ids.update(all => all.filter(value => value !== id));
    this.accepted.next(id);
  }
}

@Component({
  selector: 'app-take-one',
  template: `<button type="button" class="btn btn-primary"
    (click)="taken.emit(id())">Take {{ id() }}</button>`
})
class TakeOne {
  readonly id = input.required<string>();
  readonly taken = output<string>();
}

@Component({
  selector: 'app-broadcast-lab',
  providers: [MiniQueue],
  imports: [TakeOne],
  template: `
    <section class="container py-3">
      <h2>New tickets: {{ queue.count() }}</h2>
      @if (queue.next(); as id) {
        <app-take-one [id]="id" (taken)="queue.take($event)" />
      } @else { <p>All taken</p> }
      <p role="status">{{ toast() }}</p>
      <p>Actions seen: {{ seen() }}</p>
    </section>`
})
export class BroadcastLab {
  readonly queue = inject(MiniQueue);
  readonly toast = signal('');
  readonly seen = signal(0);
  constructor() {
    this.queue.taken$.pipe(takeUntilDestroyed()).subscribe(id => this.toast.set('Took ' + id));
    this.queue.taken$.pipe(takeUntilDestroyed()).subscribe(() => this.seen.update(n => n + 1));
  }
}
