import {userState} from 'react';
function TodoForm({onAdd}){
  const [task,setTask]=userState('');
  const [time,setTime]=userState('');

  const AddHandler=()=>{
    if(task.trim()===''){
      alert(`you did'nt added any Task`);
      return
    }
      onAdd(task, time);

    setTask("");
    setTime("");
  }

  return(
    <div>
      <input
      type='text'
      placeholder='Enter your Task'
      value={task}
      onChange={(e)=>setTask(e.target.value)}
      />

      <input
      type='time'
      value={time}
      onChange={(e)=>setTime(e.target.value)}

      />

      <button onClick={AddHandler}>Add</button>
    </div>
  )
}

export default TodoForm;
