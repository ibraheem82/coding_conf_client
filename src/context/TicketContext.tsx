import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createTicket, searchTicket, type ApiError } from '../api';
import { TicketData } from '../App';
import { FormData } from '../components/Form';

interface TicketContextType {
    ticket: TicketData | null;
    isLoading: boolean;
    error: string | null;
    generateTicket: (data: FormData) => Promise<void>;
    retrieveTicket: (input: string) => Promise<void>;
    clearError: () => void;
}

const TicketContext = createContext<TicketContextType | undefined>(undefined);

export const TicketProvider = ({ children }: { children: ReactNode }) => {
    const [ticket, setTicket] = useState<TicketData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();
    const location = useLocation();

    // Auto-reset error and loading on route change
    useEffect(() => {
        setError(null);
        setIsLoading(false);
    }, [location.pathname]);

    // Clear error
    const clearError = () => setError(null);

    // Generate Ticket Action
    const generateTicket = async (data: FormData) => {
        if (!data.avatar) {
            setError('Avatar is required');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const response = await createTicket({
                fullName: data.fullName,
                email: data.email,
                githubUsername: data.githubUsername,
                avatar: data.avatar,
            });

            const ticketData: TicketData = {
                fullName: response.fullName,
                email: response.email,
                githubUsername: response.githubUsername,
                ticketNumber: response.ticketNumber,
                avatarUrl: response.avatarUrl,
            };

            setTicket(ticketData);
            // Persistence
            localStorage.setItem('latest_ticket', JSON.stringify(ticketData));

            // Navigate
            const ticketId = response.ticketNumber.replace('#', '');
            navigate(`/ticket/${ticketId}`, { state: { ticketData } });
        } catch (err) {
            const apiError = err as ApiError;
            console.error('Create ticket error:', apiError);
            setError(apiError.message || 'Failed to create ticket. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    // Retrieve Ticket Action
    const retrieveTicket = async (input: string) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await searchTicket(input);

            const ticketData: TicketData = {
                fullName: response.fullName,
                email: response.email,
                githubUsername: response.githubUsername,
                ticketNumber: response.ticketNumber,
                avatarUrl: response.avatarUrl,
            };

            setTicket(ticketData);
            localStorage.setItem('latest_ticket', JSON.stringify(ticketData));

            const ticketId = response.ticketNumber.replace('#', '');
            navigate(`/ticket/${ticketId}`, { state: { ticketData } });
        } catch (err) {
            const apiError = err as ApiError;
            setError(apiError.message || 'Ticket not found. Please check your email or ticket number.');
            setIsLoading(false);
        }
    };

    return (
        <TicketContext.Provider value={{
            ticket,
            isLoading,
            error,
            generateTicket,
            retrieveTicket,
            clearError
        }}>
            {children}
        </TicketContext.Provider>
    );
};

export const useTicket = () => {
    const context = useContext(TicketContext);
    if (context === undefined) {
        throw new Error('useTicket must be used within a TicketProvider');
    }
    return context;
};
