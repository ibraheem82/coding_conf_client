import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTicket } from '../context/TicketContext';

export const RetrieveForm = () => {
    const navigate = useNavigate();
    const { retrieveTicket, isLoading, error: apiError } = useTicket();

    const [input, setInput] = useState('');
    const [validationError, setValidationError] = useState<string>('');

    const validate = () => {
        if (!input.trim()) {
            setValidationError('Please enter a valid email or ticket number.');
            return false;
        }

        // Simple validation logic
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input);
        const isTicketNumber = /^#?\d+$/.test(input); // Allow any number of digits

        if (!isEmail && !isTicketNumber) {
            setValidationError('Please enter a valid email address or ticket number.');
            return false;
        }

        setValidationError('');
        return true;
    };

    const handleSubmit = () => {
        if (validate()) {
            retrieveTicket(input);
        }
    };

    return (
        <div className="text-center max-w-2xl mx-auto w-full px-4 relative animate-in fade-in slide-in-from-bottom-8 duration-500">
            <button
                onClick={() => navigate('/')}
                className="absolute -top-12 left-0 md:top-0 md:-left-12 lg:-left-24 text-neutral-400 hover:text-white flex items-center gap-2 transition-all group py-2 px-4 rounded-lg hover:bg-white/5"
            >
                <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Home
            </button>
            <h1 className="text-3xl md:text-5xl font-bold mb-4 text-neutral-0 leading-tight">
                Retrieve Your Ticket
            </h1>
            <p className="text-xl text-neutral-300 mb-12 max-w-md mx-auto">
                Enter your email or ticket number to find your pass.
            </p>

            <div className="max-w-md mx-auto text-left w-full">
                <div className="mb-8">
                    <label htmlFor="retrieve-input" className="block text-xl text-neutral-300 mb-3">Email Address or Ticket Number</label>
                    <input
                        id="retrieve-input"
                        type="text"
                        className={`w-full bg-neutral-700/20 border ${validationError || apiError ? 'border-orange-500' : 'border-neutral-500'} rounded-xl p-4 text-neutral-0 focus:outline-none focus:border-neutral-300 transition-colors bg-opacity-50 backdrop-blur-sm`}
                        value={input}
                        onChange={(e) => {
                            setInput(e.target.value);
                            if (validationError) setValidationError('');
                        }}
                        placeholder="e.g. jonatan@email.com or #01609"
                    />
                    {validationError && (
                        <div className="flex items-center gap-2 mt-2 text-orange-500 text-xs">
                            <img src="/assets/images/icon-info.svg" alt="" className="w-4 h-4" />
                            <span>{validationError}</span>
                        </div>
                    )}
                </div>

                {/* API Error Display */}
                {apiError && (
                    <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-xl text-red-400 text-sm">
                        {apiError}
                    </div>
                )}

                <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className={`w-full bg-orange-500 hover:bg-orange-600 hover:shadow-orange-500/25 hover:shadow-lg text-neutral-900 font-extrabold py-4 px-4 rounded-xl transition-all text-xl mb-6 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {isLoading ? 'Searching...' : 'Find My Ticket'}
                </button>

                <div className="text-center">
                    <button
                        onClick={() => navigate('/generate')}
                        className="text-neutral-400 hover:text-orange-400 transition-colors text-sm"
                    >
                        I don't have a ticket yet
                    </button>
                </div>
            </div>
        </div>
    );
};
