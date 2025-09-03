import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { HomePage } from './home.page';
import { FooterComponent } from 'src/app/Components/footer/footer.component';
import { ProjectCardComponent } from 'src/app/Components/project-card/project-card.component';
import{ExpCardComponent} from 'src/app/Components/exp-card/exp-card.component'
import { HomePageRoutingModule } from './home-routing.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FooterComponent,
    ProjectCardComponent,
    ExpCardComponent,
    HomePageRoutingModule
  ],
  declarations: [HomePage]
})
export class HomePageModule {}
