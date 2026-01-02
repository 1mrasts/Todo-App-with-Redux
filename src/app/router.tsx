import { createBrowserRouter } from 'react-router'
import App from '../App'
import { TodayTasks } from '../components/TodayTasks'

export const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
		children: [
			{
				path: 'today',
				element: <TodayTasks />,
			},
			{
				path: 'tomorrow',
				element: <p>tomorrow</p>,
			},
		],
	},
])
