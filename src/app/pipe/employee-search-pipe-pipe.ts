import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'employeeSearch'
})
export class EmployeeSearchPipe implements PipeTransform {
  transform(employees: any[], searchText: string): any[] {
    if (!employees) return [];
    if (!searchText) return employees;

    searchText = searchText.toLowerCase();
    return employees.filter(emp =>
      emp.name.toLowerCase().includes(searchText) ||
      emp.email.toLowerCase().includes(searchText)
    );
  }
}
