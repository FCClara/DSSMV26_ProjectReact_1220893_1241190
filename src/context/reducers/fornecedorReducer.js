export const initialState = {
  fornecedores: {data: [] },
};

export default function reducer(state, action){
  switch (action.type){
    case 'FORNECEDOR_CREATED':
      return{
        ...state,
        fornecedores: {
          ...state.fornecedores,
          data: [...state.fornecedores.data, action.payload.fornecedor],
        },
      };
    default:
      return state;
  }
}
