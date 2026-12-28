export const initialState = {
  tipos: { data: [], loading: false, error: null },
};

export default function reducer(state, action) {
  switch (action.type) {
     case 'TIPOS_LOADING':
      return { ...state, tipos: { ...state.tipos, loading: true, error: null } };
    case 'TIPOS_LOADED':
      return { ...state, tipos: { data: action.payload.data, loading: false, error: null } };
    case 'TIPOS_ERROR':
      return { ...state, tipos: { ...state.tipos, loading: false, error: action.payload.error } };
    case 'TIPOS_CREATED':
      return { ...state, tipos: { ...state.tipos, data: [...state.tipos.data, action.payload.tipo] } };
    default:
      return state;
  }
}