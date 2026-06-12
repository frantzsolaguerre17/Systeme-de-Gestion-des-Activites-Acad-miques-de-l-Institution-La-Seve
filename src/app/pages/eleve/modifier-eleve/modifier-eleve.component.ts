import {Component, OnInit} from '@angular/core';
import {Subscription} from 'rxjs';
import {IEleve, StatutEleve} from '../../../model/eleve.model';
import {IClasse} from '../../../model/classe.model';
import {EleveparanneeacademiqueService} from '../eleveparanneeacademique/eleveparanneeacademique.service';
import {EleveService} from '../eleve.service';
import {AuthService} from '../../../auth/auth.service';
import {ParametrePaiementService} from '../../parametre/parametre-paiement/parametre-paiement.service';
import {AnneeAcademiqueService} from '../../administration/annee-academique/annee-academique.service';
import {PromotionService} from '../../administration/promotion/promotion.service';
import {NzMessageService} from 'ng-zorro-antd';
import {ClasseService} from '../../administration/classe/classe.service';
import {ActivatedRoute, Router} from '@angular/router';
import {IAnneeAcademique} from '../../../model/annee-academique.model';
import {IParametrePaiement} from '../../../model/parametre-paiement.model';
import {FormGroup, NgForm} from '@angular/forms';
import {NO_IMAGE_DEFAULT} from '../../../constant';
import {EleveParAnneeAcademique, IEleveParAnneeAcademique} from '../../../model/eleve-par-annee-academique.model';
import {IPromotion} from '../../../model/promotion.model';
import {IPaiement} from '../../../model/paiement.model';
import * as moment from 'moment';

@Component({
  selector: 'app-modifier-eleve',
  templateUrl: './modifier-eleve.component.html',
  styleUrls: ['./modifier-eleve.component.css']
})
export class ModifierEleveComponent implements OnInit {

  reqSub: Subscription;
  eleve: IEleve;
  isSpinning = false;
  idEleve;

  classes: IClasse[];
  classe: IClasse;


  anneAcademiques = new Map<string, IAnneeAcademique>();
  // etudiants: IEtudiant[];
  parametrepaiements: Array<IParametrePaiement> = [];

  eleveFormGroup: FormGroup;
  // isSubmited: boolean;
  // isDataNaissanceInvalid = false;
  base64TextString = NO_IMAGE_DEFAULT;


  eleveParAnneeAcademiques: IEleveParAnneeAcademique[];
  eleveParAnneeAcademique: IEleveParAnneeAcademique;
  anneeAcademiques: IAnneeAcademique[];
  promotions: IPromotion[];

  paiement: IPaiement;

  constructor(private eleveparanneeacademiqueService: EleveparanneeacademiqueService,
              private eleveService: EleveService,
              private authService: AuthService,
              private parametrePaiementService: ParametrePaiementService,
              private anneeacademiqueService: AnneeAcademiqueService,
              private promotionService: PromotionService,
              private ms: NzMessageService,
              private actRoute: ActivatedRoute,
              private classeService: ClasseService,
              private router: Router) { }

  ngOnInit(): void {
    this.loadAll();
    this.searchEleveId();
  }


  // Search Eleve Id
  searchEleveId() {
    this.idEleve = this.actRoute.snapshot.paramMap.get('id');
    this.isSpinning = true;
    this.reqSub = this.eleveparanneeacademiqueService.find(this.idEleve).finally(() => {
    }).subscribe(res => {
      this.eleveParAnneeAcademique = res.body;
      this.isSpinning = false;
    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }



  // Switch to List Eleve
  onSwitchToListEleve() {
    this.router.navigate(['liste-eleve']);
  }


  // Submit Update Eleve
  onSubmitUpdateEleve(eleveUpdateForm: NgForm) {
    this.isSpinning = true;

    const elv: IEleve = this.createEleveobject(eleveUpdateForm.value);

    const tmpEleve: EleveParAnneeAcademique = eleveUpdateForm.value;

    tmpEleve.eleve = elv;
    tmpEleve.lastModifiedBy = this.authService.getConnectedUser().sub;
    tmpEleve.lastModifiedDate = moment();
    tmpEleve.createdBy = this.authService.getConnectedUser().sub;
    tmpEleve.createdDate = moment();
    tmpEleve.eleve.code = this.genarateCode(tmpEleve.eleve.nom, tmpEleve.eleve.prenom);
    tmpEleve.eleve.nom = eleveUpdateForm.value.nom;
    tmpEleve.eleve.prenom = eleveUpdateForm.value.prenom;
    tmpEleve.eleve.sexe = eleveUpdateForm.value.sexe;
    tmpEleve.eleve.adresse = eleveUpdateForm.value.adresse;
    tmpEleve.eleve.dateNaissance = eleveUpdateForm.value.dateNaissance;
    tmpEleve.eleve.lieuNaissance = eleveUpdateForm.value.lieuNaissance;
    tmpEleve.eleve.numerotlf = eleveUpdateForm.value.numerotlf;
    tmpEleve.eleve.personneResponsable = eleveUpdateForm.value.personneResponsable;
    tmpEleve.eleve.tlfPersonneResp = eleveUpdateForm.value.tlfPersonneResp;
    tmpEleve.eleve.etablissementPrecedent = eleveUpdateForm.value.etablissementPrecedent;
    tmpEleve.eleve.parametrePaiement = eleveUpdateForm.value.parametrePaiement;
    tmpEleve.anneeAcademique = eleveUpdateForm.value.anneeAcademique;
    tmpEleve.eleve.statut = StatutEleve.ELEVE;

    this.reqSub = this.eleveparanneeacademiqueService.update(tmpEleve).finally(() => {
    }).subscribe(res => {
      this.ms.success('Inscription Modifié');
      console.log('ELEVE PAR ANN ===>', tmpEleve);

      this.onSwitchToListEleve();
      this.isSpinning = false;
    }, error => {
      console.log('ERROR HERE ===>', error);
      console.log('ELEVE PAR ANN ===>', tmpEleve);

      this.ms.error('Erreur, Inscription Non Modifié');
    });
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
  //  this.onLoadEleve();
  }



  compareWithEntity(param1: any, param2: any): boolean{
    if (param1 && param2){
      return param1.id === param2.id;
    } else {
      return false;
    }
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
   // el.code = el.code;
    return el;
  }


  genarateCode(nom: string, prenom: string): string {
    const rand = Math.floor(Math.random() * 999) + 1;
    return nom.substr(0, 3).toUpperCase() + prenom.substr(0, 4).toUpperCase() + '-' + rand;
  }


}
