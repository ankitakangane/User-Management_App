import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../service/employee-service';
import { CommonModule, CurrencyPipe, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeSearchPipe } from '../../pipe/employee-search-pipe-pipe';

@Component({
  selector: 'app-employee-list',
    standalone: true,
      imports: [CommonModule, FormsModule, NgFor, CurrencyPipe, EmployeeSearchPipe],

templateUrl: './employee-list-component.html',
  styleUrls: ['./employee-list-component.css']
})
export class EmployeeListComponent implements OnInit {
  employees: any[] = [];
  searchText: string = '';
  newEmployee: any = { name: '', email: '', phone: '', salary: '' };
  editMode: boolean = false;
  selectedEmployeeId: number | null = null;

  constructor(private empService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.empService.getEmployees().subscribe((res) => {
      this.employees = res.map(e => ({ ...e, salary: 50000 })); // dummy salary
    });
  }

  addEmployee() {
  if (!this.newEmployee.name || !this.newEmployee.email) return;

  if (this.editMode && this.selectedEmployeeId) {
    this.empService.updateEmployee(this.selectedEmployeeId, this.newEmployee).subscribe(() => {
      // Local update
      const index = this.employees.findIndex(e => e.id === this.selectedEmployeeId);
      if (index !== -1) this.employees[index] = { ...this.newEmployee, id: this.selectedEmployeeId };
      this.resetForm();
    });
  } else {
    this.empService.addEmployee(this.newEmployee).subscribe((res) => {
      // Fake API actual add करत नाही, म्हणून आपण manually push करू
      const newEmp = { ...this.newEmployee, id: Date.now() }; // temporary unique id
      this.employees.push(newEmp);
      this.resetForm();
    });
  }
}

deleteEmployee(id: number) {
  this.empService.deleteEmployee(id).subscribe(() => {
    // Local remove
    this.employees = this.employees.filter(emp => emp.id !== id);
  });
}

  editEmployee(emp: any) {
    this.editMode = true;
    this.selectedEmployeeId = emp.id;
    this.newEmployee = { ...emp };
  }

  // deleteEmployee(id: number) {
  //   this.empService.deleteEmployee(id).subscribe(() => {
  //     this.loadEmployees();
  //   });
  // }

  resetForm() {
    this.newEmployee = { name: '', email: '', phone: '', salary: '' };
    this.editMode = false;
    this.selectedEmployeeId = null;
  }
}
