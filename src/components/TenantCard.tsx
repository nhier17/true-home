import {
    Phone,
    IdCard,
    UserRound,
    Building2,
    Home,
    CalendarDays,
    Banknote,
    ArrowUpRight,
} from "lucide-react";

import type { Tenant } from "@/types";
import { ShowButton } from "./refine-ui/buttons/show";

interface TenantCardProps {
    tenant: Tenant;
}

const formatDate = (date: string) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-KE", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 0,
    }).format(amount);

const TenantCard = ({ tenant }: TenantCardProps) => {
    const fullName = `${tenant.firstName} ${tenant.lastName}`;

    const initials = `${tenant.firstName?.charAt(0) ?? ""}${
        tenant.lastName?.charAt(0) ?? ""
    }`.toUpperCase();

    const lease = tenant.currentLease;

    return (
        <div className="group flex flex-col rounded-xl border bg-card overflow-hidden transition-all hover:shadow-md hover:border-primary/30">

            {/* Tenant Header */}
            <div className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="size-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-base">
                            {initials || (
                                <UserRound className="size-5" />
                            )}
                        </div>

                        <div className="min-w-0">
                            <h3 className="font-semibold text-foreground truncate">
                                {fullName}
                            </h3>

                            <p className="text-sm text-muted-foreground truncate">
                                {tenant.email || "No email address"}
                            </p>
                        </div>
                    </div>

                    <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                            lease
                                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                : "bg-muted text-muted-foreground"
                        }`}
                    >
                        {lease ? "Active Lease" : "No Active Lease"}
                    </span>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center gap-3 text-sm">
                        <Phone className="size-4 text-muted-foreground shrink-0" />
                        <span className="text-foreground truncate">
                            {tenant.phone || "No phone number"}
                        </span>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                        <IdCard className="size-4 text-muted-foreground shrink-0" />
                        <span className="text-foreground truncate">
                            {tenant.nationalId || "No national ID"}
                        </span>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                        <UserRound className="size-4 text-muted-foreground shrink-0" />
                        <span className="text-foreground capitalize">
                            {tenant.gender || "Not specified"}
                        </span>
                    </div>
                </div>
            </div>

            {/* Current Lease */}
            <div className="border-t bg-muted/30 p-5 flex-1">
                <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-semibold text-foreground">
                        Current Lease
                    </h4>

                    {lease && (
                        <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                            <span className="size-1.5 rounded-full bg-emerald-500" />
                            {lease.status}
                        </span>
                    )}
                </div>

                {lease ? (
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                <Building2 className="size-4 text-primary" />
                            </div>

                            <div className="min-w-0">
                                <p className="text-xs text-muted-foreground">
                                    Property
                                </p>
                                <p className="text-sm font-medium text-foreground truncate">
                                    {lease.propertyName}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                <Home className="size-4 text-primary" />
                            </div>

                            <div>
                                <p className="text-xs text-muted-foreground">
                                    Unit
                                </p>
                                <p className="text-sm font-medium text-foreground">
                                    {lease.unitNumber}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                <CalendarDays className="size-4 text-primary" />
                            </div>

                            <div className="min-w-0">
                                <p className="text-xs text-muted-foreground">
                                    Lease Period
                                </p>
                                <p className="text-sm font-medium text-foreground">
                                    {formatDate(lease.startDate)} –{" "}
                                    {formatDate(lease.endDate)}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                <Banknote className="size-4 text-primary" />
                            </div>

                            <div>
                                <p className="text-xs text-muted-foreground">
                                    Monthly Rent
                                </p>
                                <p className="text-sm font-semibold text-foreground">
                                    {formatCurrency(lease.rentAmount)}
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center py-6">
                        <div className="size-10 rounded-full bg-muted flex items-center justify-center mb-2">
                            <Home className="size-5 text-muted-foreground" />
                        </div>

                        <p className="text-sm font-medium text-foreground">
                            No active lease
                        </p>

                        <p className="text-xs text-muted-foreground mt-1">
                            This tenant has no active lease currently.
                        </p>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="border-t px-5 py-3 flex justify-end">
                <ShowButton
                    resource="tenants"
                    recordItemId={tenant.id}
                    variant="outline"
                    size="sm"
                >
                    View Tenant
                    <ArrowUpRight className="size-4 ml-1" />
                </ShowButton>
            </div>
        </div>
    );
};

export default TenantCard;