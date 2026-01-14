import { useNavigate, useLocation } from 'react-router-dom';

export function BottomNav() {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="absolute bottom-6 left-5 right-5 z-50">
            <div className="bg-primary backdrop-blur-md rounded-2xl shadow-xl shadow-primary/30 h-[72px] flex items-center justify-around px-2 border border-white/10">
                {/* Nav Item: Dashboard (Home) */}
                <button
                    onClick={() => navigate('/')}
                    className={`flex flex-col items-center justify-center gap-1 w-14 h-14 rounded-xl transition-all transform ${isActive('/')
                            ? 'bg-white/10 text-secondary scale-105'
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                        }`}
                >
                    <span className="material-symbols-outlined" style={isActive('/') ? { fontVariationSettings: "'FILL' 1, 'wght' 600" } : {}}>dashboard</span>
                    <span className="text-[10px] font-bold">Home</span>
                </button>

                {/* Nav Item: Players */}
                <button
                    onClick={() => navigate('/players')}
                    className={`flex flex-col items-center justify-center gap-1 w-14 h-14 rounded-xl transition-all ${isActive('/players')
                            ? 'bg-white/10 text-secondary scale-105'
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                        }`}
                >
                    <span className="material-symbols-outlined" style={isActive('/players') ? { fontVariationSettings: "'FILL' 1, 'wght' 600" } : {}}>groups</span>
                    <span className="text-[10px] font-medium">Players</span>
                </button>

                {/* Nav Item: Trials */}
                <button
                    onClick={() => navigate('/trials')}
                    className={`flex flex-col items-center justify-center gap-1 w-14 h-14 rounded-xl transition-all relative ${isActive('/trials')
                            ? 'bg-white/10 text-secondary scale-105'
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                        }`}
                >
                    <div className="relative">
                        <span className="material-symbols-outlined" style={isActive('/trials') ? { fontVariationSettings: "'FILL' 1, 'wght' 600" } : {}}>sports_score</span>
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-secondary rounded-full border-2 border-primary"></span>
                    </div>
                    <span className="text-[10px] font-medium">Trials</span>
                </button>

                {/* Nav Item: Settings */}
                <button
                    onClick={() => navigate('/settings')}
                    className={`flex flex-col items-center justify-center gap-1 w-14 h-14 rounded-xl transition-all ${isActive('/settings')
                            ? 'bg-white/10 text-secondary scale-105'
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                        }`}
                >
                    <span className="material-symbols-outlined" style={isActive('/settings') ? { fontVariationSettings: "'FILL' 1, 'wght' 600" } : {}}>settings</span>
                    <span className="text-[10px] font-medium">Settings</span>
                </button>
            </div>
        </div>
    );
}
