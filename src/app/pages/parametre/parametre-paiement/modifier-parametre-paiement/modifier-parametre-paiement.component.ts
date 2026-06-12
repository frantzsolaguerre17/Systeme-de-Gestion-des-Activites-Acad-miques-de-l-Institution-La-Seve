import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {Classe, IClasse} from '../../../../model/classe.model';
import {IParametrePaiement, ParametrePaiement} from '../../../../model/parametre-paiement.model';
import {ActivatedRoute, Router} from '@angular/router';
import {ClasseService} from '../../../administration/classe/classe.service';
import {AuthService} from '../../../../auth/auth.service';
import {NzMessageService} from 'ng-zorro-antd';
import {ParametrePaiementService} from '../parametre-paiement.service';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';
import {IAnneeAcademique} from '../../../../model/annee-academique.model';
import {AnneeAcademiqueService} from '../../../administration/annee-academique/annee-academique.service';

@Component({
  selector: 'app-modifier-parametre-paiement',
  templateUrl: './modifier-parametre-paiement.component.html',
  styleUrls: ['./modifier-parametre-paiement.component.css']
})
export class ModifierParametrePaiementComponent implements OnInit {

  pp: IParametrePaiement = {};

  optionValue = 'REGULIER';


  parametrePaiement: IParametrePaiement;
  isSpinning = false;
  idProfesseur;


  reqSub: Subscription;
  idParametrePaiement;

  classes: IClasse[];
  classe: IClasse;

  anneeacademiques: IAnneeAcademique[];
  anneeacademique: IAnneeAcademique;


  constructor(private actRoute: ActivatedRoute,
              private parametrepaiementService: ParametrePaiementService,
              private anneeacademiqueService: AnneeAcademiqueService,
              private classeService: ClasseService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService) { }

  ngOnInit(): void {
    this.searchParametrePaiementId();
    this.onLoad();
  }


  // Search ParametrePaiement Id
  searchParametrePaiementId() {
    this.idParametrePaiement = this.actRoute.snapshot.paramMap.get('id');

    this.isSpinning = true;
    this.reqSub = this.parametrepaiementService.find(this.idParametrePaiement).finally(() => {
    }).subscribe(res => {
      this.parametrePaiement = res.body;
      this.isSpinning = false;
    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }


  // Switch to List Parametre Paiement
  onSwitchToListParametrePaiement() {
    this.router.navigate(['liste-parametre-paiement']);
  }



  // Submit Update Parametre Paiement
  onSubmitUpdateParametrePaiement(ParametrePaiementUpdateForm: NgForm) {
    this.isSpinning = true;
    const tmpParametrePaiement: ParametrePaiement = ParametrePaiementUpdateForm.value;
    tmpParametrePaiement.lastModifiedBy = this.authService.getConnectedUser().sub;
    tmpParametrePaiement.lastModifiedDate = moment();
    tmpParametrePaiement.createdBy = this.authService.getConnectedUser().sub;
    tmpParametrePaiement.createdDate = moment();
    tmpParametrePaiement.description = ParametrePaiementUpdateForm.value.description;
    tmpParametrePaiement.classe = ParametrePaiementUpdateForm.value.classe;
    tmpParametrePaiement.fraisInscription = ParametrePaiementUpdateForm.value.fraisInscription;
    tmpParametrePaiement.fraisAdmission = ParametrePaiementUpdateForm.value.fraisAdmission;
    tmpParametrePaiement.versement1 = ParametrePaiementUpdateForm.value.versement1;
    tmpParametrePaiement.versement2 = ParametrePaiementUpdateForm.value.versement2;
    tmpParametrePaiement.versement3 = ParametrePaiementUpdateForm.value.versement3;
    tmpParametrePaiement.aVerser = ParametrePaiementUpdateForm.value.aVerser;

    this.reqSub = this.parametrepaiementService.update(tmpParametrePaiement).finally(() => {
    }).subscribe(res => {
      this.ms.success('Parametre Paiement Modifié');
      this.onSwitchToListParametrePaiement();
      this.isSpinning = false;
    }, error => {
      this.ms.error('Erreur, Parametre Paiement Non Modifié');
    });
  }


  calculateTotalAmount(): any {
    return this.pp.versement1 + this.pp.versement2 + this.pp.versement3;
  }


 /* onLoad() {
    this.reqSub = this.matiereService.query().finally(() => {

    }).subscribe(res => {
      this.matieres = res.body;
      console.log('MATIERE', this.matieres);
    }, error => {

    });
  }*/


  onLoad() {
    this.classeService.query().subscribe(res => {
      this.classes = res.body;
    }, error => {
      // this.classes = [];
    });
    this.anneeacademiqueService.query().subscribe(resp => {
      this.anneeacademiques = resp.body;
    }, error => {
      console.log(error);
    });
  }


  compareWithEntity(param1: any, param2: any): boolean{
    if(param1 && param2){
      return  param1.id === param2.id;
    }else {
      return false;
    }
  }

}
