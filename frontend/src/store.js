// store.js
import { configureStore } from "@reduxjs/toolkit";
import { mainsReducer } from "./redux/reducers/mainsQuestionsReducer";

const store = configureStore({
  reducer: {
    mains: mainsReducer,  // <-- 'mains' key rakho
  },
});

export default store;
