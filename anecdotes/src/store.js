import { create } from "zustand";
import anecdoteService from "./services/anecdote";

const useNotificationStore = create((set) => ({
	notification: null,
	actions: {
		showNotification: (message) => {
			set({ notification: message });
			setTimeout(() => {
				set({ notification: null });
			}, 5000);
		},
	},
}));

const notify = (message) => {
	useNotificationStore.getState().actions.showNotification(message);
};

const useAnecdoteStore = create((set, get) => ({
	anecdotes: [],
	filter: "",
	actions: {
		initialize: async () => set({ anecdotes: await anecdoteService.getAll() }),

		addAnecdote: async (anecdote) => {
			const newAnecdote = await anecdoteService.createNew(anecdote);
			set((state) => ({
				anecdotes: [...state.anecdotes, newAnecdote],
			}));
			notify(`'${anecdote}' has been added`);
		},

		updateVote: async (id) => {
			const anecdote = get().anecdotes.find((a) => a.id === id);
			const updatedAnecdote = await anecdoteService.update(id, {
				...anecdote,
				votes: anecdote.votes + 1,
			});
			set((state) => ({
				anecdotes: state.anecdotes.map((anecdote) =>
					anecdote.id === id ? updatedAnecdote : anecdote,
				),
			}));
			notify(`you voted '${anecdote.content}'`);
		},

		setFilter: (value) => set({ filter: value }),

		deleteAnecdote: async (id) => {
			const anecdote = get().anecdotes.find((a) => a.id === id);
			await anecdoteService.remove(id);
			set((state) => ({
				anecdotes: state.anecdotes.filter((a) => a.id !== id),
			}));
			notify(`'${anecdote.content}' has been deleted`);
		},
	},
}));

export const useAnecdotes = () => {
	const anecdotes = useAnecdoteStore((state) => state.anecdotes);
	const filter = useFilter();
	const queryText = filter.toLowerCase();

	return anecdotes.filter((a) => a.content.toLowerCase().includes(queryText));
};
export const useFilter = () => useAnecdoteStore((state) => state.filter);
export const useAnecdotesActions = () =>
	useAnecdoteStore((state) => state.actions);

export const useNotification = () =>
	useNotificationStore((state) => state.notification);

export const useNotificationActions = () =>
	useNotificationStore((state) => state.actions);
