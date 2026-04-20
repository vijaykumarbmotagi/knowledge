import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { NgDiagramComponent } from 'ng-diagram';

import { MainPageRoutingModule } from './main-page-routing-module';
import { List } from './list/list';
import { Create } from './create/create';
import { SharedModule } from '../shared/shared-module';

@NgModule({
  declarations: [List, Create],
  imports: [CommonModule, MainPageRoutingModule, SharedModule, MatStepperModule, MatButtonModule, NgDiagramComponent],
})
export class MainPageModule {}
