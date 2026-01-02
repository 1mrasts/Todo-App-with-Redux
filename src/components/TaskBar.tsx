import { Link } from 'react-router'

// Вкладки с Task'ами
export function TaskBar() {
	return (
		<header>
			<Link to='today'>Сегодня</Link>
			<Link to='tomorrow'>Завтра</Link>
		</header>
	)
}
