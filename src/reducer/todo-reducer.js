const initialTodoState = {
	todos: [],
};

export const todoReducer = (state = initialTodoState, action) => {
	switch (action.type) {
		case 'TODO_SET':
			return {
				...state,
				todos: action.payload,
			};

		case 'TODO_ADD':
			return {
				...state,
				todos: [...state.todos, action.payload],
			};

		case 'TODO_UPDATE':
			return {
				...state,
				todos: state.todos.map((t) =>
					t.id === action.payload.id ? action.payload : t,
				),
			};

		case 'TODO_REMOVE':
			return {
				...state,
				todos: state.todos.filter((t) => t.id !== action.payload),
			};

		case 'TODO_UPDATE_LOCAL':
			return {
				...state,
				todos: state.todos.map((todo) =>
					todo.id === action.payload.id
						? { ...todo, ...action.payload.fields }
						: todo,
				),
			};

		case 'TODO_SET_EDITING':
			return {
				...state,
				todos: state.todos.map((todo) =>
					todo.id === action.payload.id
						? { ...todo, isEditing: action.payload.isEditing }
						: todo,
				),
			};

		default:
			return state;
	}
};
