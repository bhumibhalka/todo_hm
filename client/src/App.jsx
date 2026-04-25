import React from 'react'
import { Route, Routes } from 'react-router-dom'
import {Navigate} from 'react-router-dom'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import NotFoundPage from './pages/NotFoundPage'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { fetchUser } from './store/slices/auth.slice'
import HomePage from './pages/HomePage'
import { Loader } from 'lucide-react'
import { fetchTodos, getTodos } from './store/slices/todo.slice'


const ProtectedRoute = ({children, isProtected}) => {
  const {user} = useSelector(state => state.auth)

  if (isProtected && !user) return <Navigate to='/login' />
  if (!isProtected && user) return <Navigate to='/home' />
  return children
}
  
const App = () => {

  const dispatch = useDispatch();
  const {loading, user} = useSelector(state => state.auth);

  useEffect(()=> {
    dispatch(fetchUser())
  },[])

useEffect(() => {
  if (user?.role === "admin") {
    dispatch(getTodos())
  } else {
    dispatch(fetchTodos())
  }
}, [dispatch, user])

  if(loading) return <div className='h-screen w-full flex flex-col items-center justify-center'><Loader /> <p>Loading...</p></div>



  return (
    <Routes>

      {/* auth */}
      <Route path='/' element={<Navigate to='/login' />} />
      <Route path='/login' element={<ProtectedRoute isProtected={false}> <Login /></ProtectedRoute>} />
      <Route path='/register' element={<ProtectedRoute isProtected={false}> <Register /></ProtectedRoute> } />
      <Route path='*' element={<NotFoundPage />} />

      {/* admin */}
      {/* <Route >
        <Route index element={<HomePage />} />
      </Route> */}

      <Route path='/home' element={<ProtectedRoute isProtected={true}><HomePage /></ProtectedRoute>} />

    </Routes>
  )
}

export default App