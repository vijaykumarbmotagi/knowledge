import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { List } from "./main-page/list/list";

const routes: Routes = [
  { path: '', redirectTo: '/list', pathMatch: 'full' },
  { path: 'list', component: List }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
