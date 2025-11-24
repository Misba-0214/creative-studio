// fade-in.directive.ts
import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appFadeIn]'
})
export class FadeInDirective {
  constructor(private el: ElementRef, private renderer: Renderer2) {
    this.renderer.setStyle(this.el.nativeElement, 'opacity', 0);
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'opacity 1s ease-out');
  }

  @HostListener('window:scroll', ['$event'])
  onScroll() {
    const top = this.el.nativeElement.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (top < windowHeight - 50) {
      this.renderer.setStyle(this.el.nativeElement, 'opacity', 1);
    }
  }
}
