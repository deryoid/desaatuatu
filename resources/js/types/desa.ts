export interface MenuItem {
    id: number;
    parent_id: number | null;
    title: string;
    url: string;
    group_name: string;
    sort_order: number;
    is_active: boolean;
    is_external: boolean;
    children?: MenuItem[];
}

export interface AuthUser {
    id: number;
    name: string;
    email: string;
}

export interface SharedProps {
    name: string;
    status?: string;
    settings: Record<string, string>;
    menus: MenuItem[];
    auth: {
        user: AuthUser | null;
    };
    [key: string]: unknown;
}

export interface Article {
    id: number;
    title: string;
    slug: string;
    category: string;
    excerpt: string;
    content: string;
    image_url: string | null;
    author_name: string;
    views: number;
    is_featured: boolean;
    published_at: string | null;
}

export interface VillageOfficial {
    id: number;
    name: string;
    position: string;
    unit_type: string;
    education: string | null;
    photo_url: string | null;
    sort_order: number;
}

export interface InstitutionMember {
    id: number;
    name: string;
    role: string;
    education: string | null;
}

export interface Institution {
    id: number;
    name: string;
    slug: string;
    short_name: string;
    member_count: number;
    unit_count: number;
    address: string | null;
    legal_basis: string | null;
    description: string | null;
    members?: InstitutionMember[];
}

export interface VillageProfile {
    id: number;
    year: number;
    code_kemendagri: string;
    area_ha: number;
    boundaries_json: string;
    land_use_json: string;
    climate_json: string;
    orbitasi_json: string;
    idm_score: number;
    idm_status: string;
    sdgs_score: number;
}

export interface PopulationStatistic {
    id: number;
    category: string;
    label: string;
    male_count: number;
    female_count: number;
    total_count: number;
    year: number;
}

export interface HealthStatistic {
    id: number;
    category: string;
    label: string;
    value_number: number;
    unit: string;
    notes: string | null;
}

export interface FacilityPotential {
    id: number;
    category: string;
    name: string;
    quantity: number;
    unit: string;
    condition: string;
    owner_count: number;
    production_value: number;
    latitude: number | null;
    longitude: number | null;
    notes: string | null;
}

export interface ApbdesItem {
    id: number;
    type: 'pendapatan' | 'belanja';
    category: string;
    name: string;
    budget_amount: number;
    realized_amount: number;
}

export interface ApbdesYear {
    id: number;
    year: number;
    total_income: number;
    total_expense: number;
    pbb_target: number;
    pbb_realization_pct: number;
    notes: string | null;
    items?: ApbdesItem[];
}

export interface DevelopmentProject {
    id: number;
    title: string;
    location: string;
    year: number;
    budget_amount: number;
    funding_source: string;
    progress_pct: number;
    status: string;
    description: string | null;
    image_url: string | null;
}

export interface LegalProduct {
    id: number;
    title: string;
    number: string;
    year: number;
    type: string;
    summary: string | null;
}

export interface LapakProduct {
    id: number;
    name: string;
    slug: string;
    category: string;
    seller_name: string;
    seller_phone: string;
    price: number;
    unit: string;
    description: string | null;
    image_url: string | null;
    is_bumdes: boolean;
    is_active?: boolean;
}

export interface GalleryPhoto {
    id: number;
    gallery_id: number;
    image_url: string;
    caption: string | null;
    sort_order: number;
}

export interface Gallery {
    id: number;
    title: string;
    slug: string;
    category: string;
    description: string | null;
    cover_url: string | null;
    event_date: string | null;
    image_count: number;
    photos?: GalleryPhoto[];
}

export interface PageData {
    id: number;
    title: string;
    slug: string;
    category: string;
    summary: string | null;
    content: string;
}

export interface CitizenRequest {
    id: number;
    ticket_code: string;
    letter_type: string;
    applicant_name: string;
    nik_last4: string;
    phone: string;
    address: string;
    purpose: string;
    status: string;
    admin_notes: string | null;
    created_at: string;
}

export interface Complaint {
    id: number;
    ticket_code: string;
    reporter_name: string;
    phone: string;
    category: string;
    title: string;
    description: string;
    location: string | null;
    status: string;
    response_notes: string | null;
    created_at: string;
}

export interface SocialAssistanceRecipient {
    id: number;
    program_name: string;
    recipient_name: string;
    masked_nik: string;
    dusun_rt: string;
    year: number;
    status: string;
    amount: number;
}

export interface ChatbotFaq {
    id: number;
    keywords: string;
    question: string;
    answer: string;
    category: string;
    sort_order: number;
}
