import { Component, OnInit } from '@angular/core';
import { UserService, User } from '../../services/user.service';
import { AgCharts } from 'ag-charts-angular';
import { AgChartOptions } from 'ag-charts-community';

interface PlatformEngagement {
  platform: string;
  averageScore: number;
}

@Component({
  selector: 'app-platform-engagement',
  standalone: true,
  imports: [AgCharts],
  templateUrl: './platform-engagement.component.html',
  styleUrl: './platform-engagement.component.css'
})
export class PlatformEngagementComponent implements OnInit {
  platformStats: PlatformEngagement[] = [];
  chartOptions: AgChartOptions = {
    data: [],
    series: [
      {
        type: 'bar',
        xKey: 'platform',
        yKey: 'averageScore',
        yName: 'Engagement Score Promedio',
      },
    ],
    title: {
      text: 'Average Engagement Score by Platform',
    },
    legend: { enabled: false },
  };

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe((users: User[]) => {
      const platformScores: Record<string, { total: number; count: number }> = {};

      users.forEach((u) => {
        u.advocacy_programs.forEach((p: any) => {
          p.tasks_completed.forEach((t: any) => {
            const platform = t.platform;
            if (!platformScores[platform]) {
              platformScores[platform] = { total: 0, count: 0 };
            }
            platformScores[platform].total += u.engagementScore ?? 0;
            platformScores[platform].count += 1;
          });
        });
      });

      this.platformStats = Object.keys(platformScores).map((platform) => ({
        platform,
        averageScore:
          platformScores[platform].total / platformScores[platform].count,
      }));
      this.chartOptions = {
        ...this.chartOptions,
        data: this.platformStats,
      };
    });
  }
}
