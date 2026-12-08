import { useReducer } from 'react';

const initialState = {
  step: 1,
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return { ...state, [action.field]: action.value };
    case 'NEXT_STEP':
      return { ...state, step: state.step + 1 };
    case 'PREVIOUS_STEP':
      return { ...state, step: state.step - 1 };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

const UseFormReducer = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleChange = (e) => {
    dispatch({
      type: 'UPDATE_FIELD',
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted:', state);
    alert('Form submitted!');
  };

  return (
    <>
      <h1>Multi Step Form</h1>
      <p>Step {state.step} of 3</p>

      <form onSubmit={handleSubmit}>
        {state.step === 1 && (
          <>
            <label htmlFor="firstName">First Name:</label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              value={state.firstName}
              onChange={handleChange}
            />
            <label htmlFor="lastName">Last Name:</label>
            <input
              id="lastName"
              type="text"
              name="lastName"
              value={state.lastName}
              onChange={handleChange}
            />
          </>
        )}

        {state.step === 2 && (
          <>
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              type="email"
              name="email"
              value={state.email}
              onChange={handleChange}
            />
            <label htmlFor="phone">Phone:</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              value={state.phone}
              onChange={handleChange}
            />
          </>
        )}

        {state.step === 3 && (
          <div>
            <h2>Review</h2>
            <p>Name: {state.firstName} {state.lastName}</p>
            <p>Email: {state.email}</p>
            <p>Phone: {state.phone}</p>
          </div>
        )}

        <div>
          {state.step > 1 && (
            <button type="button" onClick={() => dispatch({ type: 'PREVIOUS_STEP' })}>
              Previous
            </button>
          )}
          {state.step < 3 && (
            <button type="button" onClick={() => dispatch({ type: 'NEXT_STEP' })}>
              Next
            </button>
          )}
          {state.step === 3 && <button type="submit">Submit</button>}
          <button type="button" onClick={() => dispatch({ type: 'RESET' })}>
            Reset
          </button>
        </div>
      </form>
    </>
  );
};

export default UseFormReducer;