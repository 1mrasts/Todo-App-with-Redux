// Функция которая высчитывает время до уведомления
export function notifyAboutTask(date: string, time: string) {
	const currentDate = `${date}T${time}:00`
	const target: Date = new Date(currentDate)
	console.log(target)

	const delay = Number(target.getTime()) - Number(Date.now())

	console.log(delay)
	if (delay <= 0) {
		notify()
	} else {
		setTimeout(notify, delay)
	}
}
// Функция которая воспроизводит звук уведомления
function notify() {
	const audio = new Audio('/src/assets/sounds/sound.mp3')
	audio.play()
}
