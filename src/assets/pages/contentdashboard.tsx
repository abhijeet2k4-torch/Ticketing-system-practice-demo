import axios from 'axios';
import { useState, useEffect } from 'react';
function ContentDashboard() {
  const [totalEmployees, setTotalEmployees] = useState(0);
  useEffect(() => {
    employeeList();
  }, []);
  const employeeList = async () => {
    try{
      const res = await axios.get('http://localhost:3007/profile');
      console.log(res)
      setTotalEmployees(res.data.length);
    } catch (error) {
      console.error('Error fetching employee data:', error);
    }
  }
  return (
    <div>
      <div className="max-w-6xl mx-auto p-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h3 className="text-xl font-semibold text-blue-600 mb-2">Total Employees</h3>
              <p className="text-3xl font-bold text-blue-800">{totalEmployees}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContentDashboard;