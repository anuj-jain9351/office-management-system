import Header from '../Author/Header'
import { AuthContext } from '../../context/AuthProvider'
import { useContext, useState } from 'react';

const Admindashboard = (props) => {
  const [task_title,setTask_title] = useState('')
  const [task_date,setTask_date] = useState('');  
  const [asign,setAsign] = useState('');
  const [category,setCategory] = useState('');
  const [task_description,setTask_description] = useState('');  
  const { userData,setUserData} = useContext(AuthContext)
 
 const click = () => {

  const newTask = {
    task_title,
    task_date,
    asign,
    category,
    task_description,
    active: true,
    completed: false,
    accepted: false,
    failed: false
  }

  const newemploy = JSON.parse(localStorage.getItem("employee"))

  newemploy.forEach(e => {
    if (asign == e.firstname) {

      if (!e.tasks) {
        e.tasks = []
      }

      e.tasks.push(newTask)  
      e.activeTasks += 1

    }
  })

  localStorage.setItem('employee', JSON.stringify(newemploy))

  setUserData({
    ...userData,
    employee: [...newemploy]
  })

setTask_title('')
  setTask_date('')
  setAsign('')
  setCategory('')
  setTask_description('')
} 
      const authData = useContext(AuthContext);  
      const usedata = authData.userData.employee;  
       
  return (  
    <div>
      <h1 className='flex justify-center items-center text-white'>Admin dashboard</h1>

       <Header changeUser={props.changeUser} data={props.data}/>

       <div className='bg-gray-800  flex justify-between   mx-3 p-5'>
       <div className='flex flex-col w-96 gap-5 bg-gray-800'>
     
  <div className='flex flex-col h-10'>
  <span className='text-white bg-gray-800'>Task Title</span>
  <input 
    value={task_title} onChange={(e)=>setTask_title(e.target.value )}
    className='border ' type="text" placeholder='Make a UI design'/>
  </div>

    <div className='flex flex-col h-10'>
    <span className='text-white bg-gray-800'>Date</span>
    <input 
      value={task_date} onChange={(e)=>setTask_date(e.target.value)}
      className='border' type="date" placeholder='dd/mm/yyyy' />
  </div>

    <div className='flex flex-col h-10'>
      <span className='text-white bg-gray-800'>Asign to</span>
      <input
        value={asign} onChange={(e)=>setAsign(e.target.value)} 
        className='border' type="text" placeholder='employee name' />
     </div>


    <div className='flex flex-col h-10'>
      <span className='text-white bg-gray-800'>Category</span>
      <input
        value={category} onChange={(e)=>setCategory(e.target.value)}
        className='border' type="text" placeholder='design,dev,etc'/>
      </div>
  </div>


  <div className='bg-gray-800 w-80 '>
  <textarea value={task_description} 
    onChange={(e)=>setTask_description(e.target.value) } 
    className='bg-black rounded text-white w-full h-40 border-2 border-white' name="jjj" id="">
  </textarea>
  
  <button onClick={click} 
    className='bg-green-500 flex justify-center items-center font-bold w-full p-2 rounded'>
      Create Task
  </button>
</div>
</div>
  
<div className='bg-gray-800 h-44 mx-3 my-2 rounded p-2 overflow-y-auto overflow-hidden scrollbar-hide   flex  flex-col gap-2'>

        <div className='bg-white flex justify-between text-black px-12'>
          <h1 className=' bg-white text-black'>Employee Name</h1>
          <h1 className=' bg-white text-black'>Accepted Task</h1>
          <h1 className=' bg-white text-black'>New Task</h1>
          <h1 className=' bg-white text-black'>Completed</h1>
          <h1 className=' bg-white text-black'>Failed</h1>
         </div>    

          {usedata.map((e,index)=>{
           return (
          <div key={index} className='bg-red-400 rounded  flex justify-between'>            
          <h1 className='bg-red-400 rounded px-12 pt-2 text-white  font-bold'>{e.firstname}</h1>
          <h1 className='bg-red-400 px-12 pt-2 text-white  font-bold'>{e.accepted}</h1>
          <h1 className='bg-green-400 px-12 pt-2 text-white  font-bold'>{e.activeTasks}</h1>
          <h1 className='bg-red-400 px-12 pt-2 text-white  font-bold'>{e.completedTasks}</h1>
          <h1 className='bg-red-400 px-12 pt-2 text-white  font-bold'>{e.failedTasks}</h1>
          </div>
           )
          })}
      </div>
    </div>
  )
}
export default Admindashboard
