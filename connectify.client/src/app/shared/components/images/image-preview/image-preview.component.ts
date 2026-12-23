import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-image-preview',
  standalone: true,
  template: `@if (src) {
      <img
        [src]="src"
        [alt]="alt"
        class="max-h-72 max-w-full rounded-lg border border-[#D9C9FF] object-contain"
      />
    } @else {
      <div
        class="rounded-lg border border-dashed border-[#D9C9FF] p-8 text-center text-sm text-[#6B7280]"
      >
        No image selected
      </div>
    }`,
})
export class ImagePreviewComponent {
  @Input() src = '';
  @Input() alt = 'Image preview';
}
