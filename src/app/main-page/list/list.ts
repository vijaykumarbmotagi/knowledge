import { Component } from '@angular/core';
import { Router } from '@angular/router';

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
  selector: 'app-list',
  standalone: false,
  templateUrl: './list.html',
  styleUrls: ['./list.scss'],
})
export class List {
  cardItems: CardItem[] = [
    {
      id: 'create',
      title: 'Create',
      totalCases: 0,
      healthValue: '',
      coverageValue: '',
      updated: '',
      action: true,
    },
    {
      id: 'ecommerce-flow',
      title: 'E-COMMERCE FLOW',
      totalCases: 21,
      healthValue: '8/10',
      coverageValue: '85%',
      updated: '12/07/2025, 10:54 pm',
      favorite: true,
      status: 'healthy',
    },
    {
      id: 'crm-flow',
      title: 'CRM FLOW',
      totalCases: 21,
      healthValue: '8/10',
      coverageValue: '75%',
      updated: '12/07/2025, 10:54 pm',
      status: 'healthy',
    },
    {
      id: 'analytics-flow',
      title: 'ANALYTICS FLOW',
      totalCases: 21,
      healthValue: '2/10',
      coverageValue: '25%',
      updated: '12/07/2025, 10:54 pm',
      status: 'critical',
    },
    {
      id: 'support-flow',
      title: 'SUPPORT FLOW',
      totalCases: 21,
      healthValue: '6/10',
      coverageValue: '25%',
      updated: '12/07/2025, 10:54 pm',
      status: 'moderate',
    },
    {
      id: 'ecommerce-flow',
      title: 'E-COMMERCE FLOW',
      totalCases: 21,
      healthValue: '8/10',
      coverageValue: '85%',
      updated: '12/07/2025, 10:54 pm',
      favorite: true,
      status: 'healthy',
    },
    {
      id: 'crm-flow',
      title: 'CRM FLOW',
      totalCases: 21,
      healthValue: '8/10',
      coverageValue: '75%',
      updated: '12/07/2025, 10:54 pm',
      status: 'healthy',
    },
    {
      id: 'analytics-flow',
      title: 'ANALYTICS FLOW',
      totalCases: 21,
      healthValue: '2/10',
      coverageValue: '25%',
      updated: '12/07/2025, 10:54 pm',
      status: 'critical',
    },
    {
      id: 'support-flow',
      title: 'SUPPORT FLOW',
      totalCases: 21,
      healthValue: '6/10',
      coverageValue: '25%',
      updated: '12/07/2025, 10:54 pm',
      status: 'moderate',
    },
    {
      id: 'crm-flow',
      title: 'CRM FLOW',
      totalCases: 21,
      healthValue: '8/10',
      coverageValue: '75%',
      updated: '12/07/2025, 10:54 pm',
      status: 'healthy',
    },
  ];

  constructor(private router: Router) {}

  onCardSelected(item: CardItem) {
    if (item.action) {
      this.router.navigate(['create']);
    }
  }
}
