import {createSlice} from "@reduxjs/toolkit"
const cart=createSlice({
    name:'cardslice',
    initialState:{
        items:[],
        count:0,
    },
    // id:123,
    // name:pizza,
    // quantity=1;

    //  items=[i{id:pizza,name:pizza,quantity=1},{id:122,name:allo chilli,quantity:1}];
    //if we want to add pizza again then
    reducers:{
        addItems:(state,action)=>{
           state.items.push({...action.payload , quantity:1}),
           state.count++;
        },
        IncrementItems:(state,action)=>{
          const element=state.items.find(item=>item.id===action.payload.id)
          element.quantity+=1;
          state.count++;
        },
       DecrementItems: (state,action)=>{
        const element =  state.items.find(item=> item.id===action.payload.id);
        if(element.quantity>1){
            element.quantity-=1;
        }
        else{
            state.items = state.items.filter(item=> item.id!=action.payload.id);
        }
        state.count--;
       }

    }
})
export const {addItems,IncrementItems,DecrementItems}=cart.actions;
export default cart.reducer;