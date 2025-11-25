import { createTodo, readTodos, updateTodo, deleteTodo } from '../api';
import { TODO_ADD, TODO_REMOVE, TODO_SET, TODO_UPDATE } from '../constants';

export const setTodos = (todos) => ({ type: TODO_SET, payload: todos });
export const addTodo = (todo) => ({ type: TODO_ADD, payload: todo });
export const updateTodoAction = (todo) => ({ type: TODO_UPDATE, payload: todo });
export const removeTodo = (id) => ({ type: TODO_REMOVE, payload: id });

export const fetchTodos = async (dispatch, getState) => {
	const { searchState, sortingState } = getState();
	const todos = await readTodos(searchState.value, sortingState.isEnabled);
	dispatch(setTodos(todos));
}; //делаем готовый action

export const createTodoAsync = (data) => async (dispatch) => {
	const savedTodo = await createTodo(data);
	dispatch(addTodo(savedTodo));
};

export const updateTodoAsync = (data) => async (dispatch) => {
	const updatedTodo = await updateTodo(data);
	dispatch(updateTodoAction(updatedTodo));
};

export const deleteTodoAsync = (id) => async (dispatch) => {
	await deleteTodo(id);
	dispatch(removeTodo(id));
};
