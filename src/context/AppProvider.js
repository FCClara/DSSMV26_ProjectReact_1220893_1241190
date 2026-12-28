import React, { useReducer } from 'react';
import AppContext from './AppContext';
import produtosReducer, { initialState as produtosInitialState } from '../context/reducers/produtoReducer';
import tiposReducer, {initialState as tiposInitialState} from '../context/reducers/tiposReducer'

const initialState = {
  ...produtosInitialState,
  ...tiposInitialState,
};

const rootReducer = (state, action) =>
  tiposReducer(produtosReducer(state, action), action);


export default function AppProvider({ children }) {
  const [state, dispatch] = useReducer(rootReducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}
