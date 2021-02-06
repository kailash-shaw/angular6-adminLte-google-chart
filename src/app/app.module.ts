import { AppRoutingModule } from './app-routing.module';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { DataTablesModule } from 'angular-datatables';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { AdminComponent } from './components/admin/admin.component';
import { ContentComponent } from './components/admin/content/content.component';
import { ControlSidebarComponent } from './components/admin/control-sidebar/control-sidebar.component';
import { FooterComponent } from './components/admin/footer/footer.component';
import { HeaderComponent } from './components/admin/header/header.component';
import { LeftSideComponent } from './components/admin/left-side/left-side.component';

import { AdminHomeComponent } from './components/admin/pages/admin-home/admin-home.component';
import { AdminProgramsComponent } from './components/admin/pages/admin-programs/admin-programs.component';

import { LoginComponent } from './components/login/login.component';
import { LineChartComponent } from './components/admin/pages/line-chart/line-chart.component';
import { BarChartTopComponent } from './components/admin/pages/bar-chart-top/bar-chart-top.component';
import { BarChartBottomComponent } from './components/admin/pages/bar-chart-bottom/bar-chart-bottom.component';
import { TimeSpentChartComponent } from './components/admin/pages/time-spent-chart/time-spent-chart.component';
import { SessionCountChartComponent } from './components/admin/pages/session-count-chart/session-count-chart.component';




@NgModule( {
  declarations: [
    AppComponent,
    AdminComponent,
    ContentComponent,
    ControlSidebarComponent,
    FooterComponent,
    HeaderComponent,
    LeftSideComponent,
    AdminHomeComponent,
    AdminProgramsComponent,
    LoginComponent,
    LineChartComponent,
    BarChartTopComponent,
    BarChartBottomComponent,
    TimeSpentChartComponent,
    SessionCountChartComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    DataTablesModule, FormsModule, ReactiveFormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
} )
export class AppModule { }
