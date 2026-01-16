import { isAnyOf, type Middleware } from '@reduxjs/toolkit'
import { tasksSlice } from '../../modules/tasks.slice'

export const taskPersistMiddleware: Middleware = store => next => action => {
	const result = next(action)

	// Используем isAnyOf для типизации Action
	if (
		isAnyOf(
			tasksSlice.actions.completeTask,
			tasksSlice.actions.createTask,
			tasksSlice.actions.deleteTask,
			tasksSlice.actions.notifyTask
		)(action)
	) {
		const tasks = store.getState().tasks.tasks
		localStorage.setItem('tasks', JSON.stringify(tasks))
	}

	return result
}
