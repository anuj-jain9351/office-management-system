import { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AcceptTask = ({data}) => {
    const {userData,setUserData} = useContext(AuthContext)
    
    const handlesubmit = (statusType)=>{
      const updatedEmployee = userData.employee.map(emp=>{
        const Task = emp.tasks?.some(t=>t.task_title === data.task_title)
  
        if(Task){
          const updateTasks = emp.tasks.map(task=>{
            if(task.task_title === data.task_title){
              return{
                ...task,
                active:false,
                completed :statusType === "completed",
            accepted:false,
              }
            }
            return task
          })
          return{...emp, tasks: updateTasks}
        }

        return emp;
      }) 
  
      const newUserData = {...userData,employee:updatedEmployee}
      setUserData(newUserData);
  
      localStorage.setItem('employee',JSON.stringify(updatedEmployee))
  
      const loggedInUser = JSON.parse(localStorage.getItem('LogdineUser'))
  if(loggedInUser) {
      const currentEmp = updatedEmployee.find(e => e.email === loggedInUser.data.email)
      localStorage.setItem('LogdineUser', JSON.stringify({ ...loggedInUser, data: currentEmp }))
  }
  
    }
  
  return (
    <div>
                <div className='bg-yellow-400 rounded w-80 h-48 flex-shrink-0'>
            <div className='bg-yellow-400 rounded flex justify-between'>            
              <button className='bg-red-600 text-white h-6 rounded font-bold px-2 m-2'>{data.category}</button>
              <p className='bg-yellow-400 m-2 font-bold text-white'>{data.task_date}</p>
            </div>
            <h1 className='bg-yellow-400 text-white px-2 font-bold text-xl'>{data.task_title}</h1>
            <p className='bg-yellow-400 text-white px-2 font-semibold pb-4'>
              {data.task_description}
            </p>
                  <button
        onClick={()=> handlesubmit('completed')} 
         className='bg-green-500 text-white font-bold mb-2 mx-2 px-2 py-1 rounded'>
          Make as Completed
        </button>
        
          </div>
    </div>
  )
}

export default AcceptTask
