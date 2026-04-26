import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../utils/axios";
import { toast } from "react-toastify";

export const register = createAsyncThunk("register", async(data, thunkAPI) => {
  try {
    const res = await axiosInstance.post("/auth/register", data);
    toast.success(res?.data?.message || 'User logged in successfully')
    return res?.data.user;
  } catch (error) {
    toast.error(error?.response?.data?.message || 'Failed to register user ')
    return thunkAPI.rejectWithValue(error?.response?.data?.message)
  }
})

export const login = createAsyncThunk("login", async(data,thunkAPI)=> {
  try {
    const res = await axiosInstance.post("/auth/login", data)
    toast.success(res?.data?.message || 'User logged in successfully')
    return res?.data?.user;
  } catch (error) {
    toast.error(error?.response?.data?.message || 'Failed to login user')
    return thunkAPI.rejectWithValue(error?.response?.data?.message)
  }
})

export const fetchUser = createAsyncThunk("fetchUser", async(_, thunkAPI)=> {
  try {
    const res = await axiosInstance.get('/auth/me');
    return res?.data?.user;
  } catch (error) {
    // toast.error(error?.response?.data?.message || 'Failed to fetch the user')
    console.log(error?.response?.data?.messsage)
    return thunkAPI.rejectWithValue(error?.response?.data?.message)
  }
})

export const logout = createAsyncThunk("logout", async(_, thunkAPI) => {
  try {
    const res = await axiosInstance.get('/auth/logout');
    toast.success(res?.data?.message || 'User loggout out successsfully')
  } catch (error) {
    toast.error(error?.response?.data?.message || 'Failed to logout')
    return thunkAPI.rejectWithValue(error?.response?.data?.message)
  }
})

export const registerWithGoogle = createAsyncThunk("registerWithGoogle", async(credential, thunkAPI) => {
  try {
    const res = await axiosInstance.post("/auth/google", {credential})
    return res?.data;
  } catch (error) {
    toast.error(error?.response?.error?.message || 'Failed to login with google');
    return thunkAPI.rejectWithValue(error?.response?.data?.message)
  }
})

const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    user: null,
  },
   reducers:{},
   extraReducers: (builder) => {
   builder
   .addCase(register.pending, (state)=> {
    state.loading = true;
   })
   .addCase(register.fulfilled, (state, action)=> {
    state.loading = false;
    state.user = action.payload;
   })
   .addCase(register.rejected, (state)=> {
    state.loading = false;
   })
   .addCase(login.pending, (state) => {
    state.loading  = true;
   })
   .addCase(login.fulfilled, (state, action) => {
    state.loading  = false;
    state.user = action.payload;
   })
   .addCase(login.rejected, (state) => {
    state.loading  = false;
   })
   .addCase(fetchUser.pending, (state) => {
    state.loading = true;
   })
   .addCase(fetchUser.fulfilled, (state, action) => {
    state.loading = false;
    state.user = action.payload;
   })
   .addCase(fetchUser.rejected, (state) =>{
    state.loading = false;
   })
   .addCase(logout.pending, (state) => {
    state.loading = true;
   })
   .addCase(logout.fulfilled, (state, action) => {
    state.loading = false;
    state.user = null;
   })
   .addCase(logout.rejected, (state) => {
    state.loading = false;
   })
   .addCase(registerWithGoogle.pending, (state) => {
  state.loading = true;
})
.addCase(registerWithGoogle.fulfilled, (state, action) => {
  state.loading = false;
  state.user = action.payload;
})
.addCase(registerWithGoogle.rejected, (state) => {
  state.loading = false;
})
   }
})

export default authSlice.reducer;