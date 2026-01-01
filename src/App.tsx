import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useParams, useLocation } from 'react-router-dom'
import { Header } from './components/Header'
import { Form } from './components/Form'
import { RetrieveForm } from './components/RetrieveForm'
import { Ticket } from './components/Ticket'
import { Landing } from './components/Landing'
import { searchTicket, type ApiError } from './api'
import { TicketProvider } from './context/TicketContext'

// Extended ticket data that includes server response
export interface TicketData {
    fullName: string;
    email: string;
    githubUsername: string;
    ticketNumber: string;
    avatarUrl: string;
}

// Wrapper component to handle fetching ticket from URL
const TicketRoute = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    // Strategy 1: Check navigation state
    const navigateStateData = location.state?.ticketData as TicketData | undefined;

    // Strategy 2: Check local storage (in case state is lost)
    const getStoredTicket = (): TicketData | null => {
        try {
            const stored = localStorage.getItem('latest_ticket');
            if (stored) {
                const data = JSON.parse(stored) as TicketData;
                // Verify this stored ticket matches the requested ID
                const storedId = data.ticketNumber.replace('#', '');
                if (storedId === id) {
                    return data;
                }
            }
        } catch (e) {
            console.error('Failed to parse stored ticket', e);
        }
        return null;
    };

    const initialData = navigateStateData || getStoredTicket();

    console.log('TicketRoute Init:', { id, hasData: !!initialData, source: navigateStateData ? 'state' : initialData ? 'storage' : 'none' });

    const [ticketData, setTicketData] = useState<TicketData | null>(initialData);
    const [isLoading, setIsLoading] = useState(!initialData);

    useEffect(() => {
        // If we have data, we are done
        if (initialData) {
            return;
        }

        if (!id) {
            navigate('/retrieve');
            return;
        }

        const fetchTicket = async () => {
            try {
                // Fetch ticket from API (only when accessing URL directly)
                const response = await searchTicket(id);
                setTicketData({
                    fullName: response.fullName,
                    email: response.email,
                    githubUsername: response.githubUsername,
                    ticketNumber: response.ticketNumber,
                    avatarUrl: response.avatarUrl,
                });
            } catch (err) {
                const apiError = err as ApiError;
                console.error("Failed to fetch ticket:", apiError);
                navigate('/retrieve');
            } finally {
                setIsLoading(false);
            }
        };

        fetchTicket();
    }, [id, navigate, initialData]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    if (!ticketData) return null;

    return <Ticket data={ticketData} />;
};

function App() {
    return (
        <TicketProvider>
            <div className="min-h-screen p-4 md:p-8 relative selection:bg-orange-500/30 overflow-x-hidden">
                {/* Background Elements - Fixed across routes */}
                <div className="absolute top-0 right-0 pointer-events-none z-0">
                    <img src="/assets/images/pattern-squiggly-line-top.svg" className="w-[20vw] min-w-[200px] max-w-[400px]" alt="" />
                </div>
                <div className="absolute bottom-0 left-0 pointer-events-none z-0">
                    <img src="/assets/images/pattern-squiggly-line-bottom-desktop.svg" className="w-[40vw] min-w-[400px] max-w-[800px]" alt="" />
                </div>
                <div className="absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none z-0 w-full h-full flex justify-center items-center">
                    <img src="/assets/images/pattern-lines.svg" className="w-full max-w-7xl opacity-50 object-cover" alt="" />
                </div>
                <div className="fixed top-32 right-[10%] w-64 h-64 border border-neutral-500/20 rounded-full pointer-events-none blur-[1px]" />
                <div className="fixed bottom-32 left-[5%] w-32 h-32 border border-neutral-500/30 rounded-full pointer-events-none blur-[1px]" />

                <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center w-full min-h-[calc(100vh-4rem)]">
                    <Header />
                    <main className="w-full flex justify-center flex-1">
                        <Routes>
                            <Route path="/" element={<Landing />} />
                            <Route path="/generate" element={<Form />} />
                            <Route path="/retrieve" element={<RetrieveForm />} />
                            <Route path="/ticket/:id" element={<TicketRoute />} />
                            <Route path="/ticket" element={<RetrieveForm />} />
                        </Routes>
                    </main>
                </div>
            </div>
        </TicketProvider>
    )
}

export default App
