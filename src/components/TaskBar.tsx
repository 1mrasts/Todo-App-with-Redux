import { Link } from 'react-router'
import calendar from '../assets/Calendar.svg'
import calendarCheck from '../assets/Calendar_Check.svg'
import calendarDays from '../assets/Calendar_Days.svg'
import styles from './TaskBar.module.css'
// Вкладки с Task'ами
export function TaskBar() {
	return (
		<header className={styles['links__block']}>
			<Link to='/'>
				<img src={calendarDays} />
				Все
			</Link>
			<Link to='today'>
				<img src={calendar} />
				Сегодня
			</Link>
			<Link to='archive'>
				<img src={calendarCheck} />
				Выполненные
			</Link>
		</header>
	)
}
