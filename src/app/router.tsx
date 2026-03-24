import { createBrowserRouter } from 'react-router'
import App from '../App'
import { Tasks } from '../components/Tasks/Tasks'

export const router = createBrowserRouter(
	[
		{
			path: '/',
			element: <App />,
			children: [
				{
					index: true,
					element: <Tasks sortType='' />,
				},
				{
					path: 'today',
					element: <Tasks sortType='today' />,
				},
				{
					path: 'archive',
					element: <Tasks sortType='archive' />,
				},
			],
		},
	],
	{
		basename: '/Todo-App-with-Redux',
	},
)
