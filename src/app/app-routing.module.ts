import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminComponent } from './components/admin/admin.component';
import { AdminHomeComponent } from './components/admin/pages/admin-home/admin-home.component';
import { AdminProgramsComponent } from './components/admin/pages/admin-programs/admin-programs.component';
import { LineChartComponent } from './components/admin/pages/line-chart/line-chart.component';
import { BarChartTopComponent } from './components/admin/pages/bar-chart-top/bar-chart-top.component';
import { BarChartBottomComponent } from './components/admin/pages/bar-chart-bottom/bar-chart-bottom.component';


import { TimeSpentChartComponent } from './components/admin/pages/time-spent-chart/time-spent-chart.component';
import { SessionCountChartComponent } from './components/admin/pages/session-count-chart/session-count-chart.component';

import { LoginComponent } from './components/login/login.component';


const routes: Routes=[
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'admin',
    component: AdminComponent,
    children: [
      {
        path: '',
        redirectTo: 'admin-home',
        pathMatch: 'full'
      },
      {
        path: 'admin-home',
        component: AdminHomeComponent
      },
      {
        path: 'admin-programs',
        component: AdminProgramsComponent
      },
      {
        path: 'line-chart',
        component: LineChartComponent
      },
      {
        path: 'bar-chart-top',
        component: BarChartTopComponent
      },
      {
        path: 'bar-chart-bottom',
        component: BarChartBottomComponent

      },
      {
        path: 'time-spent-chart',
        component: TimeSpentChartComponent
      },
      {
        path: 'session-count-chart',
        component: SessionCountChartComponent
      }
    ]
  },
  { path: 'login', component: LoginComponent },
  {
    path: '**',
    redirectTo: 'admin',
    pathMatch: 'full'
  },
];

@NgModule( {
  imports: [RouterModule.forRoot( routes )],
  exports: [RouterModule]
} )
export class AppRoutingModule { }
