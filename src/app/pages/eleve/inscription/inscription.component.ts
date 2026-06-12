import {Component, OnDestroy, OnInit} from '@angular/core';
import {Subscription} from 'rxjs';
import {NzMessageService, NzModalRef} from 'ng-zorro-antd';
import {NO_IMAGE_DEFAULT} from '../../../constant';
import {IEleve, StatutEleve} from '../../../model/eleve.model';
import * as moment from 'moment';
import {FormControl, FormGroup, NgForm, Validators} from '@angular/forms';
import {IEleveParAnneeAcademique} from '../../../model/eleve-par-annee-academique.model';
import {StatutEleve as Alias} from '../../../model/eleve-par-annee-academique.model';
import {EleveparanneeacademiqueService} from '../eleveparanneeacademique/eleveparanneeacademique.service';
import {AuthService} from '../../../auth/auth.service';
import {ParametrePaiementService} from '../../parametre/parametre-paiement/parametre-paiement.service';
import {ClasseService} from '../../administration/classe/classe.service';
import {EleveService} from '../eleve.service';
import {AnneeAcademiqueService} from '../../administration/annee-academique/annee-academique.service';
import {PromotionService} from '../../administration/promotion/promotion.service';
import {Router} from '@angular/router';
import {IParametrePaiement} from '../../../model/parametre-paiement.model';
import {IAnneeAcademique} from '../../../model/annee-academique.model';
import {IPromotion} from '../../../model/promotion.model';
import {IClasse} from '../../../model/classe.model';
import {HttpResponse} from '@angular/common/http';
import {IPaiement, Paiement} from '../../../model/paiement.model';

@Component({
  selector: 'app-inscription',
  templateUrl: './inscription.component.html',
  styleUrls: ['./inscription.component.css']
})
export class InscriptionComponent implements OnInit, OnDestroy {

  minDate = new Date(2017, 0, 1);


  anneAcademiques = new Map<string, IAnneeAcademique>();
  // etudiants: IEtudiant[];
  parametrepaiements: Array<IParametrePaiement> = [];
  reqSub: Subscription;
  eleve: IEleve;
  eleveFormGroup: FormGroup;
  // isSubmited: boolean;
  // isDataNaissanceInvalid = false;
  base64TextString = NO_IMAGE_DEFAULT;


  eleveParAnneeAcademiques: IEleveParAnneeAcademique[];
  eleveParAnneeAcademique: IEleveParAnneeAcademique;
  anneeAcademiques: IAnneeAcademique[];
  promotions: IPromotion[];
  classes: IClasse[];

  paiement: IPaiement;

  imageChangedEvent: any = 'base64textString?base64textString:default_image';
  croppedImage: any = '';
  showCropper = true;
  // @ViewChild(ImageCropperComponent) imageCropper: ImageCropperComponent;


  isSpinning = false;
  total: number;

  tplModal: NzModalRef;
  tplModalButtonLoading = false;
  htmlModalVisible = false;
  disabled = false;

  isVisible = false;

  // New Drug Variables
  public defaultImage = NO_IMAGE_DEFAULT;
  imageContType: string;
  imageDat: any;
  isLoading = false;
  url: string;


  constructor(private eleveparanneeacademiqueService: EleveparanneeacademiqueService,
              private eleveService: EleveService,
              private authService: AuthService,
              private parametrePaiementService: ParametrePaiementService,
              private anneeacademiqueService: AnneeAcademiqueService,
              private promotionService: PromotionService,
              private ms: NzMessageService,
              private classeService: ClasseService,
              private route: Router) { }




  ngOnInit(): void {
   // this.eleveParAnneeAcademiques = [];
    this.loadAll();
    this.createForm();
  }


  ngOnDestroy() {
    if (this.reqSub) {
      this.reqSub.unsubscribe();
    }
  }



  loadAll() {
    this.parametrePaiementService.query().subscribe(resp => {
      resp.body.forEach(modalite => {
        if (modalite.statutParametrePaiement === 'ACTIF') {
          this.parametrepaiements.push(modalite);
        }
      });
    });

    this.anneeacademiqueService.query().subscribe(resp => {
      this.anneeAcademiques = resp.body;
    });

    this.promotionService.query().subscribe(resp => {
      this.promotions = resp.body;
    });
    this.classeService.query().subscribe(resp => {
      this.classes = resp.body;
    });
    this.onLoadEleve();
  }


  onLoadEleve() {
    this.eleveparanneeacademiqueService.getAllCourantEleve()
      .subscribe(resp => this.getEleveResponse(resp),
        err => {
          this.eleveParAnneeAcademiques = [];
          this.anneAcademiques = new Map<string, IAnneeAcademique>();
        });
  }


  createForm() {
    this.eleveFormGroup = new FormGroup({
      nom: new FormControl('', [Validators.required, Validators.minLength(3)]),
      prenom: new FormControl('', Validators.required),
      sexe: new FormControl('', Validators.required),
      dateNaissance: new FormControl('', Validators.required),
      lieuNaissance: new FormControl('', Validators.required),
      adresse: new FormControl('', Validators.required),
      numerotlf: new FormControl('', Validators.required),
      personneResponsable: new FormControl('', Validators.required),
      tlfPersonneResp: new FormControl('', Validators.required),
      etablissementPrecedent: new FormControl('', Validators.required),
      classe: new FormControl('', Validators.required),
      parametrePaiement: new FormControl('', Validators.required),
      anneeAcademique: new FormControl('', Validators.required),
    });
  }



