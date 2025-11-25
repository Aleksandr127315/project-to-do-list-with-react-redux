import { Button } from '../../../button/button';
import styles from './sorting.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { toggleSorting } from '../../../../actions/sorting-action';

export const Sorting = () => {
	const dispatch = useDispatch();
	const isEnabled = useSelector((state) => state.sortingState.isEnabled);

	const onChange = () => {
		dispatch(toggleSorting());
	};

	return (
		<Button>
			<input
				className={styles.checkbox}
				id="sorting-button"
				type="checkbox"
				checked={isEnabled}
				onChange={onChange}
			/>
			<label className={styles.label} htmlFor="sorting-button">
				A&darr;
			</label>
		</Button>
	);
};
