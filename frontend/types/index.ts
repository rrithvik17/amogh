export interface User {
    id: number;
    email: string;
    full_name: string;
    is_active: boolean;
    is_superuser: boolean;
}

export interface Tender {
    id: string;
    title: string;
    client_name: string;
    deadline: string;
    value: string;
    status: 'Uploaded' | 'Analyzing' | 'Analyzed' | 'Drafting' | 'Submitted';
    compliance_score: number;
    risks: number;
    file_url?: string;
    created_at: string;
}

export interface TenderRequirement {
    id: number;
    tender_id: string;
    text: string;
    category: 'Financial' | 'Technical' | 'Legal' | 'Experience' | 'General';
    confidence: number;
    match_score: number;
    status: 'Matched' | 'Gap' | 'Risk';
    evidence?: string;
    explanation?: string;
}

export interface CompanyProfile {
    id?: number;
    user_id?: number;

    // Basic
    company_name: string;
    registration_number: string;
    gstin: string;
    website: string;
    address: string;

    // Financial
    minimum_turnover: number;
    emd_amount: number;
    solvency_amount: number;
    net_worth: number;
    tender_fee: number;
    pbg_percentage: number;

    // Technical
    required_experience_years: number;
    past_projects_count: number;
    project_value_criterion: number;
    manpower_required: number;
    certifications: string; // Comma separated

    // Legal
    consortium_allowed: boolean;
    blacklisting_declaration: boolean;
    local_office_required: boolean;
}

export interface AnalyticsData {
    compliance_trend: { month: string; score: number }[];
    risk_distribution: { category: string; count: number }[];
    win_probability: { tender_id: string; probability: number }[];
}

export interface KpiData {
    total_tenders: number;
    active_evaluations: number;
    avg_compliance: number;
    risk_alerts: number;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'ai';
    content: string;
    timestamp: string;
    tender_id?: string;
}
