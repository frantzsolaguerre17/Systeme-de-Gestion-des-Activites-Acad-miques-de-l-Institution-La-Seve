import { Component, OnInit } from '@angular/core';
import {NzMessageService, NzModalRef, NzModalService} from 'ng-zorro-antd';
import {of, Subscription} from 'rxjs';
import {Router} from '@angular/router';
import {AuthService} from '../../../auth/auth.service';
import {SectionService} from '../../administration/section/section.service';
import {ProfesseurService} from '../professeur.service';
import {NgWizardConfig, NgWizardService, STEP_STATE, StepChangedArgs, StepValidationArgs, THEME} from 'ng-wizard';
import {NO_IMAGE_DEFAULT} from '../../../constant';
import {IMatiere} from '../../../model/matiere.model';
import {MatiereService} from '../../administration/matiere/matiere.service';
import {IProfesseur, Professeur} from '../../../model/professeur.model';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';
import {CoursService} from '../../administration/cours/cours.service';
import {ICours} from '../../../model/cours.model';

@Component({
  selector: 'app-liste-professeur',
  templateUrl: './liste-professeur.component.html',
  styleUrls: ['./liste-professeur.component.css']
})
export class ListeProfesseurComponent implements OnInit {


  reqSub: Subscription;
  isSpinning = false;
  total: number;

  tplModal: NzModalRef;
  tplModalButtonLoading = false;
  htmlModalVisible = false;
  disabled = false;

  isVisible = false;

  base64TextString = NO_IMAGE_DEFAULT;
  public defaultImage = NO_IMAGE_DEFAULT;
  imageContType: string;
  imageDat: any;
  isLoading = false;
  url: string;

  // matieres: IMatiere[];

  listOfSelectedValue: any[] = [];

  searchValueCode = '';
  searchValueFullName = '';
  searchValuePhone = '';

  countNumber: number;
  visible = false;

  professeurs: IProfesseur[];
  // matieres: IMatiere[];

  cours: ICours[];
  professeur: IProfesseur;


  constructor(private modalService: NzModalService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService,
              private professeurService: ProfesseurService,
              private ngWizardService: NgWizardService,
              private coursService: CoursService,
              private matiereService: MatiereService) {

  }


  ngOnInit(): void {
    // this.loadAllProfesseurs();
    // this.loadMatiere();
    this.onLoad();
    // this.professeurCount();
    this.professeur = {};
  }


  onLoad() {
    this.isSpinning = true;
    this.professeurService.query().subscribe(res => {
      this.professeurs = res.body;
      this.isSpinning = false;
    }, error => {
      this.professeurs = [];
    });
    this.coursService.query().subscribe(resp => {
      this.cours = resp.body;
    }, error => {
      console.log(error);
    });
  }


  // Load All Professeurs
  /*loadAllProfesseurs() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.reqSub = this.professeurService.query().finally( () => {

    }).subscribe(res => {
      this.professeur = res.body;
      this.isSpinning = false;

      // this.total = this.professeur.length;
      console.log('PROFESSEUR', this.professeur);

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }*/


// Switch to New Professeur
  onSwitchNewProfesseur() {
    this.router.navigate(['nouveau-professeur']);
  }


  // Refresh Professeur List
  onRefreshList() {
    // this.loadAllProfesseurs();
  }


  // Delete Professeur
  onDeleteProfesseur(id: number) {
    this.isSpinning = true;
    this.reqSub = this.professeurService.delete(id).finally(() => {
    }).subscribe(res => {
      this.isSpinning = false;
      this.ms.success('Professeur Supprimé');
      //  this.loadAllProfesseurs();
    }, error => {
      this.ms.success('Désolé , Professeur N\'est pas Supprimé');
      console.log('ERROR HERE', error);
    });
  }


  getb64(image, contentTy) {
    return `data:${contentTy};base64,${image}`;
  }


  // Update Professeur
  onUpdateProfesseur(prof: Professeur) {
    this.router.navigate(['modifier-professeur', prof.id]);
    console.log('Professeur', this.professeur);
  }

  // Voir Detail information Professeur
  onDetailInfoProfesseur(prof: Professeur) {
    this.router.navigate(['detail-information-professeur', prof.id]);
    console.log('Professeur', this.professeur);
  }


  /*onSubmitFormDrug(fProfesseur: NgForm) {
    this.isLoading = true;
    const formProfesseur: IProfesseur = fProfesseur.value;
    formProfesseur.createdBy = this.authService.getConnectedUser().sub;
    formProfesseur.createdDate = moment();
    formProfesseur.lastModifiedBy = this.authService.getConnectedUser().sub;
    formProfesseur.lastModifiedDate = moment();
    formProfesseur.matiereEnseigners = fProfesseur.value.matiereEnseigners;
    formProfesseur.code = this.genarateCode(formProfesseur.nom);
    this.professeurService.create(formProfesseur).finally(() => {
    }).subscribe(res => {
      this.isLoading = false;
      this.ms.success('Professeur enregistré avec succès');
      this.loadAllProfesseurs();
    }, error => {
      this.ms.error('Désolé, Professeur N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }*/


  handleFilesSelect($event) {
    const files = $event.target.files;
    const file: File = files[0];
    console.log({file});
    this.imageContType = file.type;
    if (files && file) {
      let reader = new FileReader();
      reader.readAsBinaryString(file);
      reader.onload = this._handleeReaderLoaded.bind(this);
      reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = this._handleeReaderByteArray.bind(this);
    }
  }


  _handleeReaderLoaded(readerEvt) {
    this.base64TextString = 'data:image/jpeg;base64,' + btoa(readerEvt.target.result);
  }

  _handleeReaderByteArray(readerEvt) {
    this.imageDat = readerEvt.target.result.split(',')[1];
  }


  loadMatiere() {
    this.reqSub = this.matiereService.query().finally(() => {

    }).subscribe(res => {
      this.cours = res.body;
      console.log('MATIERE', this.cours);
    }, error => {

    });
  }


  isNotSelected(value: string): boolean {
    return this.listOfSelectedValue.indexOf(value) === -1;
  }


  /*searchByCode(): void {
    this.visible = false;
    this.professeur = this.professeur.filter((item: IProfesseur) => item.code.indexOf(this.searchValueCode) !== -1);
  }

  searchByFullName(): void {
    this.visible = false;
    this.professeur = this.professeur.filter((item: IProfesseur) => item.nom.indexOf(this.searchValueFullName) !== -1);
  }

  searchByPhone(): void {
    this.visible = false;
    this.professeur = this.professeur.filter((item: IProfesseur) => item.tlf.indexOf(this.searchValuePhone) !== -1);
  }
*/

  onSearch(data: NgForm) {
    const storeData = data.value;
    this.isSpinning = true;
    this.professeurService.getAllByParam
    (storeData.code, storeData.nom, storeData.prenom, storeData.tlf, storeData.niveau)
      .subscribe(resp => {
        //  this.countNumber = resp.body;
        this.professeurs = resp.body;
        this.isSpinning = false;
      }, error => {
        this.isSpinning = false;
        // this.toast('danger', error.error.detail);
      });
  }


  // Count Number Professeur
  professeurCount() {
    this.reqSub = this.professeurService.getProfesseurCount().finally(() => {
    }).subscribe(res => {
      this.countNumber = res.body;
      console.log('Professeur COUNT', this.countNumber);
    }, error => {
      console.log('ERROR', error);
    });

  }

}
