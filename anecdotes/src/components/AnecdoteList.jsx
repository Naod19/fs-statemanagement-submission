import { useAnecdotes, useAnecdotesActions } from "../store";

//styling
const anecdoteStyle = {
	display: "flex",
	justifyItems: "center",
	alignItems: "center",
	gap: 4,
};

const deleteBtnStyle = {
	backgroundColor: "red",
	color: "white",
	border: "none",
	padding: 3,
};

const AnecdoteList = () => {
	const anecdotes = useAnecdotes();
	const { updateVote, deleteAnecdote } = useAnecdotesActions();

	const vote = (id) => {
		updateVote(id);
	};

	const sortedAnecdotes = anecdotes.toSorted((a, b) => b.votes - a.votes);

	return (
		<div>
			{sortedAnecdotes.map((anecdote) => (
				<div key={anecdote.id}>
					<div>{anecdote.content}</div>
					<div style={anecdoteStyle}>
						has {anecdote.votes}
						<button type="button" onClick={() => vote(anecdote.id)}>
							vote
						</button>
						{anecdote.votes === 0 && (
							<button
								style={deleteBtnStyle}
								type="button"
								onClick={() => deleteAnecdote(anecdote.id)}
							>
								delete
							</button>
						)}
					</div>
				</div>
			))}
		</div>
	);
};

export default AnecdoteList;
