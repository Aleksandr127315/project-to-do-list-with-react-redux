import { useEffect } from 'react';
import { ControlPanel, Todo } from './components';
import styles from './app.module.css';
import { useDispatch, useSelector } from 'react-redux';
import {
	fetchTodos,
	createTodoAsync,
	updateTodoAsync,
	deleteTodoAsync,
} from './actions/todo-action-async';
import { setTodoEditing, updateTodoLocal } from './actions/todo-action';
import { selectIsEnabled, selectTodos, selectValue } from './selectors';

export const App = () => {
	const dispatch = useDispatch();
	const todos = useSelector(selectTodos);
	const searchPhrase = useSelector(selectValue);
	const isAlphabetSorting = useSelector(selectIsEnabled);

	useEffect(() => {
		dispatch(fetchTodos); //ссылка на фу-ю
	}, [searchPhrase, isAlphabetSorting]);

	const onTodoAdd = (title = 'новая задача') => {
		dispatch(createTodoAsync({ title, completed: false }));
	};

	const onTodoSave = (id) => {
		const todo = todos.find((t) => t.id === id);
		if (!todo) return;
		dispatch(updateTodoAsync({ id, title: todo.title, completed: todo.completed }));
		dispatch(setTodoEditing(id, false));
	};

	const onTodoTitleChange = (id, newTitle) => {
		dispatch(updateTodoLocal(id, { title: newTitle }));
	};

	const onTodoCompletedChange = (id, newCompleted) => {
		dispatch(updateTodoLocal(id, { completed: newCompleted }));
	};

	const onTodoRemove = (id) => {
		dispatch(deleteTodoAsync(id));
	};

	const onTodoEdit = (id) => {
		dispatch(setTodoEditing(id, true));
	};

	return (
		<div className={styles.app}>
			<ControlPanel onTodoAdd={onTodoAdd} />
			<div>
				{todos.map(({ id, title, completed, isEditing = false }) => (
					<Todo
						key={id}
						id={id}
						title={title}
						completed={completed}
						isEditing={isEditing}
						onEdit={() => onTodoEdit(id)}
						onTitleChange={(newTitle) => onTodoTitleChange(id, newTitle)}
						onCompletedChange={(newCompleted) =>
							onTodoCompletedChange(id, newCompleted)
						}
						onSave={() => onTodoSave(id)}
						onRemove={() => onTodoRemove(id)}
					/>
				))}
			</div>
		</div>
	);
};
