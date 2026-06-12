import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';
import {AuthService} from '../../../auth/auth.service';
import {NzMessageService} from 'ng-zorro-antd';
import {Subscription} from 'rxjs';
import {IClasse} from '../../../model/classe.model';
import {IAnneeAcademique} from '../../../model/annee-academique.model';
import {IParametrePaiement} from '../../../model/parametre-paiement.model';
import {FormGroup, NgForm} from '@angular/forms';
import {IEleve} from '../../../model/eleve.model';
import {EleveparanneeacademiqueService} from '../../eleve/eleveparanneeacademique/eleveparanneeacademique.service';
import {EleveService} from '../../eleve/eleve.service';
import {PaiementService} from '../paiement.service';
import {AnneeAcademiqueService} from '../../administration/annee-academique/annee-academique.service';
import {ClasseService} from '../../administration/classe/classe.service';
import {IEleveParAnneeAcademique} from '../../../model/eleve-par-annee-academique.model';
import {IPaiementDetails, PaiementDetails} from '../../../model/paiement-details.model';
import {IPaiement, Paiement} from '../../../model/paiement.model';
import {PaiementDetailsService} from '../paiementdetails/paiement-details.service';
import {IPaiementDTOList} from '../../../model/dto/PaiementDTOList';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-list-paiement',
  templateUrl: './list-paiement.component.html',
  styleUrls: ['./list-paiement.component.css']
})
export class ListPaiementComponent implements OnInit {

  req: Subscription;
  isSpinning = false;
  paiements: any[];
  classes: IClasse[];
  anneeAcademiques: IAnneeAcademique[];
  elevesparAnn: IEleveParAnneeAcademique[];
  paramPaiements: IParametrePaiement[];
  eleves: IEleve[];

  optionValue = 'REGULIER';
  countNumber: number;

  paiementDetails: IPaiementDetails[];
  paiement: IPaiement;

  paiementslIst: IPaiementDTOList[];


  frameContentData: any = '<html></html>';



  constructor(private router: Router,
              private authService: AuthService,
              private eleveParAnneeAcademiqueService: EleveparanneeacademiqueService,
              private eleveService: EleveService,
              private ms: NzMessageService,
              private paiementService: PaiementService,
              private anneeacademiqueService: AnneeAcademiqueService,
              private classeService: ClasseService,
              private domSan: DomSanitizer,
              private paiementDetailsService: PaiementDetailsService) {
  }

  ngOnInit(): void {
  //  this.paiementslIst = [];
    this.onLoadAll();
  //  this.showDetails(this.paiement);
  }


  expandSet = new Set<number>();
  onExpandChange(id: number, checked: boolean): void {
    if (checked) {
      this.expandSet.add(id);
    } else {
      this.expandSet.delete(id);
    }
  }



  // Switch to New Professeur
  onSwitchNewPaiement() {
    this.router.navigate(['nouveau-paiement']);
  }


