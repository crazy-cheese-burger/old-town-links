import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getHealth(): Observable<any> {
    return this.http.get(`${this.apiUrl}/health`);
  }

  getUser(): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/user`);
  }

  getData(): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/data`);
  }

  postData(data: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/data`, { data });
  }
}
