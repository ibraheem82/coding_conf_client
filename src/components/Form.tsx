import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AvatarUpload } from './AvatarUpload';
import { useTicket } from '../context/TicketContext';

export interface FormData {
    fullName: string;
    email: string;
    githubUsername: string;
    avatar: File | null;
}

export const Form = () => {
    const navigate = useNavigate();
    const { generateTicket, isLoading, error } = useTicket();

    const [formData, setFormData] = useState<FormData>({
        fullName: '',
        email: '',
        githubUsername: '',
        avatar: null
    });

    const [errors, setErrors] = useState<{ [key in keyof FormData]?: string }>({});

    const validate = () => {
        const newErrors: { [key in keyof FormData]?: string } = {};
        let isValid = true;

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Please enter your full name.';
            isValid = false;
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Please enter a valid email address.';
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address.';
            isValid = false;
        }

        if (!formData.githubUsername.trim()) {
            newErrors.githubUsername = 'Please enter a valid GitHub username.';
            isValid = false;
        }

        if (!formData.avatar) {
            newErrors.avatar = 'Please upload an avatar.';
            isValid = false;
        } else if (formData.avatar.size > 500 * 1024) {
            newErrors.avatar = 'File too large. Max 500KB.';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = () => {
        if (validate()) {
            generateTicket(formData);
        }
    };

    const handleInputChange = (field: keyof FormData, value: string | File | null) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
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
                Your Journey to Coding Conf 2025 Starts Here!
            </h1>
            <p className="text-xl text-neutral-300 mb-12 max-w-md mx-auto">
                Secure your spot at this year's biggest coding conference.
            </p>

            <div className="max-w-md mx-auto text-left w-full">
                <AvatarUpload
                    file={formData.avatar}
                    onChange={(file) => handleInputChange('avatar', file)}
                    error={errors.avatar}
                />

                <div className="mb-6">
                    <label htmlFor="fullName" className="block text-xl text-neutral-300 mb-3">Full Name</label>
                    <input
                        id="fullName"
                        type="text"
                        className={`w-full bg-neutral-700/20 border ${errors.fullName ? 'border-orange-500' : 'border-neutral-500'} rounded-xl p-4 text-neutral-0 focus:outline-none focus:border-neutral-300 transition-colors bg-opacity-50 backdrop-blur-sm`}
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        placeholder="e.g. Jonatan Kristof"
                    />
                    {errors.fullName && (
                        <div className="flex items-center gap-2 mt-2 text-orange-500 text-xs">
                            <img src="/assets/images/icon-info.svg" alt="" className="w-4 h-4" />
                            <span>{errors.fullName}</span>
                        </div>
                    )}
                </div>

                <div className="mb-6">
                    <label htmlFor="email" className="block text-xl text-neutral-300 mb-3">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        className={`w-full bg-neutral-700/20 border ${errors.email ? 'border-orange-500' : 'border-neutral-500'} rounded-xl p-4 text-neutral-0 focus:outline-none focus:border-neutral-300 transition-colors bg-opacity-50 backdrop-blur-sm`}
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="e.g. jonatan@email.com"
                    />
                    {errors.email && (
                        <div className="flex items-center gap-2 mt-2 text-orange-500 text-xs">
                            <img src="/assets/images/icon-info.svg" alt="" className="w-4 h-4" />
                            <span>{errors.email}</span>
                        </div>
                    )}
                </div>

                <div className="mb-8">
                    <label htmlFor="github" className="block text-xl text-neutral-300 mb-3">GitHub Username</label>
                    <input
                        id="github"
                        type="text"
                        className={`w-full bg-neutral-700/20 border ${errors.githubUsername ? 'border-orange-500' : 'border-neutral-500'} rounded-xl p-4 text-neutral-0 focus:outline-none focus:border-neutral-300 transition-colors bg-opacity-50 backdrop-blur-sm`}
                        value={formData.githubUsername}
                        onChange={(e) => handleInputChange('githubUsername', e.target.value)}
                        placeholder="e.g. @jonatankristof"
                    />
                    {errors.githubUsername && (
                        <div className="flex items-center gap-2 mt-2 text-orange-500 text-xs">
                            <img src="/assets/images/icon-info.svg" alt="" className="w-4 h-4" />
                            <span>{errors.githubUsername}</span>
                        </div>
                    )}
                </div>

                {/* API Error Display */}
                {error && (
                    <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded-xl text-red-400 text-sm">
                        {error}
                    </div>
                )}

                <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className={`w-full bg-orange-500 hover:bg-orange-600 hover:shadow-orange-500/25 hover:shadow-lg text-neutral-900 font-extrabold py-4 px-4 rounded-xl transition-all text-xl mb-6 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {isLoading ? 'Generating...' : 'Generate My Ticket'}
                </button>

                <div className="text-center">
                    <button
                        onClick={() => navigate('/retrieve')}
                        className="text-neutral-400 hover:text-orange-400 transition-colors text-sm"
                    >
                        Already have a ticket?
                    </button>
                </div>
            </div>
        </div>
    );
};
