export const initialState = {
  produtos: { data: [], loading: false, error: null },
};

export default function reducer(state, action) {
  switch (action.type) {
    case 'PRODUTOS_LOADING':
      return { ...state, produtos: { ...state.produtos, loading: true, error: null } };
    case 'PRODUTOS_LOADED':
      return { ...state, produtos: { data: action.payload.data, loading: false, error: null } };
    case 'PRODUTOS_ERROR':
      return { ...state, produtos: { ...state.produtos, loading: false, error: action.payload.error } };
    case 'PRODUTOS_CREATED':
      return { ...state, produtos:{...state.produtos, data:[...state.produtos.data, action.payload.produtos]}}
    default:
      return state;
  }
}