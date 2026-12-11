import dispatcher from '../flux/dispatcher';
import ActionTypes from '../flux/actionTypes';

let state = { historico: [], loading: false, error: null };
const listeners = new Set();

const emitChange = () => listeners.forEach((fn) => fn());

const historicoStore = {
  getState: () => state,

  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener); // unsubscribe
  },
};

dispatcher.register((action) => {
  switch (action.type) {
    case ActionTypes.HISTORICO_LOADING:
      state = { ...state, loading: true, error: null };
      break;
    case ActionTypes.HISTORICO_LOADED:
      state = { historico: action.historico, loading: false, error: null };
      break;
    case ActionTypes.HISTORICO_ERROR:
      state = { ...state, loading: false, error: action.error };
      break;
    default:
      return;
  }
  emitChange();
});

export default historicoStore;