import { Injectable } from '@angular/core';
import {HttpClient, HttpResponse} from '@angular/common/http';
import {INote} from '../../../model/note.model';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';
import {IFormNoteDTO} from '../../../model/dto/FormNoteDTO';

type EntityResponseType = HttpResponse<INote>;
type EntityArrayResponseType = HttpResponse<INote[]>;

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  public resourceUrl = API_URL + 'api/notes';

  constructor(protected http: HttpClient) {}

  create(note: INote): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(note);
    return this.http
      .post<INote>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  update(note: INote): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(note);
    return this.http
      .put<INote>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<INote>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
   // const options = createRequestOption(req);
    return this.http
      .get<INote[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }




  saveAll(notes: INote[]): Observable<EntityArrayResponseType> {
    return this.http
      .post<INote[]>(this.resourceUrl + '/saveall', notes, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


 /* saveAllByMatiere(notes: INote[], idProgrammationCours, saveNumber: number): Observable<EntityArrayResponseType> {
    return this.http
      .post<INote[]>(this.resourceUrl + '/save-by-salle?idProgrammationCours=' + idProgrammationCours
        + '&saveNumber=' + saveNumber,
        notes, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }*/


  saveAllByMatiere(notes: INote[], idMatiere): Observable<EntityArrayResponseType> {
    return this.http
      .post<INote[]>(this.resourceUrl + '/save-by-salle?idMatiere=' + idMatiere,
        notes, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  getAllByParam(statutNotes, examenTrimestre,
                classes, eleveCode,
                eleveNom, elevePrenom,  anneeAcademiques, cours): Observable<EntityArrayResponseType> {
    return this.http
      .get<INote[]>(this.resourceUrl + '/param?statutNotes=' + statutNotes
        + '&examenTrimestre=' + examenTrimestre + '&classes=' + classes
        + '&eleveCode=' + eleveCode
        + '&eleveNom=' + eleveNom + '&elevePrenom=' + elevePrenom
        + '&anneeAcademiques=' + anneeAcademiques + '&cours=' + cours, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  getReleveNote(codeeleve, anneeaca): Observable<EntityArrayResponseType> {
    return this.http
      .get<INote[]>(this.resourceUrl + '/get-by-code-and-annee-academique?code=' + codeeleve
        + '&anneeAcademiqueId=' + anneeaca, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  getAllByMoyenne(id): Observable<EntityArrayResponseType> {
    return this.http
      .get<INote[]>(this.resourceUrl + '/get-by-moyenne?moyenneid=' + id, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  getDataToCreateForm(idGroupe: number): Observable<EntityArrayResponseType> {
    return this.http
      .get<INote[]>(this.resourceUrl + '/list-par-groupe-eleve/generate-form?idGroupe=' + idGroupe,
        {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  getForm(code, annee, trimestre): Observable<HttpResponse<IFormNoteDTO>> {
   return this.http
     .get<IFormNoteDTO>(this.resourceUrl + '/get-form?code=' + code
       + '&annee=' + annee
       + '&sessionAnnee=' + trimestre, { observe: 'response' });
 }


 /* getAllByParam(userNames, statutNotes, sessionCours,
                disciplines, niveaus, sessionUniversites, vacations, etudiantCode,
                etudiantNom, etudiantPrenom,  anneeAcademiques, cours): Observable<EntityArrayResponseType> {
    return this.http
      .get<INote[]>(this.resourceUrl + '/param?userNames=' + userNames
        + '&statutNotes=' + statutNotes + '&sessionCours=' + sessionCours + '&disciplines=' + disciplines
        + '&niveaus=' + niveaus + '&sessionUniversites=' + sessionUniversites
        + '&vacations=' + vacations + '&etudiantCode=' + etudiantCode
        + '&etudiantNom=' + etudiantNom + '&etudiantPrenom=' + etudiantPrenom
        + '&anneeAcademiques=' + anneeAcademiques + '&cours=' + cours, { observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }*/


  public downLoadFile(data: HttpResponse<Blob>, type: string) {
    console.log({data});
    console.log('data', data.body);
    const blob = new Blob([data.body], {type: type});
    const url = window.URL.createObjectURL(blob);
    window.open(url, '', '', true).print();
  }


  public print(notes: INote[]): Observable<HttpResponse<Blob>> {
    return this.http.post<Blob>(this.resourceUrl + '/print', notes, {
      observe: 'response',
      responseType: 'blob' as 'json'
    });
  }


  protected convertDateFromClient(note: INote): INote {
    const copy: INote = Object.assign({}, note, {
      createdDate: note.createdDate != null && note.createdDate.isValid() ? note.createdDate.toJSON() : null,
      lastModifiedDate: note.lastModifiedDate != null && note.lastModifiedDate.isValid() ? note.lastModifiedDate.toJSON() : null
    });
    return copy;
  }

  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.createdDate = res.body.createdDate != null ? moment(res.body.createdDate) : null;
      res.body.lastModifiedDate = res.body.lastModifiedDate != null ? moment(res.body.lastModifiedDate) : null;
    }
    return res;
  }

  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((note: INote) => {
        note.createdDate = note.createdDate != null ? moment(note.createdDate) : null;
        note.lastModifiedDate = note.lastModifiedDate != null ? moment(note.lastModifiedDate) : null;
      });
    }
    return res;
  }
}
