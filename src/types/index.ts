export type ListResponse<T = unknown> = {
    data?: T[];
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
};

export type CreateResponse<T = unknown> = {
    data?: T;
};

export type GetOneResponse<T = unknown> = {
    data?: T;
};

declare global {
    interface CloudinaryUploadWidgetResults {
        event: string;
        info: {
            secure_url: string;
            public_id: string;
            delete_token?: string;
            resource_type: string;
            original_filename: string;
        };
    }

    interface CloudinaryWidget {
        open: () => void;
    }

    interface Window {
        cloudinary?: {
            createUploadWidget: (
                options: Record<string, unknown>,
                callback: (
                    error: unknown,
                    result: CloudinaryUploadWidgetResults
                ) => void
            ) => CloudinaryWidget;
        };
    }
}

export interface UploadWidgetValue {
    url: string;
    publicId: string;
}

export interface UploadWidgetProps {
    value?: UploadWidgetValue | null;
    onChange?: (value: UploadWidgetValue | null) => void;
    disabled?: boolean;
}
export enum UserRole {
    OWNER = "OWNER",
    MANAGER = "MANAGER",
    ACCOUNTANT = "ACCOUNTANT",
    CARETAKER = "CARETAKER",
    ADMIN = "ADMIN",
}

export type Organization = {
    id: string;
    name: string;
    email: string;
    phone: string;
    createdAt: string;
    updatedAt: string;
};

export type User = {
    id: string;
    createdAt: string;
    updatedAt: string;
    email: string;
    name: string;
    role: UserRole;
    image?: string;
    imageCldPubId?: string;
    organizationId?: string | null;
    organization?: Organization;
    isActive?: boolean;

};

export type SignUpPayload = {
    email: string;
    name: string;
    password: string;
    image?: string;
    imageCldPubId?: string;
    role: UserRole;
};

//property
export type Property = {
    id: string;
    name: string;
    imageUrl?: string;
    imageCldPubId?: string;
    propertyType: string;
    address: string;
    county: string;
    status: string;
    blockCount?: number;
    floorCount?: number;
    totalUnits?: number;
    occupiedUnits?: number;
    vacantUnits?: number;
}

export type Block = {
    propertyId: string;
    id: string;
    name: string;
};

export type Floor = {
    id: string;
    propertyId: string;
    name: string;
    level: number;
    blockId?: string | null;
    blockName?: string | null;
};

export type UnitType = {
    id: string;
    organizationId: string;
    name: string;
}

export type PropertyDetails = {
    id: string;
    code: string;
    name: string;
    propertyType: string;
    address: string;
    status: string;
    blocks: Block[];
    floors: Floor[];
    units: Unit[];
};
//lease
export type LeaseStatus =
    | "ACTIVE"
    | "EXPIRED"
    | "CANCELLED";

//unit
export type Unit = {
    id: string;
    unitNumber: string;
    organizationId: string;
    propertyId: string;
    propertyName: string;
    unitTypeId: string;
    unitTypeName: string;
    blockId?: string | null;
    blockName?: string | null;
    floorId?: string | null;
    floorName?: string | null;
    defaultRent: number;
};

//tenant
export type Tenant = {
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    gender: string;
    email: string;
    status: string;
    occupation: string;
    dateOfBirth: string;
    emergencyContactName: string;
    emergencyContactPhone: string;
    nationalId: string;
    nationalIdImg: string;
    imageCldPubId: string;
    currentLease: {
        id: string;
        status: string;
        propertyName: string;
        unitNumber: string;
        startDate: string;
        endDate: string;
        rentAmount: number;
    } | null;
}

export type Lease = {
    id: string;
    leaseNumber: string;
    tenant: Tenant;
    unit: Unit;
    startDate: string;
    endDate: string;
    moveInDate: string;
    monthlyRent: number;
    status: LeaseStatus;
    createdAt: string;
    updatedAt: string;
};


export type InvoiceType = {
    id: string;
    name: string;
}

export type Invoice = {
    id: string;
    invoiceNumber: string;
    leaseId: string;
    lease: Lease;
    invoiceType: InvoiceType;
    tenant: Tenant;
    unit: Unit;
    invoiceDate: string;
    dueDate: string;
    amount: number;
    status: InvoiceStatus;
    createdAt: string;
    updatedAt: string;
}

export type InvoiceStatus = | "DRAFT" | "ISSUED" | "PARTIALLY_PAID" | "PAID" | "OVERDUE" | "VOID";

export type Payment = {
    id: string;
    invoiceId: string;
    tenantId: string;
    amount: number;
    paymentMethod: PaymentMethod;
    receiptNumber: string;
    paymentReference: string | null;
    paidAt: string;
    notes: string | null;
    recordedBy: string;
    invoice: Invoice
    tenant: Tenant;
    unit: Unit;
};

export type PaymentMethod =
    | "MPESA"
    | "BANK_TRANSFER"
    | "CASH"
    | "CHEQUE";

export type DashboardOverview = {
    properties: number;
    units: number;
    occupiedUnits: number;
    vacantUnits: number;
    tenants: number;
    activeLeases: number;
};

export type DashboardFinancial = {
    totalInvoiced: number;
    totalCollected: number;
    outstanding: number;
};

export type DashboardInvoiceStatuses = {
    DRAFT: number;
    ISSUED: number;
    PARTIALLY_PAID: number;
    PAID: number;
    OVERDUE: number;
    VOID: number;
};

export type DashboardRecentPayment = {
    id: string;
    receiptNumber: string;
    amount: number;
    paymentMethod: PaymentMethod;
    paidAt: string;
    invoice: {
        id: string;
        invoiceNumber: string;
    };
    tenant: {
        id: string;
        firstName: string;
        lastName: string;
    };
};

export type DashboardExpiringLease = {
    id: string;
    leaseNumber: string;
    endDate: string;
    monthlyRent: number;
    tenant: {
        id: string;
        firstName: string;
        lastName: string;
    };
    unit: {
        id: string;
        unitNumber: string;
    };
};

export type RevenueTrend = {
    month: string;
    invoiced: number;
    collected: number;
};
export type OverdueInvoice = {
    id: string;
    invoiceNumber: string;
    amount: number;
    dueDate: string;
    status: string;
    tenant: {
        id: string;
        firstName: string;
        lastName: string;
    };
};

export type DashboardData = {
    overview: DashboardOverview;
    financial: DashboardFinancial;
    invoiceStatuses: DashboardInvoiceStatuses;
    overdueInvoices: OverdueInvoice[];
    recentPayments: DashboardRecentPayment[];
    expiringLeases: DashboardExpiringLease[];
    revenueTrend: RevenueTrend[];
};

export type DashboardResponse = {
    data: DashboardData;
};


