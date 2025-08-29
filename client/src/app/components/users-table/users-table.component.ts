import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { UserService } from '../../services/user.service';

export interface UserRow {
  user_id: string;
  name: string;
  email: string;
  instagram_handle: string;
  tiktok_handle: string;
  joined_at: Date;
  engagementScore: number;
  engagementRate: number;
  brand: string;
  platform: string;
  likes: number;
  comments: number;
  shares: number;
  reach: number;
  total_sales_attributed: number;
}

@Component({
  selector: 'app-users-table',
  imports: [
    MatTabsModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
  ],
  templateUrl: './users-table.component.html',
  styleUrl: './users-table.component.css',
})
export class UsersTableComponent implements AfterViewInit {
  displayedColumns: string[] = [
    'user_id',
    'name',
    'brand',
    'platform',
    'likes',
    'comments',
    'shares',
    'reach',
    'engagementScore',
    'engagementRate',
    'total_sales_attributed',
  ];
  dataSource: MatTableDataSource<UserRow> = new MatTableDataSource<UserRow>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private userService: UserService) {
    this.userService.getUsers().subscribe((users: any[]) => {
      const flatRows: UserRow[] = [];

      users.forEach((u) => {
        u.advocacy_programs.forEach((p: any) => {
          p.tasks_completed.forEach((t: any) => {
            flatRows.push({
              user_id: u.user_id,
              name: u.name,
              email: u.email,
              instagram_handle: u.instagram_handle ?? '',
              tiktok_handle: u.tiktok_handle ?? '',
              joined_at: new Date(u.joined_at),
              engagementScore: u.engagementScore,
              engagementRate: Number((u.engagementRate * 100).toFixed(1)),
              brand: p.brand,
              platform: t.platform,
              likes: t.likes,
              comments: t.comments,
              shares: t.shares,
              reach: t.reach,
              total_sales_attributed: p.total_sales_attributed,
            });
          });
        });
      });

      this.dataSource.data = flatRows;
    });
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  private filterTimeout: any;

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    clearTimeout(this.filterTimeout);
    this.filterTimeout = setTimeout(() => {
      this.dataSource.filter = filterValue.trim().toLowerCase();
      if (this.dataSource.paginator) {
        this.dataSource.paginator.firstPage();
      }
    }, 300);
  }
}
