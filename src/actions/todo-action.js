export const updateTodoLocal = (id, fields) => ({
	type: 'TODO_UPDATE_LOCAL',
	payload: { id, fields },
});

export const setTodoEditing = (id, isEditing) => ({
	type: 'TODO_SET_EDITING',
	payload: { id, isEditing },
});
