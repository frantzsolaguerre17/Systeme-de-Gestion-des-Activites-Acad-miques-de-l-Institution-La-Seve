import { Component, OnInit } from '@angular/core';
import {IGroupe} from '../../../../model/groupe.model';
import {IAnneeAcademique} from '../../../../model/annee-academique.model';
import {ICours} from '../../../../model/cours.model';
import {IProfesseur} from '../../../../model/professeur.model';
import {IClasse} from '../../../../model/classe.model';
import {AuthService} from '../../../../auth/auth.service';
import {AnneeAcademiqueService} from '../../annee-academique/annee-academique.service';
import {CoursService} from '../../cours/cours.service';
import {Router} from '@angular/router';
import {ProfesseurService} from '../../../professeur/professeur.service';
import {ProgrammationHoraireService} from '../programmation-horaire/programmation-horaire.service';
import {ClasseService} from '../../classe/classe.service';
import {NzMessageService} from 'ng-zorro-antd';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';

@Component({
  selector: 'app-nouveau-programmation-horaire',
  templateUrl: './nouveau-programmation-horaire.component.html',
  styleUrls: ['./nouveau-programmation-horaire.component.css']
})
export class NouveauProgrammationHoraireComponent implements OnInit {

  groupes: IGroupe[];
  groupeObject: IGroupe;

  anneeAcademiques: IAnneeAcademique[];
  cours: ICours[];
  classes: IClasse[];
  professeurs: IProfesseur[];
  errorHeureMessage = '';

  isSpinning = false;
  constructor(private programmationHoraireService: ProgrammationHoraireService,
              private router: Router,
              private authService: AuthService,
              private serviveAnneeAcademique: AnneeAcademiqueService,
              private servicecours: CoursService,
              private professeurService: ProfesseurService,
              private classeService: ClasseService,
              private ms: NzMessageService) { }

  ngOnInit(): void {
    this.onLoad();
  }


  onLoad() {
    this.programmationHoraireService.query().subscribe(resp => {
      this.groupes = resp.body;
    }, error => {
      this.groupes = [];
      console.log('error in loading data', error);
    });
    this.serviveAnneeAcademique.query().subscribe(resp => {
      this.anneeAcademiques = resp.body;
    }, error => {
      console.log('error in load annee academique');
      this.anneeAcademiques = [];
    });
    this.servicecours.query().subscribe(resp => {
      this.cours = resp.body;
    }, error => {
      console.log('error in load cours');
      this.cours = [];
    });
    this.professeurService.query().subscribe(resp => {
      this.professeurs = resp.body;
    }, error => {
      console.log('error in load professeur');
      this.professeurs = [];
    });
    this.classeService.query().subscribe(resp => {
      this.classes = resp.body;
    }, error => {
      console.log('error in load classe');
      this.classes = [];
    });
  }

  showUpdateDetail(id) {
    this.router.navigate(['professeur', 'progemmation-cours', 'detail', id]);
  }


  onDelete(id: number) {
    console.log(id);
    if (confirm(`Are you sure to delete this object ?`)) {
      this.isSpinning = true;
      this.programmationHoraireService.delete(id)
        .subscribe(res => {
          this.isSpinning = false;
          this.onLoad();
        }, err => {
          this.isSpinning = false;
        });
    }
  }

  onSave(f: NgForm) {
    const groupe: IGroupe = f.value;
    groupe.createdBy = this.authService.getConnectedUser().sub;
    groupe.createdDate = moment();
    groupe.lastModifiedBy = this.authService.getConnectedUser().sub;
    groupe.lastModifiedDate = moment();
    this.isSpinning = true;
    this.programmationHoraireService.create(groupe).subscribe(resp => {
      this.isSpinning = false;
      this.onListProgrammationCours();
    }, err => {
      this.isSpinning = false;
    });

  }


  onListProgrammationCours() {
    this.router.navigate(['liste-programmation-cours']);
  }
}