  onLoadAll() {
    this.isSpinning = true;
    this.eleveParAnneeAcademiqueService.query().subscribe(resp => {
      this.elevesparAnn = resp.body;
      this.isSpinning = false;
    }, error => {
      this.elevesparAnn = [];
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
    this.paiementService.query().subscribe(resp => {
      this.paiements = resp.body;
      this.countNumber = this.paiements.length;
      console.log('PAYMENT DATA', this.paiements);
    });
  }


  private processDetails(items: any[] , paiement: IPaiement) {
    this.paiementDetails = items;
    // paiement.isShow = true;
  }


  public showDetails(paiement: IPaiement) {
   if(paiement.isLoading){
      return;
   }

   if(paiement.toggle){
   
   paiement.toggle = false;
    return;
 }
    paiement.isLoading = true;
    this.paiementDetailsService.getAllByPaiement(paiement.id)
      .subscribe(resp => {
        paiement.paiementDetails = resp.body;
        paiement.toggle = true;

        // this.processDetails(resp.body, paiement);

        console.log('P D',this.processDetails(resp.body, paiement));
        

       // this.loading = false;
      }, error => {
       // this.loading = false;
      }).add(() =>{
paiement.isLoading = false;
      });
  }




  

  onNewPayment(id) {
    this.router.navigate(['newPaiement', id]);
  }


  onViewDetais(id) {
    this.router.navigate(['paiementDetails', id]);
  }




  onSearchPaiement(f: NgForm) {
    this.isSpinning = true;
    let anneeAcademiques = f.value.anneeAcademiques;
    let code = f.value.code;
    let classes = f.value.classes;
    let parametrePaiements = f.value.parametrePaiements;
    let status = f.value.status;
    if (anneeAcademiques === '' || anneeAcademiques === undefined) {
      anneeAcademiques = [];
    }
    if (code === undefined || code === null) {
        code = '';
    }
    if (classes === '' || classes === undefined) {
        classes = [];
    }
    if (parametrePaiements === '' || parametrePaiements === undefined) {
        parametrePaiements = [];
    }
    if (status === '' || status === undefined) {
        status = [];
    }
    this.paiementService.getAllByParam(anneeAcademiques, code, classes, parametrePaiements, status)
      .subscribe(resp => {
      this.paiementslIst = resp.body;
      this.isSpinning = false;
    }, error => {
      this.isSpinning = false;
     // this.toast('danger', error.error.detail);
    });
  }


  showLog(paiementId) {
    this.router.navigate(['paiementLog', paiementId]);
  }





  print(paiement: IPaiementDTOList){
    const frame = document.getElementById('frame-print') as HTMLIFrameElement;
    this.frameContentData = this.domSan.bypassSecurityTrustHtml(this.generateHtmlData(paiement));
    frame.contentWindow.print();

    console.log('PAIEMENT PRINT HERE ===>', paiement);

  }
  
  
  
  generateHtmlData(params: any): string {
    return ` 
    <div class="container-fluid">

  <div class="row no-gutters">

    <div style="text-align: center"
     class="col">

    <img
    width="70px"
    src="../../assets/img_ils.png"
    alt="logotipo"
    class="img_ils">

      <h1 style="color: #546E7A; text-align: center"> Institut La Seve </h1>
      <p style="color: #546E7A; text-align: center"> Cogitare magnum et iluminare </p>
      <p style="color: #546E7A; text-align: center"; font-size="10px"> #22, Marin, Croix des Bouquets </p>
      <p style="color: #546E7A; text-align: center"> www.ils.edu | +509 43 12 2354 </p>

    </div>

  </div>

  <div class="row no-gutters">
    <div class="col">
     
    </div>

    <br/>
    <br/>
    <br/>


    <div class="col">
      <h2 style="text-align: center">Fiche de Paiement</h2>
      <p>Nom :  ${params?.nomEleve} </p>           <p>Prenom : ${params?.prenomEleve} </p>     <p>Classe : ${params?.nomClasse}  </p>    
      <p>Annee Academique :  ${params?.anneeAcademique} </p>        <p>Montant Annuelle A Verser :  ${params?.aVerser} </p>


      <p>Annee Academique :  ${params?.anneeAcademique} </p>


      <p>STAT :  ${params?.paiementDetails?.statut} </p>



      <!-- <div class="address">
        <p>geral@nreparacoes.com</p>
        <p>Av. Dr. Ribeiro de Magalhães, 1391</p>
        <p>Centro Comercial 123, Loja BD</p>
        <p>4610-108 Felgueiras</p>
      </div>
    </div>
  </div> -->



  <table width="100%">

  <thead>
  <tr>
  <th>Date</th>
  <th>Description</th>
  <th>Montant Averser</th>
  <th>Versement</th>
  <th>Balance</th>
  <th>Statut</th>
  </tr>
   </thead>
  
   <tbody> 
   <tr *ngFor="let paiementDet of paiementDetails">
        
        </tr>
   </tbody>
  
  </table>


  
  
  
  
  
  
  
  <!-- <div class="row no-gutters items-group">
    <div class="col-3 label">
      <p>Cliente:</p>
      <p>Contacto:</p>
    </div> -->

  </div>
</div>
     `
    }


  

}
