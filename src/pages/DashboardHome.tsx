

export default function DashboardHome() {
    return (
        <div className="flex flex-col h-full bg-gray-50">
            {/* Header & Search Section */}
            <div className="bg-primary pt-12 pb-6 px-5 rounded-b-[2rem] shadow-soft z-10 relative overflow-hidden shrink-0">
                {/* Decorative circle overlay */}
                <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white opacity-5 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-40 h-40 bg-secondary opacity-10 rounded-full blur-2xl pointer-events-none"></div>

                <div className="relative z-10">
                    {/* Top Row: Logo & Avatar */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-secondary">
                                <span className="material-symbols-outlined text-primary" style={{ fontSize: '24px' }}>sports_cricket</span>
                            </div>
                            <div>
                                <h1 className="text-white font-heading font-bold text-lg leading-tight tracking-wide">FDCC<span className="text-secondary">.Academy</span></h1>
                                <p className="text-white/70 text-xs font-medium">Coach Dashboard</p>
                            </div>
                        </div>
                        <button className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white/20">
                            <img
                                alt="Profile photo"
                                className="w-full h-full object-cover"
                                src="https://ui-avatars.com/api/?name=Coach+User&background=D4AF37&color=fff"
                            />
                            <div className="absolute top-0 right-0 w-3 h-3 bg-secondary rounded-full border-2 border-primary"></div>
                        </button>
                    </div>

                    {/* Search Bar */}
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="material-symbols-outlined text-primary/60" style={{ fontSize: '20px' }}>search</span>
                        </div>
                        <input
                            className="block w-full pl-10 pr-3 py-3 rounded-xl bg-surface-cream border-none text-primary placeholder-primary/50 focus:ring-2 focus:ring-secondary focus:bg-white transition-all duration-300 font-medium shadow-inner"
                            placeholder="Search players, trials..."
                            type="text"
                        />
                    </div>
                </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-5 pt-6 pb-24 space-y-8 no-scrollbar">

                {/* Stats Grid (Bento) */}
                <section>
                    <div className="grid grid-cols-2 gap-4">
                        {/* Stat Card 1 */}
                        <div className="bg-surface-cream p-4 rounded-2xl shadow-sm border border-orange-100/50 flex flex-col justify-between h-[140px] relative overflow-hidden group">
                            <div className="absolute right-[-10px] top-[-10px] w-16 h-16 bg-primary/5 rounded-full group-hover:bg-primary/10 transition-colors"></div>
                            <div className="flex justify-between items-start z-10">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>groups</span>
                                </div>
                                <span className="flex items-center text-[10px] font-bold text-green-600 bg-green-100 px-1.5 py-0.5 rounded-full">
                                    <span className="material-symbols-outlined mr-0.5" style={{ fontSize: '12px' }}>trending_up</span>
                                    12%
                                </span>
                            </div>
                            <div className="z-10">
                                <p className="text-text-main font-heading font-bold text-3xl">142</p>
                                <p className="text-text-muted text-xs font-medium mt-1">Total Players</p>
                            </div>
                        </div>

                        {/* Stat Card 2 */}
                        <div className="bg-surface-cream p-4 rounded-2xl shadow-sm border border-orange-100/50 flex flex-col justify-between h-[140px] relative overflow-hidden group">
                            <div className="absolute right-[-10px] top-[-10px] w-16 h-16 bg-secondary/10 rounded-full group-hover:bg-secondary/20 transition-colors"></div>
                            <div className="flex justify-between items-start z-10">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <span className="material-symbols-outlined text-secondary" style={{ fontSize: '20px' }}>timer</span>
                                </div>
                            </div>
                            <div className="z-10">
                                <p className="text-text-main font-heading font-bold text-3xl">18</p>
                                <p className="text-text-muted text-xs font-medium mt-1">Active Trials</p>
                            </div>
                        </div>

                        {/* Stat Card 3 */}
                        <div className="bg-primary text-white p-4 rounded-2xl shadow-lg shadow-primary/20 flex flex-col justify-between h-[140px] relative overflow-hidden">
                            <div className="absolute right-0 bottom-0 w-24 h-24 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3 blur-xl"></div>
                            <div className="flex justify-between items-start z-10">
                                <div className="p-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/10">
                                    <span className="material-symbols-outlined text-secondary" style={{ fontSize: '20px' }}>assignment_late</span>
                                </div>
                                <span className="text-[10px] font-bold text-primary bg-secondary px-2 py-0.5 rounded-full animate-pulse">
                                    URGENT
                                </span>
                            </div>
                            <div className="z-10">
                                <p className="font-heading font-bold text-3xl">5</p>
                                <p className="text-white/80 text-xs font-medium mt-1">Pending Evals</p>
                            </div>
                        </div>

                        {/* Stat Card 4 */}
                        <div className="bg-surface-cream p-4 rounded-2xl shadow-sm border border-orange-100/50 flex flex-col justify-between h-[140px] relative overflow-hidden group">
                            <div className="absolute right-[-10px] top-[-10px] w-16 h-16 bg-blue-500/5 rounded-full group-hover:bg-blue-500/10 transition-colors"></div>
                            <div className="flex justify-between items-start z-10">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <span className="material-symbols-outlined text-blue-600" style={{ fontSize: '20px' }}>send</span>
                                </div>
                            </div>
                            <div className="z-10">
                                <p className="text-text-main font-heading font-bold text-3xl">24</p>
                                <p className="text-text-muted text-xs font-medium mt-1">Emails Sent</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Charts Section */}
                <section>
                    <div className="flex items-center justify-between mb-4 px-1">
                        <h3 className="text-text-main font-heading font-bold text-lg">Squad Overview</h3>
                        <button className="text-primary text-xs font-bold bg-primary/5 px-3 py-1 rounded-full hover:bg-primary/10 transition">View Report</button>
                    </div>
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                        <div className="grid grid-cols-5 gap-3 items-end h-40">
                            {/* Bar 1 */}
                            <div className="flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                                <div className="relative w-full max-w-[24px] bg-gray-100 rounded-t-lg h-full overflow-hidden">
                                    <div className="absolute bottom-0 w-full bg-primary group-hover:bg-secondary transition-colors duration-300 rounded-t-lg" style={{ height: '65%' }}></div>
                                </div>
                                <span className="text-[11px] font-bold text-text-muted">U12</span>
                            </div>
                            {/* Bar 2 */}
                            <div className="flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                                <div className="relative w-full max-w-[24px] bg-gray-100 rounded-t-lg h-full overflow-hidden">
                                    <div className="absolute bottom-0 w-full bg-primary group-hover:bg-secondary transition-colors duration-300 rounded-t-lg" style={{ height: '85%' }}></div>
                                </div>
                                <span className="text-[11px] font-bold text-text-muted">U14</span>
                            </div>
                            {/* Bar 3 (Tallest) */}
                            <div className="flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                                <div className="relative w-full max-w-[24px] bg-gray-100 rounded-t-lg h-full overflow-hidden">
                                    <div className="absolute bottom-0 w-full bg-secondary shadow-[0_0_10px_rgba(212,175,55,0.4)] transition-all duration-300 rounded-t-lg" style={{ height: '92%' }}></div>
                                </div>
                                <span className="text-[11px] font-bold text-primary">U16</span>
                            </div>
                            {/* Bar 4 */}
                            <div className="flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                                <div className="relative w-full max-w-[24px] bg-gray-100 rounded-t-lg h-full overflow-hidden">
                                    <div className="absolute bottom-0 w-full bg-primary group-hover:bg-secondary transition-colors duration-300 rounded-t-lg" style={{ height: '45%' }}></div>
                                </div>
                                <span className="text-[11px] font-bold text-text-muted">U18</span>
                            </div>
                            {/* Bar 5 */}
                            <div className="flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                                <div className="relative w-full max-w-[24px] bg-gray-100 rounded-t-lg h-full overflow-hidden">
                                    <div className="absolute bottom-0 w-full bg-primary group-hover:bg-secondary transition-colors duration-300 rounded-t-lg" style={{ height: '30%' }}></div>
                                </div>
                                <span className="text-[11px] font-bold text-text-muted">Snrs</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Tasks List */}
                <section>
                    <div className="flex items-center justify-between mb-4 px-1">
                        <h3 className="text-text-main font-heading font-bold text-lg">Your Tasks</h3>
                        <span className="flex items-center justify-center w-6 h-6 bg-primary text-white text-xs font-bold rounded-full">3</span>
                    </div>
                    <div className="space-y-3">
                        {/* Task Item 1 */}
                        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-primary flex items-center justify-between group active:scale-[0.98] transition-transform">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-surface-cream flex items-center justify-center text-primary shrink-0">
                                    <span className="material-symbols-outlined text-[20px]">edit_document</span>
                                </div>
                                <div>
                                    <p className="text-text-main font-bold text-sm">Eval: J. Smith (U14)</p>
                                    <p className="text-text-muted text-xs">Due Today - 4:00 PM</p>
                                </div>
                            </div>
                            <span className="px-2 py-1 bg-red-50 text-red-600 text-[10px] font-bold rounded-md border border-red-100">URGENT</span>
                        </div>
                        {/* Task Item 2 */}
                        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-secondary flex items-center justify-between group active:scale-[0.98] transition-transform">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-surface-cream flex items-center justify-center text-secondary shrink-0">
                                    <span className="material-symbols-outlined text-[20px]">verified</span>
                                </div>
                                <div>
                                    <p className="text-text-main font-bold text-sm">Approve Trial: M. Starc</p>
                                    <p className="text-text-muted text-xs">Waiting for review</p>
                                </div>
                            </div>
                            <span className="px-2 py-1 bg-amber-50 text-amber-600 text-[10px] font-bold rounded-md border border-amber-100">PENDING</span>
                        </div>
                        {/* Task Item 3 */}
                        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-gray-200 flex items-center justify-between opacity-60 group active:scale-[0.98] transition-transform">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 shrink-0">
                                    <span className="material-symbols-outlined text-[20px]">mail</span>
                                </div>
                                <div>
                                    <p className="text-text-main font-bold text-sm line-through">Send Weekly Update</p>
                                    <p className="text-text-muted text-xs">Completed</p>
                                </div>
                            </div>
                            <span className="material-symbols-outlined text-green-500">check_circle</span>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
