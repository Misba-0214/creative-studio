import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  aboutText: string = `Meraki Atelier is a premium design studio dedicated to creating intentional, high-quality experiences that leave a lasting impression. 
We specialize in blending creativity, precision, and emotion in every project, ensuring that each design tells a compelling story. `;

  coreValues = [
    { title: 'Creativity', desc: 'Innovative ideas that push boundaries.', icon: 'fa-lightbulb-o' },
    { title: 'Intention', desc: 'Every detail thoughtfully considered.', icon: 'fa-hand-peace-o' },
    { title: 'Precision', desc: 'Execution with meticulous attention to detail.', icon: 'fa-ruler-combined' }
  ];

  playVideo(video: HTMLVideoElement) {
  video.play().catch(err => console.log('Play prevented:', err));
}

  ngAfterViewInit() {
  const video: HTMLVideoElement = document.querySelector('.about-video')!;
  if (video) {
    video.muted = true;
    video.play().catch(err => console.log('Autoplay prevented:', err));

    document.addEventListener('click', () => {
      if (video.muted) {
        video.muted = false;
        video.volume = 0.5; // optional volume
      }
    }, { once: true });
  }
}

}


