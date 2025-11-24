import { Component, OnInit } from '@angular/core';
import { TeamService, TeamMember } from '../../core/services/team.service';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent implements OnInit {
  members: TeamMember[] = [];

  constructor(private teamService: TeamService) {}

  ngOnInit(): void {
    this.members = this.teamService.getTeamMembers();
  }
}
