import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import { IPaiementDetails } from 'src/app/model/paiement-details.model';
import { IPaiement } from 'src/app/model/paiement.model';
import { PaiementService } from '../../paiement.service';
import { PaiementDetailsService } from '../paiement-details.service';

@Component({
  selector: 'app-paiement-details',
  templateUrl: './paiement-details.component.html',
  styleUrls: ['./paiement-details.component.css']
})
export class PaiementDetailsComponent implements OnInit {


  req: Subscription;

  isLoading = false;
  disabled = false;
  isVisible = false;
  isSpinning = false;
  visible = false;

  countNumber: number;

  paiementDetail: IPaiementDetails;
  paiementDetails: IPaiementDetails[];

  paiement: IPaiement;


  listPaiementDetails: IPaiementDetails[];


  // anneeAcad: IAnneeAcademique;
 // matiere: IMatiere;


  switchValue = false;
  idPaiementDetail;


  constructor(private actRoute: ActivatedRoute,
    private router: Router,
    private paiementDetailService: PaiementDetailsService,
    private paiementService: PaiementService,
    private authService: AuthService,
    private ms: NzMessageService) { }

  ngOnInit(): void {
    this.searchPaiementId();
  }




  searchPaiementId() {
    this.isSpinning = true;
    this.idPaiementDetail = this.actRoute.snapshot.paramMap.get('id');
    this.req = this.paiementDetailService.find(this.idPaiementDetail).finally(() => {
    }).subscribe(res => {
      this.paiementDetail  = res.body;
      this.isSpinning = false;

    //  this.onLoadCoursFilter(this.groupe.classe);
      this.loadProgrammationCoursParGroupe(res.body.id);

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }



  loadProgrammationCoursParGroupe(idGroupe: number) {
    // console.log('loadProgrammationCoursParGroupe');
   //  this.loadingSearch = true;
     this.paiementDetailService.getAllByPaiement(idGroupe).finally(() => {
      // this.loadingSearch = false;
     }).subscribe(res => {
     //  const session = this.isSessionI ? 'I' : 'II';
       this.listPaiementDetails = res.body;
       console.log('res', res);
     }, err => {
       console.log('err', err);
     });
   }

}
