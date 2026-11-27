import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { Organizer } from '../../models/organizer';
import { OrganizerList } from '../../components/organizer-list/organizer-list';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, OrganizerList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  //attribute
  title: string;
  listConferences: Conference[];
  searchTitle: string;

  //1- 1 method() to be executed in order
  //to create an instance Home
  constructor() {}
  //2- Second method() to be executed
  ngOnInit() {
    this.title = 'Home 4DAS 9';

    const o1: Organizer = { id: 1, name: 'Ahmed Ben Ali', email: 'ahmed.benali@esprit.tn',
      picture: '/images/organizers/o1.jpg', university: 'ESPRIT' };
    const o2: Organizer = { id: 2, name: 'Sarra Trabelsi', email: 'sarra.trabelsi@insat.tn',
      picture: '/images/organizers/o2.jpg', university: 'INSAT' };

    this.listConferences = [
      {
        id: 1,
        title: 'Angular Conference',
        description: 'Angular Conference Developer',
        address: 'ESPRIT-Tunisia',
        nbr_Max: 50,
        nbr_Participation: 48,
        date: '10-12-2026',
        picture:
          'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv8Q9Y17iP9yV07pJQIuBtfKqoy5nKcP_GiIamFG9udg&s=10',
        organizers: [o1, o2],
      },
      {
        id: 2,
        title: 'Angular React',
        description: 'Angular Conference Developer',
        address: 'ESPRIT-Tunisia',
        nbr_Max: 50,
        nbr_Participation: 50,
        date: '10-11-2026',
        picture:
          'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10',
        organizers: [],
      },
    ];
  }

  participate(conference: Conference): void {
    conference.nbr_Participation++;
  }
}
