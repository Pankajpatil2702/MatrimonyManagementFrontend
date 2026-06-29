import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {


  private api = 'http://localhost:8080';
  constructor(private http: HttpClient) { }

  getCustomers(){
    return this.http.get(`${this.api}/customers/list`);
  }

  getAdmins(){
    return this.http.get(`${this.api}/admins/list`);
  }
}
