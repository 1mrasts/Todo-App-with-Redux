import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// Экспортируем TaskId потому что будем в дальнейшем использовать его не только в этом файле
export type TaskId = number

export type Task = {
	id: TaskId
	name: string
	desc: string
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
	name: 'allTask',
	initialState: initialTasksState,
	selectors: {
		selectTaskById: (state, id) => state.tasks[id],
		selectTasks: state => state.tasks,
	},
	reducers: {
		completeTask: (state, action: PayloadAction<{ id: TaskId }>) => {
			const id = action.payload.id
			const currentTask = state.tasks[id]
			currentTask.isDone = !currentTask.isDone
		},
		createTask: (
			state,
			action: PayloadAction<{ name: string; desc: string }>
		) => {
			const id = state.tasks.length

			return {
				...state,
				tasks: [
					...state.tasks,
					{
						id: id,
						name: action.payload.name,
						desc: action.payload.desc,
						isDone: false,
						isEdit: false,
					},
				],
			}
		},
		// TODO: Реализовать выставление даты каждому таску, и после правильное отображение в TAB'ах
	},
})