  onFormSubmit() {
    const elv: IEleve = this.createEleveobject(this.eleveFormGroup.value);
    const eleveParAnnee: IEleveParAnneeAcademique = this.eleveFormGroup.value;
    eleveParAnnee. eleve = elv;
    eleveParAnnee.statut = Alias.ELEVE;
    eleveParAnnee.createdBy = this.authService.getConnectedUser().sub;
    eleveParAnnee.createdDate = moment();
    eleveParAnnee.lastModifiedBy = this.authService.getConnectedUser().sub;
    eleveParAnnee.lastModifiedDate = moment();
    this.createInscription(eleveParAnnee);
  }


  createEleveobject(param): IEleve {
    const el: IEleve = {};
    el.createdBy = this.authService.getConnectedUser().sub;
    el.createdDate = moment();
    el.lastModifiedBy = this.authService.getConnectedUser().sub;
    el.lastModifiedDate = moment();
    el.statut = StatutEleve.ELEVE;
    el.nom = param.nom;
    el.prenom = param.prenom;
    el.sexe = param.sex;
    el.dateNaissance = moment(param.dateNaissance);
    el.lieuNaissance = param.lieuNaissance;
    el.sexe = param.sexe;
    el.adresse = param.adresse;
    el.numerotlf = param.numerotlf;
    el.personneResponsable = param.personneResponsable;
    el.tlfPersonneResp = param.tlfPersonneResp;
    el.etablissementPrecedent = param.etablissementPrecedent;
    // el.copieActeDeNaissance = false;
    // el.carnetScolaire = false;
    // el.deuxPhotosIdentitees = false;
    el.parametrePaiement = param.parametrePaiement;
    el.fraisInscription = el.parametrePaiement.fraisInscription;
    el.code = this.genarateCode(el.nom, el.prenom);
    return el;
  }



  getEleveResponse(eleveAcc: HttpResponse<IEleveParAnneeAcademique[]>) {
    this.eleveParAnneeAcademiques = eleveAcc.body; // this.feetList(resp.body);
   // this.eleveCount = this.eleveParAnneeAcademiques.length;

    this.eleveParAnneeAcademiques.forEach(elv => {
      this.anneAcademiques.set(elv.anneeAcademique.description, elv.anneeAcademique);
    });
  }


  createInscription(el: IEleveParAnneeAcademique) {
    el.createdBy = this.authService.getConnectedUser().sub;
    el.createdDate = moment();
    el.lastModifiedBy = this.authService.getConnectedUser().sub;
    el.lastModifiedDate = moment();

   // this.isSubmited = true;
    this.isSpinning = true;
    this.eleveparanneeacademiqueService.create(el).subscribe(() => {
    //  this.loading = true;
      this.onLoadEleve();
      this.ms.success('Inscription effectuée');
      this.onSwitchListInscription();
     // this.printModalite(etu);
      this.eleveFormGroup.reset();
    }, err => {
      this.ms.error('Désolé , Inscription N\'est pas effectuée');
      console.log('Désolé , Inscription N\'est pas effectuée, CAUSE ===> : ' + ' ' + err.error.detail);

      this.isSpinning = false;
     // this.isSubmited = false;

    }, () => {
      this.isSpinning = false;
     // this.isSubmited = false;
    });
  }




  /*getAllEleve() {
    this.eleveparanneeacademiqueService.getAllCourantEleve()
      .subscribe(resp => this.getEleveResponse(resp),
        err => {
          this.eleveParAnneeAcademiques = [];
          this.anneAcademiques = new Map<string, IAnneeAcademique>();
        });
  }*/



  arrayToBase64(imageData, contentTyPe) {
    let img = '';
    if (contentTyPe === null || contentTyPe === '' || imageData === null || imageData === '') {
      img = '../../../../assets/images/user.png';
    } else {
      img = 'data:' + contentTyPe + ';' + 'base64,' + imageData;
    }
    return img;
  }



  getDataType(base64textString) {
    if (base64textString && base64textString.length > 0) {
      let fileType = base64textString.split(';')[0];
      fileType = fileType.split(':')[1];
      return fileType;
    }
    return '';
  }





  getb64(image, contentTy) {
    return `data:${contentTy};base64,${image}`;
  }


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

  genarateCode(nom: string, prenom: string): string {
    const rand = Math.floor(Math.random() * 999) + 1;
    return nom.substr(0, 3).toUpperCase() + prenom.substr(0, 4).toUpperCase() + '-' + rand;
  }


  getEleveParAnneAcademique(annee: string): IEleveParAnneeAcademique[] {
    return this.eleveParAnneeAcademiques.filter(elv => elv.anneeAcademique.description === annee);
  }


  // Switch to New Inscription
  onSwitchListInscription() {
    this.route.navigate(['liste-eleve']);
  }


}
