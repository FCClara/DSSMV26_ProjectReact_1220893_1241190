import dispatcher from '../flux/dispatcher';
import ActionTypes from '../flux/actionTypes';

let state = { produtos: [], loading: false, error: null };
const listeners = new Set();

const emitChange = () => listeners.forEach((fn) => fn());

const produtosStore = {
  getState: () => state,

  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener); // unsubscribe
  },
};

dispatcher.register((action) => {
  switch (action.type) {
    case ActionTypes.PRODUTOS_LOADING:
      state = { ...state, loading: true, error: null };
      break;
    case ActionTypes.PRODUTOS_LOADED:
      state = { produtos: action.produtos, loading: false, error: null };
      break;
    case ActionTypes.PRODUTOS_ERROR:
      state = { ...state, loading: false, error: action.error };
      break;
    default:
      return;
  }
  emitChange();
});

export default produtosStore;