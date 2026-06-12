import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IPaiementLog } from 'src/app/model/paiement-log.model';
import { PaiementlogService } from '../paiementlog.service';

@Component({
  selector: 'app-paiementlog',
  templateUrl: './paiementlog.component.html',
  styleUrls: ['./paiementlog.component.css']
})
export class PaiementlogComponent implements OnInit {

  paiemetLogs: IPaiementLog[];
    isSpinning = false;

  constructor(private actRoute: ActivatedRoute,
    private router: Router,
    private service: PaiementlogService) { }

  ngOnInit(): void {
    this.service.getAllByPaiementId(this.actRoute.snapshot.paramMap.get('id')).
    subscribe(resp => {
      this.paiemetLogs = resp.body;
    }, error => {
     // this.router.navigate(['etudiant', 'paiement']);
    });
  }


  onListPaiement() {
    this.router.navigate(['liste-paiement']);
  }

}
