import { Tender, CompanyProfile, TenderRequirement, AnalyticsData, KpiData, ChatMessage } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

const getHeaders = () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
};

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        if (response.status === 401) {
            if (typeof window !== 'undefined') localStorage.removeItem('token');
            // Optional: Redirect to login
        }
        const error = await response.json().catch(() => ({ detail: 'Something went wrong' }));
        throw new Error(error.detail || 'API Error');
    }
    return response.json();
};

export const realApi = {
    auth: {
        login: async (email: string, password: string): Promise<{ access_token: string }> => {
            const formData = new URLSearchParams();
            formData.append('username', email);
            formData.append('password', password);

            const response = await fetch(`${API_URL}/auth/login/access-token`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: formData
            });
            return handleResponse(response);
        },
        register: async (data: any): Promise<any> => {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            return handleResponse(response);
        },
        me: async (): Promise<any> => {
            const response = await fetch(`${API_URL}/users/me`, { headers: getHeaders() });
            return handleResponse(response);
        }
    },
    dashboard: {
        getKpi: async (): Promise<KpiData> => {
            // Fetch real data to calculate KPIs
            // ideally backend should have a /dashboard endpoint, but for now we aggreagte
            try {
                const tenders: Tender[] = await realApi.tenders.getAll();
                return {
                    total_tenders: tenders.length,
                    active_evaluations: tenders.filter(t => t.status === 'Analyzing').length,
                    avg_compliance: Math.round(tenders.reduce((acc, t) => acc + (t.compliance_score || 0), 0) / (tenders.length || 1)),
                    risk_alerts: tenders.reduce((acc, t) => acc + (t.risks || 0), 0)
                };
            } catch (e) {
                return { total_tenders: 0, active_evaluations: 0, avg_compliance: 0, risk_alerts: 0 };
            }
        },
        getRecentActivity: async () => {
            try {
                const response = await fetch(`${API_URL}/tenders/`, { headers: getHeaders() });
                const tenders: Tender[] = await handleResponse(response);
                return tenders.slice(0, 5).map(t => ({
                    id: t.id,
                    action: t.status === 'Analyzed' ? 'completed analysis on' : 'started analysis on',
                    target: t.title,
                    time: t.created_at ? new Date(t.created_at).toLocaleDateString() : "Recently",
                    status: t.status
                }));
            } catch (e) { return []; }
        },
        getCharts: async (): Promise<AnalyticsData> => {
            // Mocked return for now until backend analytics is ready
            return {
                compliance_trend: [],
                risk_distribution: [],
                win_probability: []
            };
        }
    },
    tenders: {
        getAll: async (): Promise<Tender[]> => {
            const response = await fetch(`${API_URL}/tenders/`, { headers: getHeaders() });
            return handleResponse(response);
        },
        getById: async (id: string): Promise<Tender | undefined> => {
            const response = await fetch(`${API_URL}/tenders/${id}`, { headers: getHeaders() });
            return handleResponse(response);
        },
        upload: async (file: File): Promise<Tender> => {
            const formData = new FormData();
            formData.append('file', file);

            const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
            const response = await fetch(`${API_URL}/tenders/`, {
                method: 'POST',
                headers: {
                    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
                },
                body: formData
            });
            return handleResponse(response);
        },
        delete: async (id: string): Promise<void> => {
            // Not implemented yet
        },
        getRequirements: async (id: string): Promise<TenderRequirement[]> => {
            const response = await fetch(`${API_URL}/tenders/${id}/requirements`, { headers: getHeaders() });
            return handleResponse(response);
        }
    },
    profile: {
        get: async (): Promise<CompanyProfile> => {
            const response = await fetch(`${API_URL}/profile/`, { headers: getHeaders() });
            return handleResponse(response);
        },
        update: async (data: Partial<CompanyProfile>): Promise<CompanyProfile> => {
            const response = await fetch(`${API_URL}/profile/`, {
                method: 'PUT',
                headers: getHeaders(),
                body: JSON.stringify(data)
            });
            return handleResponse(response);
        }
    },
    chat: {
        sendMessage: async (message: string, tenderId?: string): Promise<ChatMessage> => {
            return {
                id: Date.now().toString(),
                role: 'ai',
                content: "Chat backend service is waiting for Phase 5 integration.",
                timestamp: new Date().toLocaleTimeString()
            };
        }
    }
};
