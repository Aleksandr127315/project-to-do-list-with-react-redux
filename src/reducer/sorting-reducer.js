const initialSortingState = {
	isEnabled: false,
};

export const sortingReducer = (state = initialSortingState, action) => {
	switch (action.type) {
		case 'SORTING_TOGGLE':
			return {
				...state,
				isEnabled: !state.isEnabled,
			};
		default:
			return state;
	}
};
