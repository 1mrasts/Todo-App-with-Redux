export function fullDayToday(date: Date) {
	let month: string | number = date.getMonth() + 1
	let day: string | number = date.getDate()

	if (Number(month) <= 9) {
		month = `0${date.getMonth() + 1}`
	}
	if (Number(day) <= 9) {
		day = `0${date.getDate()}`
	}
	return `${date.getFullYear()}-${month}-${day}`
}
