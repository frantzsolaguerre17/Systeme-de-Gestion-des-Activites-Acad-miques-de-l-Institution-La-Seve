import {Component, OnInit} from '@angular/core';
import {Subscription} from 'rxjs';
import {NzMessageService, NzModalRef, NzModalService} from 'ng-zorro-antd';
import {IClasse} from '../../../../model/classe.model';
import {Router} from '@angular/router';
import {AuthService} from '../../../../auth/auth.service';
import {ClasseService} from '../../../administration/classe/classe.service';
import {ParametrePaiementService} from '../parametre-paiement.service';
import {FormControl, FormGroup, NgForm, Validators} from '@angular/forms';
import * as moment from 'moment';
import {IParametrePaiement, ParametrePaiement, Statut} from '../../../../model/parametre-paiement.model';
import {TranslateService} from '@ngx-translate/core';
import {IAnneeAcademique} from '../../../../model/annee-academique.model';
import {AnneeAcademiqueService} from '../../../administration/annee-academique/annee-academique.service';


@Component({
  selector: 'app-list-parametre-paiement',
  templateUrl: './list-parametre-paiement.component.html',
  styleUrls: ['./list-parametre-paiement.component.css']
})
export class ListParametrePaiementComponent implements OnInit {

  req: Subscription;
  tplModal: NzModalRef;

  htmlModalVisible = false;
  isLoading = false;
  tplModalButtonLoading = false;
  disabled = false;
  isVisible = false;
  isSpinning = false;
  visible = false;

  countNumber: number;

  parametrePaiement: any[];
  classes: IClasse[];
  anneeAcademiques: IAnneeAcademique[];

  paramPaiement: IParametrePaiement;

  optionValue = 'REGULIER';

  pp: IParametrePaiement = {};

  procFormGroup: FormGroup;
  searchValue = '';
  defaultVal = 0;


  constructor(private modalService: NzModalService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService,
              private classeService: ClasseService,
              private anneeAcademiqueService: AnneeAcademiqueService,
              private parametrePaiementService: ParametrePaiementService,
              public translate: TranslateService) {
  }


  ngOnInit(): void {
    this.loadClasse();
    this.loadAnneeAcademique();
    this.loadAllParametrePaiement();
    this.createForm();
  }



