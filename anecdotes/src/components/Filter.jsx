import { useAnecdotesActions, useFilter } from "../store";

const Filter = () => {
	const filter = useFilter();
	const { setFilter } = useAnecdotesActions();

	const handleChange = (e) => {
		const text = e.target.value;
		setFilter(text);
	};

	const style = {
		marginBottom: 10,
	};

	return (
		<div>
			<div style={style}>
				filter{" "}
				<input
					value={filter}
					onChange={handleChange}
					name="filter"
					data-testid="filter"
				/>
			</div>
		</div>
	);
};

export default Filter;
