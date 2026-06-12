import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {EleveParAnneeAcademique, IEleveParAnneeAcademique} from '../../../model/eleve-par-annee-academique.model';
import {IAnneeAcademique} from '../../../model/annee-academique.model';
import {ParametrePaiementService} from '../../parametre/parametre-paiement/parametre-paiement.service';
import {AnneeAcademiqueService} from '../../administration/annee-academique/annee-academique.service';
import {PromotionService} from '../../administration/promotion/promotion.service';
import {IParametrePaiement} from '../../../model/parametre-paiement.model';
import {ClasseService} from '../../administration/classe/classe.service';
import {IPromotion} from '../../../model/promotion.model';
import {IClasse} from '../../../model/classe.model';
import {EleveparanneeacademiqueService} from '../eleveparanneeacademique/eleveparanneeacademique.service';
import {HttpResponse} from '@angular/common/http';
import {Eleve} from '../../../model/eleve.model';
import {NgForm} from '@angular/forms';
import {Professeur} from '../../../model/professeur.model';
import {Report} from '../../../model/report';
import {StringResult} from "../../../model/stringResult";

@Component({
  selector: 'app-list-eleve',
  templateUrl: './list-eleve.component.html',
  styleUrls: ['./list-eleve.component.css']
})
export class ListEleveComponent implements OnInit {

  eleveParAnneeAcademiques: IEleveParAnneeAcademique[];
  anneAcademiques = new Map<string, IAnneeAcademique>();
  anneeAcademiques: IAnneeAcademique[];
  parametrePaiements: Array<IParametrePaiement> = [];

  promotions: IPromotion[];
  classes: IClasse[];

  isSpinning = false;
  countNumber: number;

  report: Report = new Report();
  reportName: StringResult = new StringResult();

  constructor(private router: Router,
              private parametrePaiementService: ParametrePaiementService,
              private anneeacademiqueService: AnneeAcademiqueService,
              private promotionService: PromotionService,
              private classeService: ClasseService,
              private eleveparanneeacademiqueService: EleveparanneeacademiqueService,
              private cdRef: ChangeDetectorRef) { }

  ngOnInit(): void {
   // this.eleveParAnneeAcademiques = [];
    this.loadAll();

  }



  // Switch to New Inscription
  onSwitchNewInscription() {
    this.router.navigate(['nouvelle-inscription']);
  }



  getEleveParAnneAcademique(annee: string): IEleveParAnneeAcademique[] {
    return this.eleveParAnneeAcademiques.filter(elv => elv.anneeAcademique.description === annee);
  }




  loadAll() {
    this.isSpinning = true;

    this.parametrePaiementService.query().subscribe(resp => {
      resp.body.forEach(modalite => {
        if (modalite.statutParametrePaiement === 'ACTIF') {
          this.parametrePaiements.push(modalite);
        }
      });
    });

    this.anneeacademiqueService.query().subscribe(resp => {
      this.anneeAcademiques = resp.body;
      this.isSpinning = false;

    });

    this.promotionService.query().subscribe(resp => {
      this.promotions = resp.body;
      this.isSpinning = false;

    });
    this.classeService.query().subscribe(resp => {
      this.classes = resp.body;
      this.isSpinning = false;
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


  getEleveResponse(eleveAcc: HttpResponse<IEleveParAnneeAcademique[]>) {
    this.eleveParAnneeAcademiques = eleveAcc.body; // this.feetList(resp.body);
    this.countNumber = this.eleveParAnneeAcademiques.length;
    this.eleveParAnneeAcademiques.forEach(elv => {
      this.anneAcademiques.set(elv.anneeAcademique.description, elv.anneeAcademique);
    });
  }


  onSwitchElveDetail(elv: Eleve) {
    this.router.navigate(['detail-eleve', elv.id]);
  }



  onSearch(f: NgForm) {
    let parametrePaiements = f.value.parametrePaiements;
    let classes = f.value.classes;
    let anneeAcademique = f.value.anneeAcademique;
    let nom = f.value.nom;
    let prenom = f.value.prenom;
    let code = f.value.code;
    this.isSpinning = true;
    if (f.value.nom === undefined) {
      nom = '';
    }
    if (f.value.prenom === undefined) {
      prenom = '';
    }
    if (f.value.code === undefined) {
      code = '';
    }
    if (f.value.parametrePaiements === undefined || f.value.parametrePaiements === null
        || f.value.parametrePaiements === '') {
      parametrePaiements = [];
    }
    if (f.value.classes === undefined || f.value.classes === null || f.value.classes === '') {
      classes = [];
    }
    if (f.value.anneeAcademique === undefined || f.value.anneeAcademique === null
     || f.value.anneeAcademique === '') {
      anneeAcademique = [];
    }
    this.eleveparanneeacademiqueService.getAllByEleveByParam(
      classes, code, nom, prenom, parametrePaiements, anneeAcademique
    ).finally(() => {
      this.isSpinning = false;
    }).subscribe(resp => this.getEleveResponse(resp), error => {
      this.eleveParAnneeAcademiques = [];
      this.anneAcademiques = new Map<string, IAnneeAcademique>();
      this.isSpinning = false;
      console.log('goggggg ==>', error);
    });
  }


  printPage(){
    this.report.name = 'eleveReport';
    this.eleveparanneeacademiqueService.printEleve(this.report).subscribe(
      res => {
        this.reportName = res;
        //this.eleveparanneeacademiqueService.downLoadFile(res, 'application/pdf');
      }, err => {
       // this.loading = false;
        console.log(err);
      });
      
  }


  // Update Professeur
  onUpdateEleve(elvP: EleveParAnneeAcademique) {
    this.router.navigate(['modifier-eleve', elvP.id]);
   // console.log('Professeur', this.eleveParAnneeAcademiques);
  }

}
