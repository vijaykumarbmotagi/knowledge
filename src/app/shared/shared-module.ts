import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing-module';
import { Header } from './header/header';
import { Card } from './card/card';

@NgModule({
  declarations: [Header, Card],
  imports: [CommonModule, SharedRoutingModule],
  exports: [SharedRoutingModule, Header, Card],
})
export class SharedModule {}
