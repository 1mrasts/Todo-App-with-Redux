import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { tasksSlice, type Task } from '../modules/tasks.slice'
import { taskPersistMiddleware } from './middleware/taskPersistMiddleware'

// Создаём функцию получения тасков
const loadTaskFromStorage = (): Task[] => {
	const raw = localStorage.getItem('tasks')

	if (!raw) {
		return []
	}

	return JSON.parse(raw)
}

const preloadedState = {
	tasks: {
		tasks: loadTaskFromStorage(),
	},
}

export const store = configureStore({
	reducer: {
		[tasksSlice.name]: tasksSlice.reducer,
	},
	preloadedState,
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware().concat(taskPersistMiddleware),
})

export type AppState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppSelector = useSelector.withTypes<AppState>()
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
