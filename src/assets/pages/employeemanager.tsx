import {useForm} from 'react-hook-form';
import {useState, useEffect} from 'react';
import axios from 'axios';
type SearchData = {
  employeeSearch: string;
}
type Employee = {
  id : string;
  username: string;
  email: string;
  password: string;
}
function EmployeeManager() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const { register, watch } = useForm<SearchData>();
  const getEmployees = async() => {
    try{
      const res = await axios.get('http://localhost:3007/profile');
      setEmployees(res.data);
    } catch (error){console.log(error)}
  }
  useEffect(() => {
    getEmployees();
  }, [])
  const searchTerm = watch("employeeSearch", "");
 
    const FilteredEmployees =
      employees.filter(employee =>
        employee.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase())

      );
  const deleteEmployee = async (id: string) => {
    try {
      await axios.delete(`http://localhost:3007/profile/${id}`);
      getEmployees();
    } catch (error) {
      console.error('Error deleting employee:', error);
      return
    }
    window.alert("Employee deleted successfully");
  }
  return (
    <div>
      <h1>Employee Manager</h1>
      <form>
        <input type = "text" placeholder="Search employees..." {...register("employeeSearch")} />
      </form>
    <table>
      <thead>
        <tr>
          <th>Username</th>
          <th>Email</th>
          <th>Password</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        {(FilteredEmployees.length == 0)? <h1>No employees found</h1>: FilteredEmployees.map((employee) => (
          <tr key={employee.id}>
            <td>{employee.username}</td>
            <td>{employee.email}</td>
            <td>{employee.password}</td>
            <td><button className='bg-red-600 cursor-pointer' onClick={() => deleteEmployee(employee.id)}>Delete</button></td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}

export default EmployeeManager;