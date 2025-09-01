import { CommonModule } from '@angular/common';
import { Component, OnInit,} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ScrollService } from 'src/app/Services/scroll.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports: [RouterModule, IonicModule, CommonModule, FormsModule]
})
export class HeaderComponent implements OnInit {
  constructor(private scrollService:ScrollService) { }
  ngOnInit() { }


  scrollToSection(sectionId: string){
    this.scrollService.requestScroll(sectionId);
  }

}
