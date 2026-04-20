import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { List } from "./list/list";
import { Create } from "./create/create";

const routes: Routes = [
  { path: 'list', component: List },
  { path: 'create', component: Create}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MainPageRoutingModule {}
