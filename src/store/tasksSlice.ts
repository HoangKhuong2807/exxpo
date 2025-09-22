import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

interface TasksState {
  list: Task[];
}

const initialState: TasksState = {
  list: [],
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action: PayloadAction<Task>) {
        // Add newest at the top
        state.list.unshift(action.payload);
      },
      prepare(title: string) {
        return { payload: { id: nanoid(), title, completed: false } as Task };
      },
    },
    toggleTask(state, action: PayloadAction<string>) {
      const t = state.list.find((x) => x.id === action.payload);
      if (t) t.completed = !t.completed;
    },
    removeTask(state, action: PayloadAction<string>) {
      state.list = state.list.filter((x) => x.id !== action.payload);
    },
    clearAll(state) {
      state.list = [];
    },
  },
});

export const { addTask, toggleTask, removeTask, clearAll } = tasksSlice.actions;
export default tasksSlice.reducer;
