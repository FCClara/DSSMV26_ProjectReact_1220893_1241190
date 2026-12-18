import dispatcher from '../flux/dispatcher';
import ActionTypes from '../flux/actionTypes';

let state = { tipos: [], loadingTipos: false, errorTipos: null };
const listeners = new Set();

const emitChange = () => listeners.forEach((fn) => fn());

const tipoStore = {
  getState: () => state,

  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener); // unsubscribe
  },
};

dispatcher.register((action) => {
  switch (action.type) {
   
    case ActionTypes.TIPOS_LOADING:
      state = { ...state, loadingTipos: true, errorTipos: null };
      break;
    case ActionTypes.TIPOS_LOADED:
      state = { tipos: action.tipos, loadingTipos: false, errorTipos: null };
      break;
    case ActionTypes.TIPOS_ERROR:
      state = { ...state, loadingTipos: false, errorTipos: action.error };
      break;
    default:
      return;
  }
  emitChange();
});

export default tipoStore;