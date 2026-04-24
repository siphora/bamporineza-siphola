import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Building2, Plus, Trash2 } from 'lucide-react';

const Department = () => {
  const { data: departments, add, remove } = useLocalStorage('departments');

  const [form, setForm] = useState({
    departmentCode: '',
    departmentName: '',
    grossSalary: '',
    totalDeduction: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    add({
      ...form,
      grossSalary: Number(form.grossSalary),
      totalDeduction: Number(form.totalDeduction),
    });
    setForm({ departmentCode: '', departmentName: '', grossSalary: '', totalDeduction: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <Building2 className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-gray-800">Department Management</h2>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Plus className="w-5 h-5 mr-2 text-success" />
          Add New Department
        </h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department Code</label>
            <input
              name="departmentCode"
              value={form.departmentCode}
              onChange={handleChange}
              placeholder="e.g. CW"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department Name</label>
            <input
              name="departmentName"
              value={form.departmentName}
              onChange={handleChange}
              placeholder="Department name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gross Salary (RWF)</label>
            <input
              type="number"
              name="grossSalary"
              value={form.grossSalary}
              onChange={handleChange}
              placeholder="Gross salary"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Total Deduction (RWF)</label>
            <input
              type="number"
              name="totalDeduction"
              value={form.totalDeduction}
              onChange={handleChange}
              placeholder="Total deduction"
              required
            />
          </div>
          <div className="md:col-span-2 lg:col-span-4">
            <button
              type="submit"
              className="bg-success text-white px-6 py-2.5 rounded-lg font-medium hover:bg-emerald-600 transition flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Save Department
            </button>
          </div>
        </form>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold">Department List</h3>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Gross Salary</th>
                <th>Total Deduction</th>
                <th>Net Salary</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {departments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-gray-500 py-8">
                    No departments found.
                  </td>
                </tr>
              ) : (
                departments.map((dept) => (
                  <tr key={dept.id}>
                    <td className="font-medium">{dept.departmentCode}</td>
                    <td>{dept.departmentName}</td>
                    <td>{dept.grossSalary.toLocaleString()} RWF</td>
                    <td>{dept.totalDeduction.toLocaleString()} RWF</td>
                    <td className="font-semibold text-success">
                      {(dept.grossSalary - dept.totalDeduction).toLocaleString()} RWF
                    </td>
                    <td>
                      <button
                        onClick={() => remove(dept.id)}
                        className="text-danger hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Department;

