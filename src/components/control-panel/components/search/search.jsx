import { useRef } from 'react';
import { debounce } from './utils';
import styles from './search.module.css';
import { setSearchValue } from '../../../../actions/search-actions';
import { useDispatch, useSelector } from 'react-redux';

export const Search = () => {
	const value = useSelector((state) => state.searchState.value);
	const dispatch = useDispatch();

	const debouncedDispatch = useRef(
		debounce((val) => dispatch(setSearchValue(val)), 1500),
	).current;

	const onChange = ({ target }) => {
		debouncedDispatch(target.value);
	};

	const onSubmit = (event) => {
		event.preventDefault();
		dispatch(setSearchValue(value));
	};

	return (
		<form className={styles.search} onSubmit={onSubmit}>
			<input
				className={styles.input}
				type="text"
				value={value}
				placeholder="Поиск..."
				onChange={onChange}
			/>
		</form>
	);
};
