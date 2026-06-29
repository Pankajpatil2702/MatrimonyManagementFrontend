import { Injectable } from '@angular/core';
import { DashboardService } from './dashboard.service';
import { forkJoin } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminDashboardService {

  constructor(private dashboardService: DashboardService) { }


  getDashboardData(){

    return forkJoin({
      
      customers: this.dashboardService.getCustomers(),

      admins: this.dashboardService.getAdmins()





    });

  }
}
