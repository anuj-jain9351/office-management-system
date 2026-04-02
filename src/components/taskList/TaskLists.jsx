import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import AcceptTask from './AcceptTask'
import FailedTask from './FailedTask'

const TaskLists = ({data,setData}) => {
  return (
    <div className='flex flex-row text-white mt-5 px-10 overflow-x-auto scrollbar-hide   w-full gap-2 '>
     {data.tasks.map((e,index)=>{  

    if(e.completed){
        return    <CompleteTask key={index}  data={e} setData={setData}/>
        
      }
    if(e.failed){
      return <FailedTask key={index} data={e} setData={setData}/>      
    }

    if(e.accepted){
        return    <AcceptTask key={index}  data={e} setData={setData}/>
      
      }

    if(e.active){
      return <NewTask key={index}  data={e} setData={setData} />
      
    }

      else{
        return null
      }

     })}
          
    </div>
  )
}

export default TaskLists
