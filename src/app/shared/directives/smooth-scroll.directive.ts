import { Directive, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appSmoothScroll]'
})
export class SmoothScrollDirective {
  @Input() offset = 70; // adjust for navbar height

  @HostListener('click', ['$event'])
  onClick(event: Event) {
    event.preventDefault();
    const target = (event.currentTarget as HTMLAnchorElement).getAttribute('href');
    if (!target || !target.startsWith('#')) return;
    const el = document.querySelector(target);
    if (!el) return;
    const top = (el as HTMLElement).getBoundingClientRect().top + window.pageYOffset - this.offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
