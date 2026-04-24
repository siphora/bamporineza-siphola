import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DollarSign, Plus, Trash2, Edit2, Save, X } from 'lucide-react';

const Salary = () => {
  const { data: salaries, add, update, remove } = useLocalStorage('salaries');
  const { data: employees } = useLocalStorage('employees');
  const { data: departments } = useLocalStorage('departments');

  const [form, setForm] = useState({
    employeeId: '',
    month: '',
  });

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const selectedEmp = employees.find((e) => e.id === form.employeeId);
  const selectedDept = selectedEmp
    ? departments.find((d) => d.departmentCode === selectedEmp.departmentCode)
    : null;

  const grossSalary = selectedDept ? selectedDept.grossSalary : 0;
  const totalDeduction = selectedDept ? selectedDept.totalDeduction : 0;
  const netSalary = grossSalary - totalDeduction;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedEmp || !selectedDept) return;

    add({
      employeeId: form.employeeId,
      employeeName: `${selectedEmp.firstName} ${selectedEmp.lastName}`,
      departmentCode: selectedEmp.departmentCode,
      departmentName: selectedDept.departmentName,
      position: selectedEmp.position,
      grossSalary,
      totalDeduction,
      netSalary,
      month: form.month,
    });
    setForm({ employeeId: '', month: '' });
  };

  const startEdit = (salary) => {
    setEditingId(salary.id);
    setEditForm({ ...salary });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = () => {
    update(editingId, editForm);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <DollarSign className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-gray-800">Salary Management</h2>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Plus className="w-5 h-5 mr-2 text-success" />
          Add Salary Record
        </h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
            <select name="employeeId" value={form.employeeId} onChange={handleChange} required>
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.firstName} {emp.lastName} ({emp.employeeNumber})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
            <input
              type="month"
              name="month"
              value={form.month}
              onChange={handleChange}
              required
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="bg-success text-white px-6 py-2.5 rounded-lg font-medium hover:bg-emerald-600 transition flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Save Salary
            </button>
          </div>
        </form>

        {selectedDept && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-gray-500">Gross Salary</p>
              <p className="text-lg font-bold text-primary">{grossSalary.toLocaleString()} RWF</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Deduction</p>
              <p className="text-lg font-bold text-danger">{totalDeduction.toLocaleString()} RWF</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Net Salary</p>
              <p className="text-lg font-bold text-success">{netSalary.toLocaleString()} RWF</p>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold">Salary Records</h3>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Position</th>
                <th>Gross Salary</th>
                <th>Deduction</th>
                <th>Net Salary</th>
                <th>Month</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {salaries.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center text-gray-500 py-8">
                    No salary records found.
                  </td>
                </tr>
              ) : (
                salaries.map((sal) => (
                  <tr key={sal.id}>
                    {editingId === sal.id ? (
                      <>
                        <td>
                          <input
                            value={editForm.employeeName || ''}
                            onChange={(e) =>
                              setEditForm({ ...editForm, employeeName: e.target.value })
                            }
                            className="text-sm"
                          />
                        </td>
                        <td>
                          <input
                            value={editForm.departmentName || ''}
                            onChange={(e) =>
                              setEditForm({ ...editForm, departmentName: e.target.value })
                            }
                            className="text-sm"
                          />
                        </td>
                        <td>
                          <input
                            value={editForm.position || ''}
                            onChange={(e) =>
                              setEditForm({ ...editForm, position: e.target.value })
                            }
                            className="text-sm"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            value={editForm.grossSalary || ''}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                grossSalary: Number(e.target.value),
                                netSalary:
                                  Number(e.target.value) - (editForm.totalDeduction || 0),
                              })
                            }
                            className="text-sm"
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            value={editForm.totalDeduction || ''}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                totalDeduction: Number(e.target.value),
                                netSalary:
                                  (editForm.grossSalary || 0) - Number(e.target.value),
                              })
                            }
                            className="text-sm"
                          />
                        </td>
                        <td className="font-semibold text-success">
                          {(editForm.netSalary || 0).toLocaleString()} RWF
                        </td>
                        <td>
                          <input
                            type="month"
                            value={editForm.month || ''}
                            onChange={(e) =>
                              setEditForm({ ...editForm, month: e.target.value })
                            }
                            className="text-sm"
                          />
                        </td>
                        <td className="flex space-x-2">
                          <button onClick={saveEdit} className="text-success hover:text-emerald-700">
                            <Save className="w-4 h-4" />
                          </button>
                          <button onClick={cancelEdit} className="text-gray-500 hover:text-gray-700">
                            <X className="w-4 h-4" />
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{sal.employeeName}</td>
                        <td>{sal.departmentName}</td>
                        <td>{sal.position}</td>
                        <td>{sal.grossSalary.toLocaleString()} RWF</td>
                        <td>{sal.totalDeduction.toLocaleString()} RWF</td>
                        <td className="font-semibold text-success">
                          {sal.netSalary.toLocaleString()} RWF
                        </td>
                        <td>{sal.month}</td>
                        <td className="flex space-x-2">
                          <button
                            onClick={() => startEdit(sal)}
                            className="text-primary hover:text-blue-700"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => remove(sal.id)}
                            className="text-danger hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </>
                    )}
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

export default Salary;

