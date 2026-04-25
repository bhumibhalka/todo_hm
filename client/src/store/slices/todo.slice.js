import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../utils/axios";
import { toast } from "react-toastify";

export const addTodo = createAsyncThunk("addTodo",async(text, thunkAPI) => {
  try {
    const res = await axiosInstance.post('/todo/add',{text});
    toast.success(res?.data?.message || 'Todo added successfully');
    return res?.data;
  } catch (error) {
    toast.error(error?.response?.data?.message || 'Failed to add todo')
    return thunkAPI.rejectWithValue(error?.response?.data?.message);
  }
})

export const markTodo = createAsyncThunk("markTodo", async(id, thunkAPI)=> {
  try {
    const res = await axiosInstance.put('/todo/mark-as-completed',{id});
    toast.success(res?.data?.message || 'Todo added successfully');
    return res?.data;
  } catch (error) {
    toast.error(error?.response?.data?.message || 'Failed to mark as completed')
    return thunkAPI.rejectWithValue(error?.response?.data?.message)
  }
})

export const fetchTodos = createAsyncThunk("fetchTodos", async(_, thunkAPI) => {
  try {
    const res = await axiosInstance.get('/todo/fetch-todos');
    return res?.data?.todos;
  } catch (error) {
    // toast.error(error?.response?.data?.message || 'Failed to fetch todos')

    return thunkAPI.rejectWithValue(error?.response?.data?.message)
  }

})

export const editTodo = createAsyncThunk("editTodo", async({id, text},thunkAPI) => {
  try {
    const res = await axiosInstance.put("/todo/edit-todo",{id,text});
    toast.success(res?.data?.message || 'Todo edited successfully')
    return res?.data?.todo;
  } catch (error) {
    toast.error(error?.response?.data?.message || 'Failed to edit todo')
    return thunkAPI.rejectWithValue(error?.response?.data?.message)
  }
})

export const deleteTodo = createAsyncThunk("deleteTodo", async(id,thunkAPI)=> {
  try {
    const res = await axiosInstance.delete(`/todo/delete/${id}`)
    toast.success(res?.data?.message || 'Todo deleted successfully')
    return res?.data?.data;
  } catch (error) {
    toast.error(error?.response?.data?.message || 'Failed to delete todo' )
    return thunkAPI.rejectWithValue(error?.response?.data?.message)
  }
})

export const getTodos = createAsyncThunk("getTodos", async(_, thunkAPI) => {
  try {
    const res = await axiosInstance.get('/admin/all-todos');
    return res?.data?.todos;
  } catch (error) {
    console.log(error?.response?.data?.message)
    return thunkAPI.rejectWithValue(error?.response?.data?.message)
  }
})

const todoSlice = createSlice({
  name: 'todo',
  initialState: {
    loading : false,
    todos: [],
    completed: [],
  },
  reducers: {},
  extraReducers: (builder) => {
   builder
   .addCase(addTodo.pending, (state)=> {
    state.loading = true;
   })
   .addCase(addTodo.fulfilled, (state, action) => {
    state.loading = false;
    state.todos.push(action.payload?.todo);
   })
   .addCase(addTodo.rejected, (state)=> {
    state.loading = false;
   })
   .addCase(markTodo.pending, (state) => {
    state.loading = true;
   })
   .addCase(markTodo.fulfilled, (state, action) => {
    state.loading = false;
    const updatedTodo = action.payload?.todo;

    if(updatedTodo){state.todos = state.todos.map(todo=> todo._id === updatedTodo._id ? updatedTodo : todo)

    }
   })
   .addCase(markTodo.rejected, (state) => {
    state.loading = false;
   })
   .addCase(fetchTodos.pending, (state) => {
    state.loading = true;
   })
   .addCase(fetchTodos.fulfilled, (state, action) => {
    state.loading = false;
    state.todos = action.payload;
   })
   .addCase(fetchTodos.rejected, (state)=> {
    state.loading = false;
   })
   .addCase(editTodo.pending, (state)=> {
    state.loading = true;
   })
   .addCase(editTodo.fulfilled, (state, action) => {
    state.loading = false;
    state.todos = state.todos.map(todo => todo._id === action.payload._id ? action.payload : todo)
   })
   .addCase(editTodo.rejected, (state)=> {
    state.loading = false;
   })
   .addCase(deleteTodo.pending, (state) => {
    state.loading = true;
   })
   .addCase(deleteTodo.fulfilled, (state, action) => {
    state.loading = false;
    state.todos = state.todos.filter(todo => todo._id !== action.payload)
   })
   .addCase(deleteTodo.rejected, (state) => {
    state.loading = false;
   })
   .addCase(getTodos.pending, (state)=> {
    state.loading = true;
   })
   .addCase(getTodos.fulfilled, (state, action) => {
    state.loading = false;
    state.todos = action.payload;
   })
   .addCase(getTodos.rejected,(state) => {
    state.loading = false;
   })
  }
})

export default todoSlice.reducer;
