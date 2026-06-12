import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {PromotionService} from '../../promotion/promotion.service';
import {AnneeAcademiqueService} from '../../annee-academique/annee-academique.service';
import {AuthService} from '../../../../auth/auth.service';
import {NzMessageService, NzModalRef, NzModalService} from 'ng-zorro-antd';
import {ProgrammationHoraireService} from '../programmation-horaire/programmation-horaire.service';
import {HoraireService} from '../horaire.service';
import {Subscription} from 'rxjs';
import {IPromotion} from '../../../../model/promotion.model';
import {IClasse} from '../../../../model/classe.model';
import {ISection} from '../../../../model/section.model';
import {IProfesseur} from '../../../../model/professeur.model';
import {IMatiere} from '../../../../model/matiere.model';
import {ProfesseurService} from '../../../professeur/professeur.service';
import {MatiereService} from '../../matiere/matiere.service';
import {NgForm} from '@angular/forms';
import {IProgrammationCours} from '../../../../model/programmation-cours.model';
import {IGroupe} from '../../../../model/groupe.model';
import {IAnneeAcademique} from '../../../../model/annee-academique.model';
import {ICours} from '../../../../model/cours.model';
import {CoursService} from '../../cours/cours.service';
import {ClasseService} from '../../classe/classe.service';
import * as moment from 'moment';

@Component({
  selector: 'app-liste-horaire',
  templateUrl: './liste-horaire.component.html',
  styleUrls: ['./liste-horaire.component.css']
})
export class ListeHoraireComponent implements OnInit {

  programmationCours: IProgrammationCours[];
  programmationCour: IProgrammationCours;
  currentAccount: any;
  reqSub: Subscription;
  groupe: IGroupe;

  anneeAcademiques: IAnneeAcademique[];
  cours: ICours[];
  classes: IClasse[];
  professeurs: IProfesseur[];
  isSpinning = false;
  tmpCour: ICours;
  listProgCourSess: IProgrammationCours[];
  tmpCourFiltered: ICours[];


  tplModal: NzModalRef;
  tplModalButtonLoading = false;
  htmlModalVisible = false;
  disabled = false;

  countNumber: number;

  isVisible = false;
  visible = false;
  matiere: IMatiere[];

  idGroupe;


  constructor(private programmationCoursService: HoraireService,
              private actRoute: ActivatedRoute,
              private router: Router,
              private serviceGroupe: ProgrammationHoraireService,
              private authService: AuthService,
              private serviceAnneeAcademique: AnneeAcademiqueService,
              private servicecours: CoursService,
              private professeurService: ProfesseurService,
              private classeService: ClasseService,
              private modalService: NzModalService,
              private matiereService: MatiereService,
              private ms: NzMessageService) { }

  ngOnInit(): void {
    this.programmationCour = {};
    this.programmationCours = [];
    this.onLoad();
    this.searchGroupeId();
  }


  onLoad() {
    /*const idGroupe = this.actRoute.snapshot.paramMap.get('idGroupe');
    if (idGroupe) {
      console.log('CLASSE ID', idGroupe);
      this.getGroupe(idGroupe);
    } else {
      this.router.navigate(['liste-programmation-cours']);
    }*/
    this.programmationCoursService.query().subscribe(resp => {
      this.programmationCours = resp.body;
    });
    this.serviceAnneeAcademique.query().subscribe(resp => {
      this.anneeAcademiques = resp.body;
    });
    this.classeService.query().subscribe(resp => {
      this.classes = resp.body;
    });
  }


