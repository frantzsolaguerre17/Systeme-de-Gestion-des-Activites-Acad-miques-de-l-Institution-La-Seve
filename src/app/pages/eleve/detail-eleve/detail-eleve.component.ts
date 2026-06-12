import {Component, Input, OnInit} from '@angular/core';
import {IEleveParAnneeAcademique} from '../../../model/eleve-par-annee-academique.model';
import {IEleve} from '../../../model/eleve.model';
import {EleveService} from '../eleve.service';
import {ActivatedRoute, Router} from '@angular/router';
import {EleveparanneeacademiqueService} from '../eleveparanneeacademique/eleveparanneeacademique.service';
import {Subscription} from 'rxjs';

@Component({
  selector: 'app-detail-eleve',
  templateUrl: './detail-eleve.component.html',
  styleUrls: ['./detail-eleve.component.css']
})
export class DetailEleveComponent implements OnInit {

 // eleveParAnneeAcademiques: IEleveParAnneeAcademique[];
  eleveParAnn: IEleveParAnneeAcademique;

  elvParAnneeAcademiques: IEleveParAnneeAcademique[];
  eleveShortInfo = '';
  errorMessage: string;
  elv: string;
 // loading = false;

  isSpinning = false;

  idEleve;
  reqSub: Subscription;



  constructor(private eleveParAnneAcadService: EleveparanneeacademiqueService,
              private router: Router,
              private eleveService: EleveService,
              private actRoute: ActivatedRoute) { }

  ngOnInit(): void {

    this.loadAll();
    this.searchEleveId();


  /*  if (this.elvParAnneeAcademiques  && this.elvParAnneeAcademiques.length > 0) {
      this.eleve = this.elvParAnneeAcademiques[0].eleve;*/


   // }
  }


  // Switch to New Inscription
  onSwitchListInscription() {
    this.router.navigate(['liste-eleve']);
  }


  // Search Section Id
  searchEleveId() {
    this.isSpinning = true;
    this.idEleve = this.actRoute.snapshot.paramMap.get('id');
    this.reqSub = this.eleveParAnneAcadService.find(this.idEleve).finally(() => {
    }).subscribe(res => {
      this.eleveParAnn = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }




  loadAll() {
    this.  isSpinning = true;
    this.eleveParAnneAcadService.getAllByIdEleve(this.actRoute.snapshot.paramMap.get('id')).subscribe(resp => {
        this.isSpinning = false;
        this.elvParAnneeAcademiques = resp.body;
        if (this.elvParAnneeAcademiques.length > 0) {
          this.eleveShortInfo = this.elvParAnneeAcademiques[0].eleve.code
            + '  ' + this.elvParAnneeAcademiques[0].eleve.nom
            + '  ' + this.elvParAnneeAcademiques[0].eleve.prenom
            + '  ' + this.elvParAnneeAcademiques[0].classe.nom;

         // console.log('HERE ===>' + this?.elevParAnneeAcademiques);
        } else {
          this.eleveShortInfo = undefined;
        }
      }, err => {
        this.errorMessage = err.error.detail;
        this.eleveShortInfo = undefined;
        this.  isSpinning = false;
      }
    );
  }

}
