import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { AuthGuard } from '@/components/layout/AuthGuard';
import LoginPage from '@/pages/LoginPage';
import DashboardHome from '@/pages/DashboardHome';

// Placeholder Pages
const Players = () => <h1 className="text-2xl font-bold p-6">Player Database</h1>;
const Trials = () => <h1 className="text-2xl font-bold p-6">Trials Management</h1>;

const router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/',
        element: (
            <AuthGuard>
                <AppShell />
            </AuthGuard>
        ),
        children: [
            {
                index: true,
                element: <DashboardHome />,
            },
            {
                path: 'players',
                element: <Players />,
            },
            {
                path: 'trials',
                element: <Trials />,
            },
            // Add other routes here
        ],
    },
]);

export function AppRouter() {
    return <RouterProvider router={router} />;
}