  // Create Form
  createForm() {
    this.procFormGroup = new FormGroup({
      classe: new FormControl('', Validators.required),
      anneeacademique: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required),
      fraisInscription: new FormControl('', Validators.required),
      fraisAdmission: new FormControl('', Validators.required),
      versement1: new FormControl('', Validators.required),
      versement2: new FormControl('', Validators.required),
      versement3: new FormControl('', Validators.required),
      aVerser: new FormControl('', Validators.required),
    });
  }


  saveParametreP() {
    const parampaie: IParametrePaiement = this.pp;
    parampaie.createdBy = this.authService.getConnectedUser().sub;
    parampaie.createdDate = moment();
    parampaie.lastModifiedBy = this.authService.getConnectedUser().sub;
    parampaie.lastModifiedDate = moment();
    parampaie.description = this.procFormGroup.value.description;
    parampaie.classe = this.procFormGroup.value.classe;
    parampaie.statutParametrePaiement = Statut.ACTIF;
    parampaie.anneeacademique = this.procFormGroup.value.anneeacademique;
    parampaie.fraisInscription = this.procFormGroup.value.fraisInscription;
    parampaie.fraisAdmission = this.procFormGroup.value.fraisAdmission;
    parampaie.versement1 = this.procFormGroup.value.versement1 != null ? parampaie.versement1 : 0;
    parampaie.versement2 = this.procFormGroup.value.versement2 != null ? parampaie.versement2 : 0;
    parampaie.versement3 = this.procFormGroup.value.versement3 != null ? parampaie.versement3 : 0;
    parampaie.aVerser = this.procFormGroup.value.aVerser != null ? parampaie.aVerser : 0;

    this.parametrePaiementService.create(parampaie).finally(() => {
    }).subscribe(res => {
      console.log('THERE ===>', parampaie);
      this.procFormGroup.reset();
      this.ms.success('Parametre Paiement enregistré avec succès');
      this.handleOk();
      this.loadAllParametrePaiement();
      this.parametrePaiementCount();

      console.log('A VERSER VALUE ===>', this.pp.aVerser);

    }, error => {
      this.ms.error('Désolé, Parametre Paiement N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }



  // Load All Parametre Paiement
  loadAllParametrePaiement() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.req = this.parametrePaiementService.query().finally( () => {

    }).subscribe(res => {
      this.parametrePaiement = res.body;
      this.countNumber = this.parametrePaiement.length;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }



  loadClasse() {
    this.req = this.classeService.query().finally(() => {

    }).subscribe(res => {
      this.classes = res.body;
      // console.log('MANUF', this.classe);
    }, error => {

    });
  }


  loadAnneeAcademique() {
    this.req = this.anneeAcademiqueService.query().finally(() => {

    }).subscribe(res => {
      this.anneeAcademiques = res.body;
      // console.log('MANUF', this.classe);
    }, error => {

    });
  }


  onSubmitFormParametrePaiement(fParametrePaiement: NgForm) {
    this.isLoading = true;
    const formParametrePaiement: IParametrePaiement = fParametrePaiement.value;
    formParametrePaiement.createdBy = this.authService.getConnectedUser().sub;
    formParametrePaiement.createdDate = moment();
    formParametrePaiement.lastModifiedBy = this.authService.getConnectedUser().sub;
    formParametrePaiement.lastModifiedDate = moment();
    formParametrePaiement.description = fParametrePaiement.value.description;
    formParametrePaiement.versement1 = fParametrePaiement.value.versement1;
    formParametrePaiement.versement2 = fParametrePaiement.value.versement2;
    formParametrePaiement.versement3 = fParametrePaiement.value.versement3;
    formParametrePaiement.aVerser = fParametrePaiement.value.aVerser != null ? formParametrePaiement.aVerser : 0;
    formParametrePaiement.fraisInscription = fParametrePaiement.value.fraisInscription;
    formParametrePaiement.fraisAdmission = fParametrePaiement.value.fraisAdmission !== isNaN ? formParametrePaiement.fraisAdmission : 0;
    formParametrePaiement.classe = fParametrePaiement.value.classe;

    this.parametrePaiementService.create(formParametrePaiement).finally(() => {
    }).subscribe(res => {
      this.isLoading = false;
      this.ms.success('Paramètre  enregistré avec succès');
      console.log('ERROR HERE', formParametrePaiement);

      this.loadAllParametrePaiement();
      // this.matiereCount()
    }, error => {
      this.ms.error('Désolé, Matière N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }


   // Count Number ParametrePaiement
  parametrePaiementCount() {
    this.req = this.parametrePaiementService.getParametrePaiementCount().finally(() => {
    }).subscribe(res => {
      this.countNumber = res.body;
      console.log('Parametre Paiement COUNT', this.countNumber);
    }, error => {
      console.log('ERROR', error);
    });

  }


  // Delete Matiere By id
  onDeleteMatiere(id: number) {
    this.parametrePaiementService.delete(id).finally(() => {

    }).subscribe(res => {
      this.ms.success('Parametre Paiement Supprimé ');
      this.loadAllParametrePaiement();
      this.parametrePaiementCount();
    }, error => {
      this.ms.error('Not Deleted', error);

    });
  }


  onUpdateParametrePaiement(paramPaiement: ParametrePaiement) {
    this.router.navigate(['modifier-parametre-paiement', paramPaiement.id]);
    // console.log('MANUFACTURER DATA', this.manufacturer);
  }


  // Calculate Total Amount
  calculateTotalAmount(): any {
    return this.pp.aVerser =  this.pp.versement1 + this.pp.versement2 + this.pp.versement3;
  }


  reset(): void {
    this.searchValue = '';
   // this.search();
    this.loadAllParametrePaiement();
  }

  /*search(): void {
    this.visible = false;
    this.parametrePaiement = this.parametrePaiement.filter((item: IParametrePaiement) => item.classe.nom.indexOf(this.searchValue) !== -1);
  }*/





  handleOk(): void {
    this.modalService.ngOnDestroy();
    this.loadAllParametrePaiement();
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
