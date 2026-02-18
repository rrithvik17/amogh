import { Tender, CompanyProfile, TenderRequirement, AnalyticsData, KpiData, ChatMessage } from "@/types";

// --- Mock Data Store (In-Memory for Demo) ---
let tendersStore: Tender[] = [
    {
        id: "TND-2024-001",
        title: "NHAI Highway Construction - Phase 2",
        client_name: "National Highways Authority of India",
        deadline: "2024-03-15",
        value: "₹450 Cr",
        status: "Analyzed",
        compliance_score: 87,
        created_at: "2024-02-10",
        risks: 2
    },
    {
        id: "TND-2024-002",
        title: "Smart City Surveillance System",
        client_name: "Bangalore Smart City Ltd",
        deadline: "2024-03-22",
        value: "₹120 Cr",
        status: "Analyzing",
        compliance_score: 45,
        created_at: "2024-02-14",
        risks: 0
    }
];

let profileStore: CompanyProfile = {
    company_name: "Acme Infra Solutions Ltd.",
    registration_number: "U72900DL2024PLC123456",
    gstin: "07AAACA1234A1Z5",
    website: "https://acmeinfra.com",
    address: "123, Tech Park, Cyber City, Gurugram, Haryana - 122002",
    minimum_turnover: 500000000,
    net_worth: 120000000,
    solvency_amount: 200000000,
    tender_fee: 45000000,
    required_experience_years: 15,
    past_projects_count: 42,
    manpower_required: 150,
    project_value_criterion: 250000000,
    blacklisting_declaration: false,
    consortium_allowed: true,
    local_office_required: false,
    emd_amount: 0,
    pbg_percentage: 0,
    certifications: []
};


// --- Helper for Latency ---
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- API Methods ---

export const mockApi = {
    auth: {
        login: async (email: string, password: string): Promise<{ access_token: string }> => {
            await delay(1000);
            // Basic mock validation
            if (password === "error") throw new Error("Invalid credentials");
            return { access_token: "mock-jwt-token-12345" };
        },
        register: async (data: any): Promise<any> => {
            await delay(1000);
            return { id: 1, email: data.email, full_name: data.full_name };
        }
    },
    dashboard: {
        getKpi: async (): Promise<KpiData> => {
            await delay(800);
            return {
                total_tenders: tendersStore.length,
                active_evaluations: tendersStore.filter(t => t.status === 'Analyzing').length,
                avg_compliance: Math.round(tendersStore.reduce((acc, t) => acc + t.compliance_score, 0) / (tendersStore.length || 1)),
                risk_alerts: tendersStore.reduce((acc, t) => acc + t.risks, 0)
            };
        },
        getRecentActivity: async () => {
            await delay(600);
            return tendersStore.slice(0, 5).map(t => ({
                id: t.id,
                action: t.status === 'Analyzed' ? 'completed analysis' : 'started analysis',
                target: t.title,
                time: "Recently",
                status: t.status
            }));
        },
        getCharts: async (): Promise<AnalyticsData> => {
            await delay(1200);
            return {
                compliance_trend: [
                    { month: "Jan", score: 75 },
                    { month: "Feb", score: 82 },
                    { month: "Mar", score: 88 },
                    { month: "Apr", score: 85 },
                    { month: "May", score: 92 },
                    { month: "Jun", score: 96 }
                ],
                risk_distribution: [
                    { category: "Financial", count: 12 },
                    { category: "Technical", count: 8 },
                    { category: "Legal", count: 15 },
                    { category: "Compliance", count: 6 }
                ],
                win_probability: []
            };
        }
    },
    tenders: {
        getAll: async (): Promise<Tender[]> => {
            await delay(1000);
            return [...tendersStore];
        },
        getById: async (id: string): Promise<Tender | undefined> => {
            await delay(500);
            return tendersStore.find(t => t.id === id);
        },
        upload: async (file: File): Promise<Tender> => {
            // Simulate 5-step process in UI, here just return the new object
            await delay(2000);
            const newTender: Tender = {
                id: `TND-2024-${Math.floor(Math.random() * 1000)}`,
                title: file.name.replace(".pdf", ""),
                client_name: "Unknown Client (Extracting...)",
                deadline: "Pending",
                value: "Pending",
                status: "Uploaded",
                compliance_score: 0,
                created_at: new Date().toISOString().split('T')[0],
                risks: 0
            };
            tendersStore = [newTender, ...tendersStore];
            return newTender;
        },
        delete: async (id: string): Promise<void> => {
            await delay(800);
            tendersStore = tendersStore.filter(t => t.id !== id);
        },
        getRequirements: async (id: string): Promise<TenderRequirement[]> => {
            await delay(1000);
            // Return mock requirements based on ID
            return [
                { id: "R1", text: "Annual turnover > 50Cr", category: "Financial", confidence: 98, match_score: 100, status: "Matched", explanation: "Company turnover is 500Cr." },
                { id: "R2", text: "ISO 27001 Certified", category: "Technical", confidence: 95, match_score: 100, status: "Matched" },
                { id: "R3", text: "Local Office in Delhi", category: "Legal", confidence: 90, match_score: 0, status: "Gap", explanation: "No local office address found." },
            ];
        }
    },
    profile: {
        get: async (): Promise<CompanyProfile> => {
            await delay(600);
            return { ...profileStore };
        },
        update: async (data: Partial<CompanyProfile>): Promise<CompanyProfile> => {
            await delay(1200);
            profileStore = { ...profileStore, ...data };
            return { ...profileStore };
        }
    },
    chat: {
        sendMessage: async (message: string, tenderId?: string): Promise<ChatMessage> => {
            await delay(1500); // Thinking...
            return {
                id: Date.now().toString(),
                role: 'ai',
                content: `I analyzed your request about ${tenderId ? 'this tender' : 'your portfolio'}. Based on the compliance matrix, we are well positioned for financial criteria but lack the specific local office requirement.`,
                timestamp: new Date().toLocaleTimeString()
            };
        }
    }
};
