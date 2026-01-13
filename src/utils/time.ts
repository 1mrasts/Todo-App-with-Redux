import type { AppDispatch } from '../app/store'
import { tasksSlice, type TaskId } from '../modules/tasks.slice'

// Функция которая высчитывает время до уведомления
export function notifyAboutTask(
	dispatch: AppDispatch,
	date: string,
	time: string,
	id: TaskId
) {
	const currentDate = `${date}T${time}:00`
	const target: Date = new Date(currentDate)
	console.log(target)

	const delay = Number(target.getTime()) - Number(Date.now())

	console.log(delay)
	if (delay <= 0) {
		notify(dispatch, id)
	} else {
		setTimeout(() => notify(dispatch, id), delay)
	}
}
// Функция которая воспроизводит звук уведомления
function notify(dispatch: AppDispatch, id: TaskId) {
	const audio = new Audio('/src/assets/sounds/sound.mp3')
	audio.play()
	dispatch(tasksSlice.actions.notifyTask({ id }))
}
