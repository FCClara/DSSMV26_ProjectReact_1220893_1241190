import React, { useReducer } from 'react';
import AppContext from './AppContext';
import produtosReducer, { initialState as produtosInitialState } from '../context/reducers/produtoReducer';
import tiposReducer, {initialState as tiposInitialState} from '../context/reducers/tiposReducer'
import historicoReducer, {initialState as historicoInitialState} from '../context/reducers/historicoReducer'

//novo reducer -> mete no array e no const

const initialState = {
  ...produtosInitialState,
  ...tiposInitialState,
  ...historicoInitialState,
};

const reducers = [produtosReducer, tiposReducer, historicoReducer];

const rootReducer = (state, action) =>
  reducers.reduce((currentState, reducer) => reducer(currentState, action), state);

export default function AppProvider({ children }) {
  const [state, dispatch] = useReducer(rootReducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}
