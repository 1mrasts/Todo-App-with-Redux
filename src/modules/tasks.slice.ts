import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// Экспортируем TaskId потому что будем в дальнейшем использовать его не только в этом файле
export type TaskId = number

export type Task = {
	id: TaskId
	name: string
	desc: string
	date: string
	time: string
	isDone: boolean
	isEdit: boolean
}

export type TasksState = {
	tasks: Task[]
}

const initialTasksState: TasksState = {
	tasks: [],
}

export const tasksSlice = createSlice({
	name: 'tasks',
	initialState: initialTasksState,
	selectors: {
		selectTaskById: (state, id) => state.tasks[id],
		selectTasksByStore: state => state.tasks,
	},
	reducers: {
		completeTask: (state, action: PayloadAction<{ id: TaskId }>) => {
			const id = action.payload.id
			const currentTask = state.tasks.filter(item => item.id == id)
			currentTask[0].isDone = !currentTask[0].isDone
		},
		createTask: (
			state,
			action: PayloadAction<{
				name: string
				desc: string
				date: string
				time: string
			}>
		) => {
			const id = state.tasks.length // При создании выставляется как id массива

			return {
				...state,
				tasks: [
					...state.tasks,
					{
						id: id,
						name: action.payload.name,
						desc: action.payload.desc,
						date: action.payload.date,
						time: action.payload.time,
						isDone: false,
						isEdit: false,
					},
				],
			}
		},
		deleteTask: (state, action: PayloadAction<{ index: number }>) => {
			state.tasks.splice(action.payload.index, 1)
		},
	},
})
