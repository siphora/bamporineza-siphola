import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { FileText, Printer } from 'lucide-react';

const Reports = () => {
  const { data: salaries } = useLocalStorage('salaries');
  const { data: employees } = useLocalStorage('employees');

  const [selectedMonth, setSelectedMonth] = useState('');

  const months = [...new Set(salaries.map((s) => s.month))].sort();

  const filteredSalaries = selectedMonth
    ? salaries.filter((s) => s.month === selectedMonth)
    : salaries;

  const handlePrint = () => {
    window.print();
  };

  const totalNet = filteredSalaries.reduce((sum, s) => sum + s.netSalary, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <FileText className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-gray-800">Monthly Payroll Report</h2>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow p-6 flex flex-col sm:flex-row gap-4 items-end">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Month</label>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option value="">All Months</option>
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={handlePrint}
          className="bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary-dark transition flex items-center"
        >
          <Printer className="w-4 h-4 mr-2" />
          Print Report
        </button>
      </div>

      {/* Summary Card */}
      <div className="bg-gradient-to-r from-primary to-primary-dark rounded-xl shadow p-6 text-white">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-white/80 text-sm">Total Net Payroll</p>
            <p className="text-3xl font-bold mt-1">{totalNet.toLocaleString()} RWF</p>
          </div>
          <div>
            <p className="text-white/80 text-sm">Total Employees</p>
            <p className="text-3xl font-bold mt-1 text-center">{filteredSalaries.length}</p>
          </div>
        </div>
      </div>

      {/* Report Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden print:shadow-none">
        <div className="p-4 border-b print:border-b-2 print:border-gray-800">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Employee Payroll</h3>
              <p className="text-sm text-gray-500 mt-1">
                SmartPark Ltd — Rubavu District, Rwanda
              </p>
              {selectedMonth && (
                <p className="text-sm text-primary font-medium mt-1">
                  Month: {selectedMonth}
                </p>
              )}
            </div>
            <div className="hidden print:block">
              <p className="text-sm text-gray-500">Generated: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Position</th>
                <th>Department</th>
                <th>Gross Salary</th>
                <th>Deduction</th>
                <th>Net Salary</th>
                <th>Month</th>
              </tr>
            </thead>
            <tbody>
              {filteredSalaries.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center text-gray-500 py-8">
                    No payroll records found.
                  </td>
                </tr>
              ) : (
                filteredSalaries.map((sal, idx) => {
                  const emp = employees.find((e) => e.id === sal.employeeId);
                  return (
                    <tr key={sal.id}>
                      <td>{idx + 1}</td>
                      <td>{emp?.firstName || '-'}</td>
                      <td>{emp?.lastName || '-'}</td>
                      <td>{sal.position}</td>
                      <td>{sal.departmentName}</td>
                      <td>{sal.grossSalary.toLocaleString()} RWF</td>
                      <td>{sal.totalDeduction.toLocaleString()} RWF</td>
                      <td className="font-semibold text-success">
                        {sal.netSalary.toLocaleString()} RWF
                      </td>
                      <td>{sal.month}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;

