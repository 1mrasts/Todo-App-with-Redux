import type { AppDispatch } from '../app/store'
import { tasksSlice, type TaskId } from '../modules/tasks.slice'

// Функция которая высчитывает время до уведомления
export function notifyAboutTask(
	dispatch: AppDispatch,
	date: string,
	time: string,
	id: TaskId,
	name: string,
	description: string,
) {
	const currentDate = `${date}T${time}:00`
	const target: Date = new Date(currentDate)
	console.log(target)

	const delay = Number(target.getTime()) - Number(Date.now())

	console.log(delay)
	if (delay <= 0) {
		notify(dispatch, id, name, description)
	} else {
		setTimeout(() => notify(dispatch, id, name, description), delay)
	}
}

// Системное уведомление
function systemNotify(name: string, description: string) {
	if (Notification.permission === 'granted') {
		new Notification(`Напоминание: ${name}`, {
			body: description,
		})
	} else if (Notification.permission !== 'denied') {
		Notification.requestPermission().then(permissions => {
			if (permissions) {
				systemNotify(name, description)
			}
		})
	}
}

// Функция которая воспроизводит звук уведомления
function notify(
	dispatch: AppDispatch,
	id: TaskId,
	name: string,
	description: string,
) {
	const audio = new Audio('/src/assets/sounds/sound.mp3')
	audio.play()
	systemNotify(name, description)
	dispatch(tasksSlice.actions.notifyTask({ id }))
}
