import {configureStore} from "@reduxjs/toolkit";
import foodsReducer from "./modules/takeaway";
export default configureStore({
  reducer: {
    foods: foodsReducer
  }
})
