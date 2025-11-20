import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'pricing-widget',
    standalone: true,
    imports: [CommonModule],
    template: `
        <!-- Removed pricing section - can be added later if needed -->
        <div class="hidden"></div>
    `
})
export class PricingWidget {}
