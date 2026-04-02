import React, { useContext } from 'react'
import Header from '../Author/Header'
import { GoTriangleUp } from "react-icons/go";
import TaskLists from '../taskList/TaskLists'; 
import { AuthContext } from '../../context/AuthProvider';

const Employdashboard = (props) => {
 const {userData,setUserData} = useContext(AuthContext);
const employee = userData.employee.find(
  emp => emp.email === props.data.email  
)

  return (
    <div className='min-h-screen'>
            <h1 className='flex justify-center items-center text-white'>Employee dashboard</h1>
      <Header changeUser={props.changeUser} data={employee}/>     
     
<div className='flex md:flex-row   justify-center items-center gap-2'>
  <div className='flex flex-col  bg-blue-500 pl-5 font-extrabold text-white justify-center w-80 h-40 rounded'>
    <h1 className='bg-blue-500 text-2xl'>{employee.tasks.filter(t => t.active).length}</h1>
    <h1 className='bg-blue-500 text-xl'>New</h1>
  </div>

  <div className='flex flex-col bg-green-400 pl-5 font-extrabold text-white justify-center w-80 h-40 rounded'>
    <h1 className='bg-green-400 text-2xl'>{employee.tasks.filter(t => t.completed).length}</h1>
    <h1 className='bg-green-400 text-xl'>Completed</h1>
  </div>        

  <div className='flex flex-col bg-yellow-400 pl-5 font-extrabold justify-center w-80 h-40 rounded'>
    <h1 className='bg-yellow-400 text-2xl'>{employee.tasks.filter(t => t.accepted).length}</h1>
    <h1 className='bg-yellow-400 text-xl'>Accepted</h1>
  </div>

  <div className='flex flex-col bg-red-500 pl-5 font-extrabold text-white justify-center h-40 w-80 rounded'>
    <h1 className='bg-red-500 text-2xl'>{employee.tasks.filter(t => t.failed).length}</h1>
    <h1 className='bg-red-500 text-xl'>Failed</h1>
  </div>      

</div>
      <div className='h-full w-full '>
        <h1 className='flex justify-center items-center pt-4 text-white'>
          <GoTriangleUp />
        </h1>

        <div className='flex flex-row  mt-5 px-10 overflow-x-auto scrollbar-hide   w-full gap-2 '>
              <TaskLists data={employee}  setData={props.setData} />
        </div>

      </div>    
    </div>
  )
}

export default Employdashboard;