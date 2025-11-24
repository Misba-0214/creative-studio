import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  services = [
    { title: 'Brand Identity', description: 'Creating comprehensive brand guidelines for consistent visual communication.', icon: 'fa-diamond', features: ['Logo Design', 'Brand Guidelines', 'Visual Systems', 'Typography'] },
    { title: 'Web Design', description: 'Designing responsive layouts for seamless experiences on all devices.', icon: 'fa-laptop', features: ['UI/UX Design', 'Responsive Design', 'Prototyping', 'User Testing'] },
    { title: 'Digital Marketing', description: 'Planning content strategy to strengthen brand presence online.', icon: 'fa-bullhorn', features: ['Social Media', 'Content Strategy', 'SEO Optimization', 'Analytics'] },
    { title: 'Motion Graphics', description: 'Editing videos and adding visual effects to captivate audiences.', icon: 'fa-play-circle', features: ['2D/3D Animation', 'Video Editing', 'Visual Effects', 'Explainer Videos'] },
    { title: 'Print Design', description: 'Designing impactful print materials that leave a lasting impression', icon: 'fa-print', features: ['Brochures', 'Business Cards', 'Packaging', 'Marketing Collateral'] },
    { title: 'Consultation', description: 'Conducting strategy sessions to plan effective design solutions.', icon: 'fa-users', features: ['Strategy Sessions', 'Design Audits', 'Brand Workshops', 'Ongoing Support'] }
  ];

  selectedService: any = null; 
}
