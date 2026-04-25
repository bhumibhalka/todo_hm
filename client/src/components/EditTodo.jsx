import React, { useState } from 'react'
import { toggleEditTodoModal } from '../store/slices/popup.slice'
import { editTodo } from '../store/slices/todo.slice'
import { useDispatch, useSelector } from 'react-redux'
import { X } from 'lucide-react'

const EditTodo = ({selectedTodo}) => {

  const dispatch = useDispatch()
  const {isEditModalOpen} = useSelector(state => state.popup)
  const {loading } = useSelector(state => state.todo)

  const [ text , setText] = useState('')

  const closeModal = () => {
    dispatch(toggleEditTodoModal())
  }

   const handleSubmit = () => {
      if(!text.trim()) return
      dispatch(editTodo({id:selectedTodo, text:text}))
      closeModal();
      setText('')
    }
  return (
    <div
    className='bg-black/50 fixed inset-0 flex items-center justify-center z-50 h-screen backdrop-blur-sm '
    >
      <div className='bg-black rounded-lg w-full max-w-md p-4 space-y-4'>
        {/* Header */}
        <div className='flex items-center justify-between'>
          <h3 className='text-2xl font-semibold'>Edit Todo</h3>
          <X onClick={()=> closeModal()} className='hover:scale-110' />
        </div>

        <hr />

        {/* form */}

        <form  className='space-y-4' onSubmit={handleSubmit}>
          <div>
            <label className='label'>Todo <sup>*</sup></label>
            <input
             type="text"
             value={text}
             onChange={(e) => setText(e.target.value)}
             required
             className='border w-full rounded px-2 py-1  focus:outline-none text-sm border-slate-400'
             placeholder='Workout'
             />
          </div>

          <div className='flex items-center justify-end gap-2'>
            <button
            type='button'
            className='bg-red-500 text-white px-2 py-0.5 rounded font-semibold hover:bg-red-600 hover:scale-105 transition-all duration-300 hover:shadow-sm'
            onClick={()=> closeModal()}
            >
              Cancel
            </button>

            <button
            type='submit'
            className='bg-blue-500 text-white px-4 py-0.5 rounded font-semibold hover:bg-blue-600 hover:scale-105 transition-all duration-300 hover:shadow-sm disabled:cursor-not-allowed'
            disabled={loading || !text.trim()}
            >
              {loading ? "Editing..." : "Edit"}
            </button>
          </div>
        </form>

      </div>
    </div>
  )
}


export default EditTodo