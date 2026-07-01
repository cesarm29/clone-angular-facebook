import { Component, Input, OnInit, inject, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-alert',
  standalone: true,
  template: `
    @if (message) {
      <div class="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg text-white text-sm font-semibold transition-all duration-300"
        [class.bg-green-500]="type === 'success'"
        [class.bg-red-500]="type === 'error'"
        [class.bg-blue-500]="type === 'info'">
        {{message}}
      </div>
    }
  `
})
export class AlertComponent implements OnInit {
  @Input() message = '';
  @Input() type: 'success' | 'error' | 'info' = 'info';
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    if (this.message) {
      setTimeout(() => {
        this.message = '';
        this.cdr.detectChanges();
      }, 3000);
    }
  }
}
