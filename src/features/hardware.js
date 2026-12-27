import { createSlice } from '@reduxjs/toolkit'

export const hardware = createSlice({
    name:"hardware",
    initialState: {
        value: {
            id:1,
            hard:{}
        },
    },
    reducers:{
        setHardwareId:(state,action)=>{
            state.value.id = action.payload
        },
        setHard:(state,action)=>{
            state.value.hard = action.payload
        }

    }

})
export const { setHardwareId,setHard } = hardware.actions

export default hardware.reducer