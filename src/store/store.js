import { applyMiddleware, combineReducers, createStore, compose } from 'redux';
import { searchReducer, sortingReducer, todoReducer } from '../reducer';
import { thunk } from 'redux-thunk';

const reducer = combineReducers({
	todoState: todoReducer,
	searchState: searchReducer,
	sortingState: sortingReducer,
});

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(reducer, composeEnhancers(applyMiddleware(thunk)));
