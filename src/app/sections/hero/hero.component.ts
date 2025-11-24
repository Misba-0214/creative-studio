import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  heroCards = [
    { 
      src: 'assets/hero1.png', 
      alt: 'Design sample 1', 
      width: 360, 
      height: 280, 
      left: 0, 
      top: 20, 
      rotate: 'rotate(-10deg)',
      zIndex: 1
    },
    { 
      src: 'assets/img-6.png', 
      alt: 'Design sample 2', 
      width: 280, 
      height: 220, 
      left: 80, 
      top: 60, 
      rotate: 'rotate(8deg)',
      zIndex: 2
    },
    { 
      src: 'assets/hero2.png', 
      alt: 'Design sample 3', 
      width: 240, 
      height: 160, 
      left: 180, 
      top: 100, 
      rotate: 'rotate(-6deg)',
      zIndex: 3
    }
  ];
}
