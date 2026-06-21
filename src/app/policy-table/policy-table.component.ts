import { Component } from '@angular/core';
import { PolicyService } from '../core/services/policy.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-policy-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './policy-table.component.html',
  styleUrl: './policy-table.component.scss'
})
export class PolicyTableComponent {

  policies:any[]=[];
  filterPolicies:any[]=[];
  currentPage=1;
  itemPerPage=5;
  searchText='';
  sortColumn='';
  constructor(private policyService:PolicyService)
  {
  }

  ngOnInit():void{
      this.loadPolicies();
  }

  loadPolicies()
  {
        this.policyService.getPolicies().subscribe((data)=>
        {
          this.policies=data;
          this.filterPolicies=data;
        });
  }
}
