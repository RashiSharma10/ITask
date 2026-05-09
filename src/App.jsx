import { useState, useEffect } from 'react';
import Navbar from './components/navbar';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import { v4 as uuidv4 } from 'uuid';

// import './App.css'

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(true);

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"));
      setTodos(todos);
    }
  }, []);

  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const toggleFinished = () => {
    setshowFinished(!showFinished);
  };

  const handleEdit = (id) => {
    let t = todos.filter(i => i.id === id);
    setTodo(t[0].todo);
    let newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
    saveToLS();
  };

  const handleDelete = (id) => {
    let newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
    saveToLS();
  };

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
    saveToLS();
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => item.id === id);
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToLS();
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 w-full sm:w-[200px] md:w-4/5 lg:w-3/5 rounded-xl p-5 bg-violet-100 min-h-[80vh]">
        <h1 className='font-bold text-center text-3xl mb-5'>
          iTask - Manage your todos at one place
        </h1>

        <div className="addTodo my-5 flex flex-col sm:flex-row sm:items-center sm:gap-4">
          <h2 className="text-lg font-bold mb-2 sm:mb-0">Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className="bg-white text-black w-full sm:w-80 md:w-96 p-2 rounded" />
          <button
            onClick={handleAdd}
            disabled={todo.length <= 3}
            className='w-full sm:w-auto bg-violet-800 hover:bg-violet-950 disabled:bg-violet-500 p-3 py-1 text-sm font-bold text-white rounded-md sm:ml-4 mt-2 sm:mt-0'
          >
            Save
          </button>
        </div>

        <div className="flex items-center my-4">
          <input id='show' type="checkbox" checked={showFinished} onChange={toggleFinished} />
          <label className='mx-2' htmlFor="show">Show Finished</label>
        </div>

        <h2 className="text-lg font-bold mb-3">Your Todos</h2>

        <div className="todos">
          {todos.length === 0 && <div>No task</div>}
          {todos.map(item => (
            (showFinished || !item.isCompleted) && (
              <div key={item.id} className="todo flex flex-col sm:flex-row sm:justify-between items-start sm:items-center my-3 gap-2 sm:gap-0">
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />
                <div className={item.isCompleted ? "line-through mt-2 sm:mt-0" : "mt-2 sm:mt-0"}>
                  {item.todo}
                </div>
                <div className="buttons flex flex-col sm:flex-row gap-2 sm:gap-0 mt-2 sm:mt-0">
                  <button onClick={() => handleEdit(item.id)} className='w-full sm:w-auto bg-violet-800 hover:bg-violet-950 p-3 py-1 text-sm font-bold text-white rounded-md sm:mx-2' >
                    Edit</button>
                  <button onClick={() => handleDelete(item.id)} className='w-full sm:w-auto bg-violet-800 hover:bg-violet-950 p-3 py-1 text-sm font-bold text-white rounded-md sm:mx-2'>
                    Delete </button>
                </div>
              </div>
            )
          ))}
        </div>``
      </div>
    </>
  );
}

export default App;
