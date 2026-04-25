import { createSlice } from "@reduxjs/toolkit";

const popupSlice = createSlice({
  name:'popup',
  initialState: {
    loading : false,
    isAddTodoModalOpen : false,
    isEditModalOpen: false,
  },
  reducers: {
    toggleAddTodoModal : (state) => {
      state.isAddTodoModalOpen = !state.isAddTodoModalOpen;
    },
    toggleEditTodoModal: (state) => {
      state.isEditModalOpen = !state.isEditModalOpen
    }
  }
})

export const  { toggleAddTodoModal, toggleEditTodoModal } = popupSlice.actions;

export default popupSlice.reducer;