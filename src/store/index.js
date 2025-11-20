import { createStore } from "redux";

const InitalValue = {
    counter : 0,
}

const counterReducer = (store = InitalValue,action) =>{
    // console.log(store,action)
    if(action.type == 'INCREAMENT'){
        return {counter : store.counter + Number( Math.floor(Math.random() * 5000))}
    }
    else{
        if(store.counter >= 1){
            return {counter : store.counter - 1  }
        }
    }
    return store
}
 
const counterStore = createStore(counterReducer);

export default counterStore 