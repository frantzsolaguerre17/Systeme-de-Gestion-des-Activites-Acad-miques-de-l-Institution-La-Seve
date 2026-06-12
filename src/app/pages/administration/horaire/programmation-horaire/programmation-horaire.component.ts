import { Component, OnInit } from '@angular/core';
import {NzMessageService, NzModalRef, NzModalService} from 'ng-zorro-antd';
import {Subscription} from 'rxjs';
import {IClasse} from '../../../../model/classe.model';
import {ISection} from '../../../../model/section.model';
import {Router} from '@angular/router';
import {AuthService} from '../../../../auth/auth.service';
import {ClasseService} from '../../classe/classe.service';
import {SectionService} from '../../section/section.service';
import {ProgrammationHoraireService} from './programmation-horaire.service';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';
import {AnneeAcademiqueService} from '../../annee-academique/annee-academique.service';
import {Groupe, IGroupe} from '../../../../model/groupe.model';
import {IAnneeAcademique} from '../../../../model/annee-academique.model';
import {ICours} from '../../../../model/cours.model';
import {IProfesseur} from '../../../../model/professeur.model';
import {CoursService} from '../../cours/cours.service';
import {ProfesseurService} from '../../../professeur/professeur.service';

@Component({
  selector: 'app-programmation-horaire',
  templateUrl: './programmation-horaire.component.html',
  styleUrls: ['./programmation-horaire.component.css']
})
export class ProgrammationHoraireComponent implements OnInit {

  isVisible = false;
  req: Subscription;
  programmationHoraire: any[];
  isSpinning = false;
  countNumber: number;

  visible = false;
  clas: IClasse;


  groupes: IGroupe[];
  groupeObject: IGroupe;

  anneeAcademiques: IAnneeAcademique[];
  cours: ICours[];
  classes: IClasse[];
  professeurs: IProfesseur[];
  errorHeureMessage = '';


  constructor(private modalService: NzModalService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService,
              private classeService: ClasseService,
              private serviveAnneeAcademique: AnneeAcademiqueService,
              private servicecours: CoursService,
              private professeurService: ProfesseurService,
              private programmationHoraireService: ProgrammationHoraireService) { }

  ngOnInit(): void {
    this.onLoad();
  }

  onViewHoraire(id) {
    this.router.navigate(['cours-detail', id]);
  }

  onNewProgrammationCours() {
    this.router.navigate(['nouvelle-programmation-cours']);
  }

  onSearch(f: NgForm) {
    let annee_academique = f.value.annee_academique;
    let classe = f.value.classe;
    if (annee_academique === '') {
      annee_academique = [];
    }
    if (classe === '') {
      classe = [];
    }
    this.isSpinning = true;
    this.programmationHoraireService.getAllByParam(annee_academique, classe).subscribe(resp => {
      this.groupes = resp.body;
      this.countNumber = this.groupes.length;
      this.isSpinning = false;
    }, err => {
      this.isSpinning = false;
      this.groupes = [];
      console.log('error in load all groupe');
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


  onLoad() {
    this.isSpinning = true;
    this.programmationHoraireService.query().subscribe(resp => {
      this.groupes = resp.body;
      this.isSpinning = false;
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


   // Switch to List Programation Horaire
 //  onSwitchToListProgrammationH() {
   // this.router.navigate(['modifier-programmation-horaire']);
  // }

  onUpdateProgrammationH(progrH: Groupe) {
    this.router.navigate(['modifier-programmation-horaire', progrH.id]);
    // console.log('MANUFACTURER DATA', this.manufacturer);
  }


  handleOk(): void {
    this.modalService.closeAll();
    // this.loadHoraire();
  }


  handleCancel(): void {
    this.isVisible = false;
  }

  showModal(): void {
    this.isVisible = true;
  }

  open(): void {
    this.visible = true;
  }

  close(): void {
    this.visible = false;
  }

}
