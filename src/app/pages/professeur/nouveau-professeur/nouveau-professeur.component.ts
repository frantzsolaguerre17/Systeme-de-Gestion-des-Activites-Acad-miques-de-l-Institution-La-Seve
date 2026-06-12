import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {IMatiere} from '../../../model/matiere.model';
import {NzMessageService, NzModalService} from 'ng-zorro-antd';
import {Router} from '@angular/router';
import {AuthService} from '../../../auth/auth.service';
import {ProfesseurService} from '../professeur.service';
import {NgWizardService} from 'ng-wizard';
import {MatiereService} from '../../administration/matiere/matiere.service';
import {FormControl, FormGroup, NgForm, Validators} from '@angular/forms';
import {IProfesseur} from '../../../model/professeur.model';
import * as moment from 'moment';
import {ICours} from '../../../model/cours.model';
import {CoursService} from "../../administration/cours/cours.service";

@Component({
  selector: 'app-nouveau-professeur',
  templateUrl: './nouveau-professeur.component.html',
  styleUrls: ['./nouveau-professeur.component.css']
})
export class NouveauProfesseurComponent implements OnInit {

  reqSub: Subscription;
  matieres: IMatiere[];
  cours: ICours[];


  listOfSelectedValue: any[] = [];
  isLoading = false;

  formProfesseur: FormGroup;

  prf: IProfesseur = {};



  professeurs: IProfesseur[];
  professeur: IProfesseur;

  // cours: IMatiere[];
  // cours: IMatiere[];


  constructor(private modalService: NzModalService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService,
              private professeurService: ProfesseurService,
              private ngWizardService: NgWizardService,
              private coursService: CoursService,
              private matiereService: MatiereService) { }

  ngOnInit(): void {
   // this.loadCours();
    this.createForm();
    this.onLoad();
    this.professeur = {};
  }




  onLoad() {
    this.professeurService.query().subscribe(res => {
      this.professeurs = res.body;
    }, error => {
      this.professeurs = [];
    });
    this.coursService.query().subscribe(resp => {
      this.cours = resp.body;
    }, error => {
      console.log(error);
    });
  }




  onSave(form: NgForm) {
    this.isLoading = true;
    this.professeur = form.value;
    this.professeur.createdBy = this.authService.getConnectedUser().sub;
    this.professeur.createdDate = moment();
    this.professeur.lastModifiedBy = this.authService.getConnectedUser().sub;
    this.professeur.lastModifiedDate = moment();
    this.professeur.code = this.generateCode(this.professeur.nom, this.professeur.prenom);
    this.isLoading = true;
    this.professeurService.create(this.professeur).subscribe(resp => {
    this.ms.success('Professeur enregistré avec succès');
    this.onLoad();
    this.onSwitchListProfesseur();
    this.professeur = {};
    this.isLoading = false;

      // this.onHideFormEditor();
    //  this.loading = false;
    }, err => {
     this.isLoading = false;
     this.ms.error('Désolé, Professeur N\'est pas enregistré');
    });
    console.log(this.professeur);
  }




  /*onSubmitFormDrug(fProfesseur: NgForm) {
    this.isLoading = true;
    const formProfesseur: IProfesseur = fProfesseur.value;
    formProfesseur.createdBy = this.authService.getConnectedUser().sub;
    formProfesseur.createdDate = moment();
    formProfesseur.lastModifiedBy = this.authService.getConnectedUser().sub;
    formProfesseur.lastModifiedDate = moment();
    formProfesseur.matiereEnseignees = fProfesseur.value.matiereEnseignees;
    formProfesseur.code = this.genarateCode(formProfesseur.nom, formProfesseur.prenom);
    this.professeurService.create(formProfesseur).finally(() => {
    }).subscribe(res => {
      this.isLoading = false;
      this.ms.success('Professeur enregistré avec succès');
      this.onSwitchListProfesseur();
    }, error => {
      this.ms.error('Désolé, Professeur N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }
*/


  createForm() {
    this.formProfesseur = new FormGroup({
      nom: new FormControl('', Validators.required),
      prenom: new FormControl('', Validators.required),
      sexe: new FormControl('', Validators.required),
      adresse: new FormControl('', Validators.required),
      tlf: new FormControl('', Validators.required),
      email: new FormControl('', Validators.required),
      niveau: new FormControl('', Validators.required),
      courEnseigners: new FormControl('', Validators.required),
    });
  }



  saveParametreP() {
    const prof: IProfesseur = this.prf;
    prof.createdBy = this.authService.getConnectedUser().sub;
    prof.createdDate = moment();
    prof.lastModifiedBy = this.authService.getConnectedUser().sub;
    prof.lastModifiedDate = moment();
    prof.nom = this.formProfesseur.value.description;
    prof.prenom = this.formProfesseur.value.prenom;
    prof.sexe = this.formProfesseur.value.sexe;
    prof.adresse = this.formProfesseur.value.adresse;
    prof.tlf = this.formProfesseur.value.tlf;
    prof.email = this.formProfesseur.value.email;
    prof.niveau = this.formProfesseur.value.niveau;
    prof.matiereEnseignees = this.formProfesseur.value.matiereEnseignees;

    this.professeurService.create(prof).finally(() => {
    }).subscribe(res => {
      console.log('THERE ===>', prof);
      this.formProfesseur.reset();
      this.ms.success('Parametre Paiement enregistré avec succès');
      // this.loadAllParametrePaiement();
      // sthis.parametrePaiementCount();

      // console.log('A VERSER VALUE ===>', this.prf.aVerser);

    }, error => {
      this.ms.error('Désolé, Parametre Paiement N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }


  mouseEnter(step) {
    // console.log(step);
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
      console.log('COURS', this.cours);
    }, error => {

    });
  }

  // Switch to List Professeur
  onSwitchListProfesseur() {
    this.router.navigate(['liste-professeur']);
  }


  generateCode(nom: string, prenom: string): string {
    const rand = Math.floor(Math.random() * 999) + 1;
    return (nom.substr(0, 2) + prenom.substr(0, 3) + rand).toUpperCase();
  }


  isNotSelected(value: string): boolean {
    return this.listOfSelectedValue.indexOf(value) === -1;
  }

}
