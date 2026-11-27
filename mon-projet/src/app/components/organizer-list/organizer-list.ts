import { Component } from '@angular/core';
import { Organizer } from '../../models/organizer';

@Component({
  selector: 'app-organizer-list',
  imports: [],
  templateUrl: './organizer-list.html',
  styleUrl: './organizer-list.css',
})
export class OrganizerList {
  organizers: Organizer[] = [
    { id: 1, name: 'Ahmed Ben Ali', email: 'ahmed.benali@esprit.tn',
      picture: '/images/organizers/o1.jpg', university: 'ESPRIT' },
    { id: 2, name: 'Sarra Trabelsi', email: 'sarra.trabelsi@insat.tn',
      picture: '/images/organizers/o2.jpg', university: 'INSAT' },
    { id: 3, name: 'Karim Mansour', email: 'karim.mansour@enit.tn',
      picture: '/images/organizers/o3.jpg', university: 'ENIT' },
    { id: 4, name: 'Mouna Jlassi', email: 'mouna.jlassi@supcom.tn',
      picture: '/images/organizers/o4.jpg', university: "SUP'COM" },
  ];
}
