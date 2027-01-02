import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./utils/reducers/userSlice";
import feedReducer from "./utils/reducers/feedSlice";
import connectionSlice from "./utils/reducers/connectionSlice";
export const store = configureStore({
  reducer: {
    user: userReducer,
    feed: feedReducer,
    connection: connectionSlice,
  },
});
