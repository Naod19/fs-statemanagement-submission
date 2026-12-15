import { useAnecdotesActions } from "../store";

const AnecdoteForm = () => {
	const { addAnecdote } = useAnecdotesActions();

	const handleAddAnecdote = (e) => {
		e.preventDefault();
		const anecdote = e.target.anecdote.value;
		if (!anecdote.trim()) return;
		addAnecdote(anecdote);
		e.target.reset();
	};

	return (
		<div>
			<h2>create new</h2>
			<form onSubmit={handleAddAnecdote}>
				<div>
					<input name="anecdote" />
				</div>
				<button type="submit">create</button>
			</form>
		</div>
	);
};

export default AnecdoteForm;
