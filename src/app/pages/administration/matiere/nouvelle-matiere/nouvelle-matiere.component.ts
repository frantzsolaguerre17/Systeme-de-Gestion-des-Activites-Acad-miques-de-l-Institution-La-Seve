import { Component, OnInit } from '@angular/core';
import {MatiereService} from '../matiere.service';

@Component({
  selector: 'app-nouvelle-matiere',
  templateUrl: './nouvelle-matiere.component.html',
  styleUrls: ['./nouvelle-matiere.component.css']
})
export class NouvelleMatiereComponent implements OnInit {

  constructor(private matiereService: MatiereService) { }

  ngOnInit(): void {
  }

}
