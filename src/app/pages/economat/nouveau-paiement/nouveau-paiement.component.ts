import { Component, OnInit } from '@angular/core';
import {EleveparanneeacademiqueService} from '../../eleve/eleveparanneeacademique/eleveparanneeacademique.service';
import {AuthService} from '../../../auth/auth.service';
import {EleveService} from '../../eleve/eleve.service';
import {NzMessageService} from 'ng-zorro-antd';
import {ClasseService} from '../../administration/classe/classe.service';
import {IEleveParAnneeAcademique} from '../../../model/eleve-par-annee-academique.model';
import {IEleve} from '../../../model/eleve.model';
import {IAnneeAcademique} from '../../../model/annee-academique.model';
import {IPromotion} from '../../../model/promotion.model';
import {IClasse} from '../../../model/classe.model';
import {AnneeAcademiqueService} from '../../administration/annee-academique/annee-academique.service';
import {IParametrePaiement, Statut} from '../../../model/parametre-paiement.model';
import * as moment from 'moment';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {IPaiement} from '../../../model/paiement.model';
import {PaiementService} from '../paiement.service';
import {ActivatedRoute, Router} from '@angular/router';
import {IPaiementDetails} from '../../../model/paiement-details.model';
import {PaiementDetailsService} from '../paiementdetails/paiement-details.service';
import { IPaiementDTOList } from 'src/app/model/dto/PaiementDTOList';
import { Subscription } from 'rxjs';
import { PaiementlogService } from '../paiementlog/paiementlog.service';
import { IPaiementLog } from 'src/app/model/paiement-log.model';


@Component({
  selector: 'app-nouveau-paiement',
  templateUrl: './nouveau-paiement.component.html',
  styleUrls: ['./nouveau-paiement.component.css']
})


export class NouveauPaiementComponent implements OnInit {

  eleveParAnneeAcademique: IEleveParAnneeAcademique;
  eleveParAnneeAcademiques: IEleveParAnneeAcademique[];
  eleves: IEleve[];
  anneeAcademiques: IAnneeAcademique[];
  classes: IClasse[];
  isSpinning = false;

  ipaiement: IPaiement = {};
  paieFormGroup: FormGroup;

  paiements: IPaiement[];
  paiementsParEtudiant: IPaiement[];
  paiementNonAquiteToUpdate: IPaiement;
  paiementDetails: IPaiementDetails[];
  paiement: IPaiement;

  paiementDet: IPaiementDetails;


  paiementslIst: IPaiementDTOList[];

  idPaiement;
  reqSub: Subscription;

  paiemetLogs: IPaiementLog[];

  percent = 0;


  constructor(private eleveParAnneeAcademiqueService: EleveparanneeacademiqueService,
              private authSevice: AuthService,
              private router: Router,
              private eleveService: EleveService,
              private actRoute: ActivatedRoute,
              private ms: NzMessageService,
              private paiementService: PaiementService,
              private service: PaiementlogService,
              private paiementDetailsService: PaiementDetailsService,
              private anneeacademiqueService: AnneeAcademiqueService,
              private classeService: ClasseService) { }

  ngOnInit(): void {
    this.eleveParAnneeAcademiques = [];
    this.eleveParAnneeAcademique = {};
    this.onLoadAll();
    this.idPaiement = this.actRoute.snapshot.paramMap.get('id');
    
    console.log('ID ==>', this.idPaiement);

this.searchPaiementId();
this.createForm();


this.service.getAllByPaiementId(this.actRoute.snapshot.paramMap.get('id')).
subscribe(resp => {
  this.paiemetLogs = resp.body;
}, error => {
});

this.paiementDetailsService.getAllByPaiement(this.actRoute.snapshot.paramMap.get('id')).
subscribe(resp => {
  this.paiementDetails = resp.body;
}, error => {
});

//this.onLoadPaiementDetail();

this.increase();

  }



    // Search Paiement Id
    searchPaiementId() {
      this.idPaiement = this.actRoute.snapshot.paramMap.get('id');
  
      this.isSpinning = true;
      this.reqSub = this.paiementService.find(this.idPaiement).finally(() => {
      }).subscribe(res => {
        this.paiement = res.body;
        this.isSpinning = false;  
      }, error => {
        console.log('ERROR HERE =>', error);
      });
    }
  


  onLoadAll() {
    this.isSpinning = true;
    this.eleveParAnneeAcademiqueService.query().subscribe(resp => {
      this.eleveParAnneeAcademiques = resp.body;
      this.isSpinning = false;
    }, error => {
      this.eleveParAnneeAcademiques = [];
      console.log('errror in load annee academique');
    });
    this.eleveService.query().subscribe(resp => {
      this.eleves = resp.body;
    });
    this.anneeacademiqueService.query().subscribe(resp => {
      this.anneeAcademiques = resp.body;
    });
    this.classeService.query().subscribe(resp => {
      this.classes = resp.body;
    });
    this.service.query().subscribe(resp=>{
      this.paiemetLogs = resp.body;
    })

    this.createForm();
  }


  savePaiement() {
    this.isSpinning = true   
    this.paiementService.create(this.idPaiement, this.paieFormGroup.value.montant).finally(() => {
    }).subscribe(res => {
     // this.onListPaiement();
      this.ms.success('Paiement enregistré avec succès');
      this.onLoadAll();
      this.isSpinning = false;

    }, error => {
      this.ms.error('Désolé, Paiement N\'est pas enregistré');
      console.log('ERROR HERE', error);
      this.isSpinning = false;

    });
  }


  // Create Form
  createForm() {
    this.paieFormGroup = new FormGroup({
      montant: new FormControl('', Validators.required),
    });

  }


  genarateCode(): string {
    const rand = Math.floor(Math.random() * 999) + 1;
    return 'PAIE' + '-' + rand;
  }


  onListPaiement() {
    this.router.navigate(['liste-paiement']);
  }



  public showDetails(paiement: IPaiement) {
    
    // paiement.isLoading = true;
     this.paiementDetailsService.getAllByPaiement(paiement.id)
       .subscribe(resp => {
         paiement.paiementDetails = resp.body;
        // paiement.toggle = true;
 
         // this.processDetails(resp.body, paiement);
 
       //  console.log('P D',this.processDetails(resp.body, paiement));
         
 
        // this.loading = false;
       }, error => {
        // this.loading = false;
       }).add(() =>{
 // paiement.isLoading = false;
       });
   }



   onLoadPaiementDetail() {
    this.isSpinning = true;
    this.paiementDetailsService.query().subscribe(resp => {
      this.paiementDetails = resp.body;
      // this.countNumber = this.paiements.length;
      console.log('PAYMENT DATA', this.paiementDetails);
    });
  }


  increase(): void{
    this.percent = this.percent + 10
    if (this.percent > 2500) {
      this.percent = 2500
    }

  }

}
