import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {IMatiere, Matiere} from '../../../model/matiere.model';
import {IClasse} from '../../../model/classe.model';
import {ActivatedRoute, Router} from '@angular/router';
import {MatiereService} from '../../administration/matiere/matiere.service';
import {ClasseService} from '../../administration/classe/classe.service';
import {AuthService} from '../../../auth/auth.service';
import {NzMessageService} from 'ng-zorro-antd';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';
import {IProfesseur, Professeur} from '../../../model/professeur.model';
import {ProfesseurService} from '../professeur.service';
import { ICours } from 'src/app/model/cours.model';
import { CoursService } from '../../administration/cours/cours.service';

@Component({
  selector: 'app-modifier-professeur',
  templateUrl: './modifier-professeur.component.html',
  styleUrls: ['./modifier-professeur.component.css']
})
export class ModifierProfesseurComponent implements OnInit {

  reqSub: Subscription;
  professeur: IProfesseur;
  isSpinning = false;
  idProfesseur;

  matieres: IMatiere[];
  cours: ICours[];

  listOfSelectedValue: any[] = [];
  matiere: IMatiere;
  

  constructor(private actRoute: ActivatedRoute,
              private professeurService: ProfesseurService,
              private matiereService: MatiereService,
              private coursService: CoursService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService) { }

  ngOnInit(): void {
    this.searchProfesseurId();
   // this.loadMatiere();
    this.loadCours();
  }


  // Search Professeur Id
  searchProfesseurId() {
    this.idProfesseur = this.actRoute.snapshot.paramMap.get('id');
    this.isSpinning = true;
    this.reqSub = this.professeurService.find(this.idProfesseur).finally(() => {
    }).subscribe(res => {
      this.professeur = res.body;
      this.isSpinning = false;
    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }


  // Switch to List Professeur
  onSwitchToListProfesseur() {
    this.router.navigate(['liste-professeur']);
  }



  // Submit Update Professeur
  onSubmitUpdateProfesseur(professeurUpdateForm: NgForm) {
    this.isSpinning = true;
    const tmpProfesseur: Professeur = professeurUpdateForm.value;
    tmpProfesseur.lastModifiedBy = this.authService.getConnectedUser().sub;
    tmpProfesseur.lastModifiedDate = moment();
    tmpProfesseur.createdBy = this.authService.getConnectedUser().sub;
    tmpProfesseur.createdDate = moment();
    tmpProfesseur.code = professeurUpdateForm.value.code;
    tmpProfesseur.nom = professeurUpdateForm.value.nom;
    tmpProfesseur.prenom = professeurUpdateForm.value.prenom;
    tmpProfesseur.sexe = professeurUpdateForm.value.sexe;
    tmpProfesseur.adresse = professeurUpdateForm.value.adresse;
    tmpProfesseur.tlf = professeurUpdateForm.value.tlf;
    tmpProfesseur.email = professeurUpdateForm.value.email;
    tmpProfesseur.niveau = professeurUpdateForm.value.niveau;
    tmpProfesseur.courEnseigners = professeurUpdateForm.value.courEnseigners;
    this.reqSub = this.professeurService.update(tmpProfesseur).finally(() => {
    }).subscribe(res => {
      this.ms.success('Professeur Modifié');
      this.onSwitchToListProfesseur();
      this.isSpinning = false;
    }, error => {
      console.log('ERROR HERE ===>', error);
      this.ms.error('Erreur, Professeur Non Modifié');
    });
  }


  isNotSelected(value: string): boolean {
    return this.listOfSelectedValue.indexOf(value) === -1;
  }


  loadMatiere() {
    this.reqSub = this.matiereService.query().finally(() => {
    }).subscribe(res => {
      this.matieres = res.body;
      console.log('MATIERE', this.matieres);
    }, error => {

    });
  }


  loadCours() {
    this.reqSub = this.coursService.query().finally(() => {
    }).subscribe(res => {
      this.cours = res.body;
      console.log('COURS', this.matieres);
    }, error => {

    });
  }


  // Switch to List Professeur
  onSwitchListProfesseur() {
    this.router.navigate(['liste-professeur']);
  }


  compareWithEntity(param1: any, param2: any): boolean{
    if (param1 && param2){
      return param1.id === param2.id;
    } else {
      return false;
    }
  }
 


}
