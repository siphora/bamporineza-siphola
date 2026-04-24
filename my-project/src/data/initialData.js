export const initialDepartments = [
  { departmentCode: 'CW', departmentName: 'Carwash', grossSalary: 300000, totalDeduction: 20000 },
  { departmentCode: 'ST', departmentName: 'Stock', grossSalary: 200000, totalDeduction: 5000 },
  { departmentCode: 'MC', departmentName: 'Mechanic', grossSalary: 450000, totalDeduction: 40000 },
  { departmentCode: 'ADMS', departmentName: 'Administration Staff', grossSalary: 600000, totalDeduction: 70000 },
];

export const seedData = () => {
  if (!localStorage.getItem('departments')) {
    localStorage.setItem('departments', JSON.stringify(initialDepartments));
  }
  if (!localStorage.getItem('employees')) {
    localStorage.setItem('employees', JSON.stringify([]));
  }
  if (!localStorage.getItem('salaries')) {
    localStorage.setItem('salaries', JSON.stringify([]));
  }
  if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([{ username: 'admin', password: 'admin123' }]));
  }
};

