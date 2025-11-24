import { Directive, HostListener, ElementRef } from '@angular/core';

@Directive({
  selector: '[appScrollShrink]'
})
export class ScrollShrinkDirective {

  constructor(private el: ElementRef) {}

  @HostListener('window:scroll')
  onScroll() {
    if (window.scrollY > 50) {
      this.el.nativeElement.classList.add('shrink');
    } else {
      this.el.nativeElement.classList.remove('shrink');
    }
  }
}
