
import { useState  ,    useReducer} from "react";
const DoubleCounter = () => {
  
    const initialState={
        countA:0,
        countB:0
    }

   const reducer=(state, action) => {
        switch(action.type) {
            case 'INCREMENT_A':
                return {...state, countA: state.countA + 1};
                case 'DECREMENT_A':
                return {...state, countA: state.countA - 1};
            case 'DECREMENT_B':
                return {...state, countB: state.countB - 1};
            case 'INCREMENT_B':
                return {...state, countB: state.countB + 1};

                case 'RESET BOTH':
                return initialState;
            default:
                return state;
        }
    }
          const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <div>
            <h1>Counter A: {state.countA}</h1>
            <button onClick={() => dispatch({ type: "INCREMENT_A" })}>Increment A</button>
            <button onClick={() => dispatch({ type: "DECREMENT_A" })}>Decrement A</button>
            <h1>Counter B: {state.countB}</h1>
            <button onClick={() => dispatch({ type: "INCREMENT_B" })}>Increment B</button>
            <button onClick={() => dispatch({ type: "DECREMENT_B" })}>Decrement B</button>
            <button onClick={() => dispatch({ type: "RESET BOTH" })}>Reset Both</button>
            </div>

  ) 
} 
export default DoubleCounter;