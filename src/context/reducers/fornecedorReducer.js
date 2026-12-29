export const initialState = {
  fornecedores: {data: [] },
};

export default function reducer(state, action){
  switch (action.type){
    case 'FORNECEDOR_CREATED':
      return {...state, fornecedores: {...state.fornecedores,
              data: [...state.fornecedores.data, action.payload.fornecedor],},
    
      };
    case 'FORNECEDOR_LOADING':
      return { ...state, fornecedores: { ...state.fornecedores, loading: true, error: null } };
    case 'FORNECEDOR_LOADED':
      return { ...state, fornecedores: { data: action.payload.data, loading: false, error: null } };
    case 'FORNECEDOR_ERROR':
      return { ...state, fornecedores: { ...state.fornecedores, loading: false, error: action.payload.error } };
    default:
      return state;
  }
}
