import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  taskArray: [], // schema: [{title, status}]
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.taskArray.push({
        title: action.payload,
        status: "pending",
      });
    },

    deleteTask: (state, action) => {
      state.taskArray.splice(action.payload, 1);
    },

    toggleStatus: (state, action) => {
      const task = state.taskArray[action.payload];
      if (task.status === "pending") {
        task.status = "done";
      } else {
        task.status = "pending";
      }
    },
  },
});

export const { addTask, deleteTask, toggleStatus } = taskSlice.actions;
export default taskSlice.reducer;