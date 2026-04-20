import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface CardItem {
  id: string;
  title: string;
  totalCases: number;
  healthValue: string;
  coverageValue: string;
  updated: string;
  favorite?: boolean;
  action?: boolean;
  status?: 'critical' | 'moderate' | 'healthy';
}

@Component({
  selector: 'app-card',
  standalone: false,
  templateUrl: './card.html',
  styleUrls: ['./card.scss'],
})
export class Card {
  @Input() item!: CardItem;
  @Output() actionClicked = new EventEmitter<CardItem>();

  handleClick() {
    if (this.item?.action) {
      this.actionClicked.emit(this.item);
    }
  }
}