  searchGroupeId() {
    this.isSpinning = true;
    this.idGroupe = this.actRoute.snapshot.paramMap.get('id');
    this.reqSub = this.serviceGroupe.find(this.idGroupe).finally(() => {
    }).subscribe(res => {
      this.groupe = res.body;
      this.isSpinning = false;

      this.onLoadCoursFilter(this.groupe.classe);
      this.loadProgrammationCoursParGroupe(res.body.id);

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }


  getGroupe(id) {
    this.serviceGroupe.find(id).subscribe(resp => {
      this.groupe = resp.body;
      console.log('CLASSE ID', this.groupe.id);

      this.onLoadCoursFilter(this.groupe.classe);
      this.loadProgrammationCoursParGroupe(resp.body.id);
    }, err => {
      console.log('error in load groupe', err.error.detaail);
    });
  }


  onLoadCoursFilter(classe: IClasse) {
    this.servicecours.getAllByClasse(classe.id).subscribe(resp => {
      this.cours = resp.body;
      this.countNumber = this.cours.length;
      console.log('CLASSE ID', classe.id);
      this.tmpCourFiltered = [...resp.body];
    });
  }

  
  onDelete(id: number) {
    console.log(id);
  //  if (confirm(`Are you sure to delete this object ?`)) {
      this.isSpinning = true;
      this.programmationCoursService.delete(id)
        .subscribe(res => {
          this.isSpinning = false;
          this.onLoad();
          this.searchGroupeId();
          this.loadProgrammationCoursParGroupe(id);
        }, err => {
          this.isSpinning = false;
        });
  //  }
  }


  onFilterCours(event) {
    this.filterCours(event.target.value.toLowerCase());
  }


  filterCours(filter) {
    this.cours = this.tmpCourFiltered.filter(function(cour) {
      return cour.description.toLowerCase().indexOf(filter) >= 0 ||
        cour.description.toLowerCase() === filter ||
        cour.code.indexOf(filter) >= 0 ||
        cour.code.toLowerCase() === filter || !filter;
    });
  }


  loadProgrammationCoursParGroupe(idGroupe: number) {
   // console.log('loadProgrammationCoursParGroupe');
  //  this.loadingSearch = true;
    this.programmationCoursService.getAllByGroupeId(idGroupe).finally(() => {
     // this.loadingSearch = false;
    }).subscribe(res => {
    //  const session = this.isSessionI ? 'I' : 'II';
      this.listProgCourSess = res.body;
      console.log('res', res);
    }, err => {
      console.log('err', err);
    });
  }
  

  onAddHoraire(formData) {
    this.isSpinning = true;
    const progCour: IProgrammationCours = formData.value;
    progCour.coefficient = 100;
    progCour.createdBy = this.authService.getConnectedUser().sub;
    progCour.createdDate = moment();
    progCour.lastModifiedBy = this.authService.getConnectedUser().sub;
    progCour.lastModifiedDate = moment();

    this.programmationCoursService.create(progCour).finally(() => {
      this.isSpinning = false;
    }).subscribe(res => {
      console.log('res', res);

      this.loadProgrammationCoursParGroupe(this.groupe.id);
      this.modalService.closeAll();
    }, err => {
      console.log('err', err);
    });
  }

  onListProgrammationCours(){
    this.router.navigate(['liste-programmation-cours']);
  }

  getProfesseurByCours(id: number): IProfesseur[] {
    this.professeurService.getAllByCours(id).subscribe(resp => {
      return resp.body;
    }, error => {
      return [];
      console.log('error in load professeur by cours', error);
    });
    return [];
  }


  onSearch(f: NgForm) {
    this.isSpinning = true;
    const data = f.value;
    let code = data.code;
    let description = data.description;
    if (code === undefined || code === null) {
      code = '';
    }
    if (description === undefined || description === null) {
      description = '';
    }
    this.servicecours.getAllByParams(code, description).subscribe(resp => {
      this.cours = resp.body;
      this.isSpinning = false;
      
    }, error => {
      console.log('ERROR HERE ===>', error);
      this.isSpinning = false;
      /* this.alert  = {
         type: 'danger',
         message: 'Erreur, ' + error.error.detail
       };*/
    });
  }


 /* onLoad(){
    const idProgrammationH = this.actRoute.snapshot.paramMap.get('idProgrammationH');
    if (idProgrammationH){
      this.searchProgrammationHoraireId(idProgrammationH);
    }
  }*/

 /* // Search ProgrammationHoraire Id
  searchProgrammationHoraireId(id) {
    this.isSpinning = true;
    this.reqSub = this.programmationHoraireService.find(id).finally(() => {
    }).subscribe(res => {
      this.programmationHoraire = res.body;
      this.loadAllHoraireByProgrammationHoraire(res.body.id);
      this.isSpinning = false;

      console.log('PROGRAMMATION HOD ID =>', this.programmationHoraire.id);

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }
*/

/*  // Load Horaire
  loadHoraire() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.req = this.horaireService.query().finally( () => {

    }).subscribe(res => {
      this.horaire = res.body;
      this.isSpinning = false;

      // this.total = this.matiere.length;
      console.log('HORAIRE', this.horaire);

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }*/



  /*// Load All Professeur
  loadAllProfesseur() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.req = this.professeurService.query().finally( () => {

    }).subscribe(res => {
      this.professeur = res.body;
      this.isSpinning = false;

      console.log('Professeur', this.professeur);

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }*/



  /*loadAllMatiere() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.req = this.matiereService.query().finally( () => {

    }).subscribe(res => {
      this.matiere = res.body;
      this.isSpinning = false;

      console.log('Matiere', this.professeur);

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }*/


  /*loadAllHoraireByProgrammationHoraire(idProH) {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.req = this.horaireService.getAllByProgrammationHoraireId(idProH).finally( () => {

    }).subscribe(res => {
      this.matiere = res.body;
      this.isSpinning = false;

      console.log('HORAIRE BY PROGRAMMATIONH ID ', this.professeur);

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }
*/


 /* onSubmitFormHoraire(fHoraire: NgForm) {
    this.isLoading = true;
    const formfHoraire: IHoraire = fHoraire.value;
    formfHoraire.createdBy = this.authService.getConnectedUser().sub;
    formfHoraire.createdDate = moment();
    formfHoraire.lastModifiedBy = this.authService.getConnectedUser().sub;
    formfHoraire.lastModifiedDate = moment();
    formfHoraire.jour = fHoraire.value.jour;
    formfHoraire.heureDebut = fHoraire.value.heureDebut;
    formfHoraire.heureFin = fHoraire.value.heureFin;
    formfHoraire.heureFin = fHoraire.value.heureFin;
    formfHoraire.matiere = fHoraire.value.matiere;
    formfHoraire.professeur = fHoraire.value.professeur;
    this.horaireService.create(formfHoraire).finally(() => {
    }).subscribe(res => {
      this.isLoading = false;
      this.ms.success('Cour enregistré avec succès');
      this.loadHoraire();
     // this.classeCount();

      console.log('ERROR HERE', formfHoraire);
    }, error => {
      this.ms.error('Désolé, Cour N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }*/

  handleOk(): void {
    this.modalService.closeAll();
   // this.loadHoraire();
  }

  handleCancel(): void {
    this.isVisible = false;
  }

  showModal(cou) {
    this.tmpCour = cou;
    this.professeurService.getAllByCours(this.tmpCour?.id).subscribe(resp => {
      this.professeurs = resp.body;
     /* this.modalService.open(content).result.then((result) => {
        this.closeResult = `Closed with: ${result}`;
      }, (reason) => {
        this.tmpCour = null;
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      });*/
    });
    this.isVisible = true;
  }



  open(): void {
    this.visible = true;
  }

  close(): void {
    this.visible = false;
  }


}
