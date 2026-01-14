import { Outlet } from 'react-router-dom';
import { BottomNav } from '@/components/layout/BottomNav';

export function AppShell() {
    return (
        <div className="flex justify-center min-h-screen bg-gray-50 font-display">
            {/* Mobile Container */}
            <div className="relative w-full max-w-[430px] bg-background-light min-h-screen shadow-2xl flex flex-col overflow-hidden">

                {/* Scrollable Content Area */}
                {/* We rely on the pages to handle their own scrolling or structure if needed, 
                    but typically the page is the scrollable container or contains it. 
                    However, matching the design, the outer shell usually holds the key structure.
                    Let's allow the Outlet to fill the space. */}
                <div className="flex-1 flex flex-col relative overflow-hidden">
                    <Outlet />
                </div>

                {/* Floating Bottom Navigation */}
                <BottomNav />
            </div>
        </div>
    );
}
