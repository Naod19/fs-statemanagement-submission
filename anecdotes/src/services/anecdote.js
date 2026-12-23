const baseURL = "http://localhost:3001/anecdotes";

const getAll = async () => {
	const response = await fetch(baseURL);

	if (!response.ok) throw new Error("Failed to fetch anecdotes");

	return await response.json();
};

const createNew = async (content) => {
	const response = await fetch(baseURL, {
		method: "POST",
		headers: { "Content-type": "application/json" },
		body: JSON.stringify({ content, votes: 0 }),
	});

	if (!response.ok) throw new Error("Failed to create anecdote");

	return await response.json();
};

const update = async (id, anecdote) => {
	const response = await fetch(`${baseURL}/${id}`, {
		method: "PUT",
		headers: { "Content-type": "application/json" },
		body: JSON.stringify(anecdote),
	});

	if (!response.ok) throw new Error("Failed to update anecdote");

	return await response.json();
};

const remove = async (id) => {
	const response = await fetch(`${baseURL}/${id}`, {
		method: "DELETE",
	});

	if (!response.ok) throw new Error("Failed to delete anecdote");
};

export default { getAll, createNew, update, remove };
