export const addTodoInTodos = (todos, todo) => {
	const newTodo = todo || {
		id: -Date.now(),
		title: '',
		completed: false,
		isEditing: true,
	};

	return [newTodo, ...todos];
};
