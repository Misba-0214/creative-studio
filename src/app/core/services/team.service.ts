import { Injectable } from '@angular/core';

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  social?: { platform: string; url: string }[];
}

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  private members: TeamMember[] = [
    {
      name: 'Shruthi Malhothra',
      role: 'Project Manager',
      image: 'assets/imgs/h1.png',
      bio: 'Leads projects with focus and precision, ensuring timelines and quality.',
      social: [
        { platform: 'linkedin', url: '#' },
        { platform: 'twitter', url: '#' }
      ]
    },
    {
      name: 'Bob Smith',
      role: 'UI/UX Designer',
      image: 'assets/imgs/h4.png',
      bio: 'Creates engaging, intuitive, and beautiful user experiences.',
      social: [
        { platform: 'dribbble', url: '#' },
        { platform: 'behance', url: '#' }
      ]
    },
    {
      name: 'Hande Ercel',
      role: 'Front-End Developer',
      image: 'assets/imgs/h2.png',
      bio: 'Implements responsive and performant designs with Angular & Bootstrap.',
      social: [
        { platform: 'github', url: '#' },
        { platform: 'linkedin', url: '#' }
      ]
    },
    {
      name: 'Sanem Shah',
      role: 'Back-End Developer',
      image: 'assets/imgs/h3.png',
      bio: 'Builds robust APIs and scalable backend services.',
      social: [
        { platform: 'github', url: '#' },
        { platform: 'linkedin', url: '#' }
      ]
    }
  ];

  getTeamMembers() {
    return this.members;
  }
}
