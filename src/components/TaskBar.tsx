import { Link } from 'react-router'
import '../index.css'
// Вкладки с Task'ами
export function TaskBar() {
	return (
		<header>
			<Link to='/'>Все</Link>
			<Link to='today'>Сегодня</Link>
			<Link to='archive'>Выполненные</Link>
		</header>
	)
}
