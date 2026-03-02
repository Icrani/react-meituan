//编写store
import {createSlice} from "@reduxjs/toolkit";
import axios from "axios";

const foodsStore = createSlice({
  name: 'foods',
  initialState: {
    foodsList: []
  },
  reducers: {
    setFoodsList(state, action) {
      state.foodsList = action.payload
    }
  }
})

//异步请求
export const {setFoodsList} = foodsStore.actions
const axiosFoodsList = () => {
  return async dispatch => {
      const res = await axios.get('http://localhost:3004/takeaway')
      dispatch(setFoodsList(res.data))
  }
}



export {
  axiosFoodsList
}
export default foodsStore.reducer