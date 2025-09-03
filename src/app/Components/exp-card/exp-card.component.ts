import { Component, Input, OnInit } from '@angular/core';
import { IonicModule } from "@ionic/angular";

@Component({
  selector: 'app-exp-card',
  templateUrl: './exp-card.component.html',
  styleUrls: ['./exp-card.component.scss'],
  imports: [IonicModule],
})
export class ExpCardComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

  @Input() image!: string;
  @Input() title!: string;
  @Input() company!: string;
  @Input() period!: string;
  @Input() description!: string;

}
