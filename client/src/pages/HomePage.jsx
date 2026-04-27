import { LogOut, Pencil, Search, Trash, Trash2 } from 'lucide-react'
import React, { useEffect } from 'react'
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import {  deleteTodo, fetchTodos, markTodo } from '../store/slices/todo.slice';
import AddTodo from '../components/AddTodo';
import { toggleAddTodoModal, toggleEditTodoModal } from '../store/slices/popup.slice';
import { logout } from '../store/slices/auth.slice';
import EditTodo from '../components/EditTodo';

const HomePage = () => {

  const dispatch = useDispatch();
  const {loading , todos} = useSelector(state => state.todo)
  const { isAddTodoModalOpen, isEditModalOpen } = useSelector(state => state.popup)
  const {user} = useSelector(state => state.auth)

 const [searchQuery, setSearchQuery] = useState('')
 const [filterCategory, setFilteredCatgeory] = useState('all')
 const [selectedTodo, setSelectedTodo] = useState(null)


  const handleMark = (id) => {
    dispatch(markTodo(id))
  }

  const filteredTodo = todos.filter(todo => {
    const todoMatches = (todo.text || '').toLowerCase().includes(searchQuery.toLowerCase());

    const categoryMatches = filterCategory === 'all' || todo.status === filterCategory;

    return todoMatches && categoryMatches
  })


  const toggleAddTodo = () => {
    dispatch(toggleAddTodoModal())
  }

  const openEditTodo = () => {
    if(!selectedTodo) return 
    dispatch(toggleEditTodoModal())

  }

  const handleLogout = () => {
    dispatch(logout())
  }

  const handleDelete = (id) => {
    dispatch(deleteTodo(id))
  }

  return (
    <div className="bg-[url(/bg.jpg)]  h-screen bg-cover bg-center text-white overflow-x-hidden">
      
      <div className='m-4 flex flex-col items-center justify-center gap-4'>
        {/* Header */}
        <div className='flex items-center justify-between w-full max-w-md '>
          <button className='flex'
          onClick={() => handleLogout()}
          >
            <LogOut size={22}/>
          </button>
          <h1 className='text-2xl font-bold text-center'>Todos</h1>
          <div className='bg-blue-400 px-4 py-2 rounded-full'
           
          >
            <span className=' text-white'>{user?.username?.slice(0,1)[0]}</span>
          </div>
        </div>

        {/* Searchbar */}
        <div className='flex  flex-col  gap-4 w-full max-w-md overflow-hidden '>

          {/* filter */}
          <div className='flex items-center gap-1'>
          <div className='relative flex-1'>
            <Search className='absolute top-1 left-1 text-slate-500' />
          <input 
          type="text" 
          className='input'
          placeholder='Search note...'
          value={searchQuery}
          onChange={(e)=> setSearchQuery(e.target.value)}
          />
          </div>

          <div className='w-15'>
            <select
            value={filterCategory}
            onChange={(e) => setFilteredCatgeory(e.target.value)}
            className=' bg-blue-500 text-white py-1.5  rounded focus:outline-none'>
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="overdue">Overdue</option>
              <option value="due">Due</option>
            </select>
          </div>
          </div>

            {/* btn */}
          <div>
            <button
            onClick={()=> toggleAddTodo()}
            className='btn bg-blue-500'
            // disabled={loading || !text}
            >
              {/* {loading ? 'Adding...' : 'Add Todo'} */}
              Add Todo
            </button>
          </div>

        </div>

        {/* todos */}
        <div className='w-full px-12 max-w-md min-w-md overscroll-x-auto backdrop-blur-sm border border-green-200 rounded-lg py-6 shadow-2xl'>

          <div className='space-y-2'>
            {filteredTodo && filteredTodo.length > 0 ? (
              filteredTodo.map((todo) => (
                <div
                key={todo._id}
                className='space-x-2 border-b'
                >
                  <div className=' flex items-center justify-between '>
                    <div className='space-x-2'>
                  <input
                   type="checkbox"
                  checked={!!todo?.isCompleted }
                   onChange={()=>handleMark(todo._id)}/>
                  <span 
                  className={`${todo?.isCompleted ? "line-through text-gray-500": ""}`}
                  >
                    {todo?.text}          
                  </span>
                  </div>

                    {/* action */}
                    <div className=' flex space-x-2 '>
                      <button
                      onClick={() => {
                        setSelectedTodo(todo._id)
                        openEditTodo()
                      }}
                      className='text-slate-100 hover:text-black'
                      >
                        <Pencil size={18}/>
                      </button>

                      <button
                      className={`text-red-600 hover:text-red-700 hover:scale-105 
                       ${user?.role === "admin" ? "block" : "hidden"}
                        `}
                        onClick={()=> handleDelete(todo._id)}
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                   </div>


                </div>
              ))
            ) : (
              <div className='flex items-center justify-center'>
                <p>No todos yet!!!</p>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* todo model */}
      {
        isAddTodoModalOpen && <AddTodo />
      }

     {/* edit todo model */}
     {
      isEditModalOpen && <EditTodo selectedTodo={selectedTodo} />
     }
    </div>
  )
}

export default HomePage






    // const {loading: todoLoading} = useSelector(state => state.todo);
  

  //  if(todoLoading) return <Loader />