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
    case 'PRODUTO_CREATED':
      return {...state, produtos: { ...state.produtos, data: [...state.produtos.data, action.payload.produto] } };
    case 'PRODUTO_UPDATED':
      return {
        ...state,
        produtos: {
          ...state.produtos,
          data: state.produtos.data.map((p) =>
          p._id === action.payload.id ? { ...p, ...action.payload.campos }: p
          ),
        },
      };
      default:
      return state;
  }
}