import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Users, Plus, Trash2 } from 'lucide-react';

const Employee = () => {
  const { data: employees, add, remove } = useLocalStorage('employees');
  const { data: departments } = useLocalStorage('departments');

  const [form, setForm] = useState({
    employeeNumber: '',
    firstName: '',
    lastName: '',
    address: '',
    position: '',
    telephone: '',
    gender: '',
    hiredDate: '',
    departmentCode: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    add(form);
    setForm({
      employeeNumber: '',
      firstName: '',
      lastName: '',
      address: '',
      position: '',
      telephone: '',
      gender: '',
      hiredDate: '',
      departmentCode: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <Users className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-gray-800">Employee Management</h2>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Plus className="w-5 h-5 mr-2 text-success" />
          Add New Employee
        </h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Employee Number</label>
            <input
              name="employeeNumber"
              value={form.employeeNumber}
              onChange={handleChange}
              placeholder="e.g. EMP001"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="First name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Last name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
            <input
              name="position"
              value={form.position}
              onChange={handleChange}
              placeholder="Position"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telephone</label>
            <input
              name="telephone"
              value={form.telephone}
              onChange={handleChange}
              placeholder="Telephone"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
            <select name="gender" value={form.gender} onChange={handleChange} required>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hired Date</label>
            <input
              type="date"
              name="hiredDate"
              value={form.hiredDate}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <select name="departmentCode" value={form.departmentCode} onChange={handleChange} required>
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept.departmentCode} value={dept.departmentCode}>
                  {dept.departmentName} ({dept.departmentCode})
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2 lg:col-span-3">
            <button
              type="submit"
              className="bg-success text-white px-6 py-2.5 rounded-lg font-medium hover:bg-emerald-600 transition flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Save Employee
            </button>
          </div>
        </form>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold">Employee List</h3>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Emp#</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Position</th>
                <th>Telephone</th>
                <th>Gender</th>
                <th>Hired Date</th>
                <th>Department</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center text-gray-500 py-8">
                    No employees found.
                  </td>
                </tr>
              ) : (
                employees.map((emp) => {
                  const dept = departments.find((d) => d.departmentCode === emp.departmentCode);
                  return (
                    <tr key={emp.id}>
                      <td>{emp.employeeNumber}</td>
                      <td>{emp.firstName}</td>
                      <td>{emp.lastName}</td>
                      <td>{emp.position}</td>
                      <td>{emp.telephone}</td>
                      <td>{emp.gender}</td>
                      <td>{emp.hiredDate}</td>
                      <td>{dept?.departmentName || emp.departmentCode}</td>
                      <td>
                        <button
                          onClick={() => remove(emp.id)}
                          className="text-danger hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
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

export default Employee;

