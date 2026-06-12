import { Component, OnInit } from '@angular/core';
import {
  EmptyConfig,
  NzMessageService,
  NzModalRef,
  NzModalService, NzTableFilterFn, NzTableFilterList,
  NzTableSortFn,
  NzTableSortOrder
} from 'ng-zorro-antd';
import {Subscription} from 'rxjs';
import {Router} from '@angular/router';
import {AuthService} from '../../../../auth/auth.service';
import {MatiereService} from '../matiere.service';
import {ClasseService} from '../../classe/classe.service';
import {IClasse} from '../../../../model/classe.model';
import {NgForm} from '@angular/forms';
import {IMatiere, Matiere} from '../../../../model/matiere.model';
import * as moment from 'moment';


interface ColumnItem {
  nom: string;
  sortOrder?: NzTableSortOrder;
  sortFn?: NzTableSortFn;
  listOfFilter?: NzTableFilterList;
  filterFn?: NzTableFilterFn;
}

@Component({
  selector: 'app-list-matiere',
  templateUrl: './list-matiere.component.html',
  styleUrls: ['./list-matiere.component.css']
})
export class ListMatiereComponent implements OnInit {

  req: Subscription;
  tplModal: NzModalRef;

  htmlModalVisible = false;
  isLoading = false;
  tplModalButtonLoading = false;
  disabled = false;
  isVisible = false;
  isSpinning = false;
  visible = false;

  countNumber: number;
  searchValue = '';

  matieres: IMatiere[];
  classes: IClasse[];
  constructor(private modalService: NzModalService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService,
              private classeService: ClasseService,
              private matiereService: MatiereService) { }



  listOfColumns: ColumnItem[] = [

    {
      nom: 'Créé par | Date Création',
    },

    {
      nom: 'Code',
      sortOrder: null,
      sortFn: (a: Matiere, b: Matiere) => a.code.localeCompare(b.nom),
      listOfFilter: [
        { text: 'Joe', value: 'Joe' },
        { text: 'Jim', value: 'Jim' }
      ],
      filterFn: (list: string[], item: Matiere) => list.some(name => item.nom.indexOf(name) !== -1)
    },

    {
      nom: 'Nom',
      sortOrder: null,
      sortFn: (a: Matiere, b: Matiere) => a.nom.localeCompare(b.nom),

      listOfFilter: [
        { text: 'nom', value: 'Joe' },
        { text: 'Jim', value: 'Jim' }
      ],
      filterFn: (list: string[], item: Matiere) => list.some(name => item.nom.indexOf(name) !== -1)
    },
    {
      nom: 'Maximum',
      sortOrder: null,
      sortFn: (a: Matiere, b: Matiere) => a.maximum - b.maximum
    },
    {
      nom: 'Classe',
      sortOrder: null,
      sortFn: (a: Matiere, b: Matiere) => a.classe.nom.localeCompare(b.classe.nom),
      listOfFilter: [
        { text: 'London', value: 'London' },
        { text: 'Sidney', value: 'Sidney' }
      ],
      filterFn: (address: string, item: Matiere) => item.classe.nom.indexOf(address) !== -1
    },
    {
      nom: 'Action',
    }
  ];



  trackByName(_: number, item: ColumnItem): string {
    return item.nom;
  }

  sortByAge(): void {
    this.listOfColumns.forEach(item => {
      if (item.nom === 'Code') {
        item.sortOrder = 'descend';
      } else {
        item.sortOrder = null;
      }
    });
  }



  resetFilters(): void {
    this.listOfColumns.forEach(item => {
      if (item.nom === 'Nom') {
        item.listOfFilter = [
          { text: 'Joe', value: 'Joe' },
          { text: 'Jim', value: 'Jim' }
        ];
      } else if (item.nom === 'Maximum') {
        item.listOfFilter = [
          { text: 'London', value: 'London' },
          { text: 'Sidney', value: 'Sidney' }
        ];
      }
    });
  }

