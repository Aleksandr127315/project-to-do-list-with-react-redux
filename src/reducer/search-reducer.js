const initialSearchState = {
	value: '',
};
export const searchReducer = (state = initialSearchState, action) => {
	switch (action.type) {
		case 'SEARCH_SET_VALUE':
			return {
				...state,
				value: action.payload,
			};
		default:
			return state;
	}
};
