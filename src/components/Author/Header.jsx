
const Header = (props) => {
    
const logoutuset = ()=>{
  localStorage.setItem('LogdineUser','')

  props.changeUser('')

}
  
  return (  
    <div className='text-white flex justify-between p-5 px-10'>
      
      <h1 className='' >Hello <br /><span className=' text-xl font-extrabold'>{props.data.firstname}🖐</span> </h1>
      <button onClick={logoutuset}  className='bg-red-500 h-10 px-2 mt-6  rounded font-semibold' >Log out</button>
    </div>
  )
}

export default Header