  resetSortAndFilters(): void {
    this.listOfColumns.forEach(item => {
      item.sortOrder = null;
    });
    this.resetFilters();
  }


  ngOnInit(): void {
    this.loadAllMatiere();
    this.loadClasse();
  }



  // Load All Matiere
  loadAllMatiere() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.req = this.matiereService.query().finally( () => {

    }).subscribe(res => {
      this.matieres = res.body;
      this.countNumber = this.matieres.length;
      this.isSpinning = false;

      // this.total = this.matiere.length;
      console.log('MATIERES', this.matieres);

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }



  loadClasse() {
    this.req = this.classeService.query().finally(() => {

    }).subscribe(res => {
      this.classes = res.body;
      // console.log('MANUF', this.classe);
    }, error => {

    });
  }



  onSubmitFormMatiere(fMatiere: NgForm) {
    this.isLoading = true;
    const formMatiere: IMatiere = fMatiere.value;
    formMatiere.createdBy = this.authService.getConnectedUser().sub;
    formMatiere.createdDate = moment();
    formMatiere.lastModifiedBy = this.authService.getConnectedUser().sub;
    formMatiere.lastModifiedDate = moment();
    formMatiere.code = this.genarateCode(formMatiere.nom);
    formMatiere.classe = fMatiere.value.classe;

    this.matiereService.create(formMatiere).finally(() => {
    }).subscribe(res => {
      this.isLoading = false;
      this.ms.success('Matière enregistré avec succès');
      this.loadAllMatiere();
      console.log('ERROR HERE', formMatiere);
    }, error => {
      this.ms.error('Désolé, Matière N\'est pas enregistré');
      console.log('ERROR HERE', error);
    });
  }



  genarateCode(nom: string): string {
    const rand = Math.floor(Math.random() * 999) + 1;
    return nom.substr(0, 3) + rand;
  }



 /* genarateCode(nom: string, prenom: string, groupe_nom: string): string {
    const rand = Math.floor(Math.random() * 99) + 1;
    return prenom.substr(0, 3) + nom.substr(0, 3) + groupe_nom.substr(0, 3) + rand;
  }*/



  /*// Count Number Classe
  matiereCount() {
    this.req = this.matiereService.getMatiereCount().finally(() => {
    }).subscribe(res => {
      this.matieres = res.body;
      console.log('Classe COUNT', this.countNumber);
    }, error => {
      console.log('ERROR', error);
    });

  }*/


 /* // Delete Matiere By id
  onDeleteMatiere(id: number) {
    this.matiereService.delete(id).finally(() => {

    }).subscribe(res => {
      this.ms.success('Matiere Supprimé ');
      this.loadAllMatiere();
    //  this.matiereCount();
    }, error => {
      this.ms.error('Not Deleted', error);
      console.log('DELETE ERROR', error);


    });
  }*/


  onUpdateMatiere(mat: Matiere) {
    this.router.navigate(['modifier-matiere', mat.id]);
    // console.log('MANUFACTURER DATA', this.manufacturer);
  }


  onSearch(data: NgForm) {
    const storeData = data.value;
    this.isSpinning = true;
    this.matiereService.getAllByParam
    (storeData.nom, storeData.code, storeData.maximum)
      .subscribe(resp => {
        //  this.countNumber = resp.body;
        this.matieres = resp.body;
        this.isSpinning = false;
      }, error => {
        this.isSpinning = false;
        // this.toast('danger', error.error.detail);
      });
  }




  reset(): void {
    this.searchValue = '';
    this.search();
    this.loadAllMatiere();
  }

  search(): void {
    this.visible = false;
    this.matieres = this.matieres.filter((item: IMatiere) => item.classe?.toString().indexOf(this.searchValue) !== -1);
  }





  handleOk(): void {
    this.modalService.closeAll();
    this.loadAllMatiere();
  }

  handleCancel(): void {
    this.isVisible = false;
  }

  showModal(): void {
    this.isVisible = true;
  }



  open(): void {
    this.visible = true;
  }

  close(): void {
    this.visible = false;
  }
}
