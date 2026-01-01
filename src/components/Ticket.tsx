import { TicketData } from '../App';
import { useNavigate } from 'react-router-dom';

interface TicketProps {
    data: TicketData;
}

export const Ticket = ({ data }: TicketProps) => {
    const navigate = useNavigate();
    // Use server-provided avatarUrl, fallback to default (Cloudinary or local)
    const avatarUrl = data.avatarUrl || "/assets/images/image-avatar.jpg";

    return (
        <div className="text-center max-w-2xl mx-auto w-full px-4 animate-in fade-in zoom-in duration-500">
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-neutral-0 leading-tight">
                Congrats, <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-white">{data.fullName}!</span><br />
                Your ticket is ready.
            </h1>
            <p className="text-xl text-neutral-300 mb-20 max-w-md mx-auto">
                We've emailed your ticket to <span className="text-orange-500">{data.email}</span> and will send updates in the run up to the event.
            </p>

            {/* Ticket Container */}
            <div className="relative w-full max-w-[600px] mx-auto aspect-[600/280] group">

                {/* Gradient Border Background */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-700" />

                {/* Main Content Area */}
                <div className="absolute inset-[2px] bg-neutral-900 rounded-2xl overflow-hidden flex">

                    {/* Pattern Overlay */}
                    <div className="absolute inset-0 opacity-30 select-none">
                        <img src="/assets/images/pattern-ticket.svg" className="w-full h-full object-cover" alt="" />
                    </div>

                    {/* Left Section */}
                    <div className="flex-1 p-6 md:p-8 flex flex-col justify-between relative z-10">
                        <div className="flex items-start gap-5">
                            <img src="/assets/images/logo-mark.svg" alt="Coding Conf" className="w-10 h-10" />
                            <div className="text-left">
                                <h2 className="text-3xl font-bold leading-none tracking-tight">Coding Conf</h2>
                                <p className="text-neutral-300 mt-2">Jan 31, 2025 / Austin, TX</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-5">
                            <img src={avatarUrl} alt="Avatar" className="w-20 h-20 rounded-2xl object-cover border-2 border-neutral-500/50" />
                            <div className="text-left">
                                <div className="text-2xl font-bold mb-1">{data.fullName}</div>
                                <div className="flex items-center gap-2 text-neutral-300">
                                    <img src="/assets/images/icon-github.svg" alt="GitHub" className="w-6 h-6" />
                                    <span className="text-lg">{data.githubUsername}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Section (Ticket Number) */}
                    <div className="w-24 relative border-l-2 border-dashed border-neutral-700 flex items-center justify-center bg-neutral-900/50 backdrop-blur-sm">

                        {/* Cutout Circles (Visual Hack) */}
                        <div className="absolute -top-4 -left-[1px] -translate-x-1/2 w-8 h-8 rounded-full bg-[#0d0d12]"></div>
                        <div className="absolute -bottom-4 -left-[1px] -translate-x-1/2 w-8 h-8 rounded-full bg-[#0d0d12]"></div>

                        {/* Ticket Number - Now uses server-provided value */}
                        <div className="text-3xl font-mono text-neutral-500 -rotate-90 whitespace-nowrap tracking-widest pl-2">
                            {data.ticketNumber}
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="mt-12 mb-20 text-center">
                <button
                    onClick={() => navigate('/')}
                    className="bg-neutral-900 border border-neutral-700 hover:border-orange-500 hover:text-orange-500 text-neutral-300 px-6 py-3 rounded-xl transition-all font-bold"
                >
                    Generate New Ticket
                </button>
            </div>
        </div>
    );
};
