import { Component, OnInit, signal } from '@angular/core';
import { DashboardService, DashboardStats } from '../../core/services/dashboard';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {

  stats = signal<DashboardStats>({
    totalUsers: 0,
    totalReels: 0,
    totalMessages: 0,
    totalNotifications: 0
  });

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe({
      next: (data) => {
        this.stats.set(data);
      },
      error: (err) => {
        console.error('Dashboard stats error:', err);
      }
    });
  }
}