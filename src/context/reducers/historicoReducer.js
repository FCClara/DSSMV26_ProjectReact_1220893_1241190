export const initialState = {
  historico: { data: [], loading: false, error: null },
};

export default function reducer(state, action) {
  switch (action.type) {
    case 'HISTORICO_LOADING':
      return { ...state, historico: { ...state.historico, loading: true, error: null } };
    case 'HISTORICO_LOADED':
      return { ...state, historico: { data: action.payload.data, loading: false, error: null } };
    case 'HISTORICO_ERROR':
      return { ...state, historico: { ...state.historico, loading: false, error: action.payload.error } };
    default:
      return state;
  }
}