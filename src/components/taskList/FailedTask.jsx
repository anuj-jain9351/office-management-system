
const FailedTask = (props) => {

  return (
    <div>
      
          <div className='bg-red-500 rounded w-80 h-48 flex-shrink-0'>
            <div className='bg-red-500 rounded flex justify-between'>            
              <button className='bg-red-600 text-white h-6 rounded font-bold px-2 m-2'>{props.data.category}</button>
              <p className='bg-red-500 m-2 font-bold text-white'>{props.data.task_date}</p>
            </div>
            <h1 className='bg-red-500 text-white px-2 font-bold text-xl'>{props.data.task_title}</h1>
            <p className='bg-red-500 text-white px-2 font-semibold pb-4'> {props.data.task_description}</p>
             <button  className='bg-red-900 text-white font-bold mb-2 mx-2 px-2 py-1 rounded'>Make as Completed</button>
          </div>            
    </div>
  )
}

export default FailedTask
