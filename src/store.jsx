import { configureStore } from '@reduxjs/toolkit'
import userReducer from './utils/reducers/userSlice'

export const store = configureStore({
  reducer: {user:userReducer}
})