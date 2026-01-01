/**
 * API Service for communicating with the backend.
 */

const API_BASE_URL = 'http://localhost:9392/api';

export interface TicketResponse {
    id: string;
    ticketNumber: string;
    fullName: string;
    email: string;
    githubUsername: string;
    avatarUrl: string;
}

export interface ApiError {
    message: string;
    status: number;
}

/**
 * Create a new ticket by submitting form data with avatar.
 */
export async function createTicket(data: {
    fullName: string;
    email: string;
    githubUsername: string;
    avatar: File;
}): Promise<TicketResponse> {
    const formData = new FormData();
    formData.append('fullName', data.fullName);
    formData.append('email', data.email);
    formData.append('githubUsername', data.githubUsername);
    formData.append('avatar', data.avatar);

    const response = await fetch(`${API_BASE_URL}/tickets`, {
        method: 'POST',
        body: formData,
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Request failed' }));
        throw { message: errorData.message || 'Failed to create ticket', status: response.status } as ApiError;
    }

    return response.json();
}

/**
 * Search for a ticket by email or ticket number.
 */
export async function searchTicket(query: string): Promise<TicketResponse> {
    const response = await fetch(`${API_BASE_URL}/tickets/search?query=${encodeURIComponent(query)}`);

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Request failed' }));
        throw { message: errorData.message || 'Ticket not found', status: response.status } as ApiError;
    }

    return response.json();
}
