import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatListModule } from '@angular/material/list';
import { UsersTableComponent } from '../users-table/users-table.component';
import { PlatformEngagementComponent } from '../platform-engagement/platform-engagement.component';

@Component({
  selector: 'app-users',
  imports: [MatTabsModule, MatListModule, UsersTableComponent, PlatformEngagementComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
}
