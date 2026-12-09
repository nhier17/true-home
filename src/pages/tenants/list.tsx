import {ListView} from "@/components/refine-ui/views/list-view.tsx";
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import {Grid2X2, List, Search} from "lucide-react";
import {Input} from "@/components/ui/input.tsx";

import {DataTable} from "@/components/refine-ui/data-table/data-table.tsx";
import {CreateButton} from "@/components/refine-ui/buttons/create.tsx";
import {useTable} from "@refinedev/react-table";
import {useMemo,useState} from "react";
import { ShowButton } from "@/components/refine-ui/buttons/show";
import { ColumnDef } from "@tanstack/react-table";
import {Tenant} from "@/types";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import TenantCard from "@/components/TenantCard.tsx";
import {Button} from "@/components/ui/button.tsx";

type ViewMode = "table" | "grid";

const TenantsList = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedGender, setSelectedGender] = useState<string>("all");
    const [viewMode, setViewMode] = useState<ViewMode>("table");

    const tenantColumns = useMemo<ColumnDef<Tenant>[]>(
        () => [
            {
                id: "name",
                header: () => <p className="column-title">Full Name</p>,
                cell: ({ row }) => {
                    const { firstName, lastName } = row.original;

                    return (
                        <span className="text-base text-foreground">
        {firstName} {lastName}
      </span>
                    );
                },
                filterFn: "includesString"
            },
            {
                id: "phone",
                accessorKey: "phone",
                header: () => <p className="column-title">Phone</p>,
                cell: ({ getValue }) => (
                    <span className="text-base text-foreground">{getValue<string>()}</span>
                ),
            },
            {
                id: "gender",
                accessorKey: "gender",
                header: () => <p className="column-title">Gender</p>,
                cell: ({ getValue }) => (
                    <span className="text-base text-foreground">{getValue<string>()}</span>
                ),
            },
            {
                id: "email",
                accessorKey: "email",
                header: () => <p className="column-title">Email</p>,
                cell: ({ getValue }) => (
                    <span className="text-base text-foreground">{getValue<string>()}</span>
                ),
            },
            {
                id: "nationalId",
                accessorKey: "nationalId",
                header: () => <p className="column-title">National ID</p>,
                cell: ({ getValue }) => (
                    <span className="text-base text-foreground">{getValue<string>()}</span>
                ),
            },
            {
                id: "details",
                header: () => <p className="column-title">Details</p>,
                cell: ({ row }) => (
                    <ShowButton
                        resource="tenants"
                        recordItemId={row.original.id}
                        variant="outline"
                        size="sm"
                    >
                        View
                    </ShowButton>
                ),
            }
        ],
        []
    );

    const genderFilters =
        selectedGender === "all"
            ? []
            : [
                { field: "gender",
                    operator: "eq" as const,
                    value: selectedGender
                }];

    const searchFilters = searchQuery
        ? [
            {
                field: "name",
                operator: "contains" as const,
                value: searchQuery,
            }
        ]
        : [];

    const tenantsTable = useTable<Tenant>({
        columns: tenantColumns,
        refineCoreProps: {
            resource: "tenants",
            pagination: {
                pageSize: 10,
                mode: "server",
            },
            filters: {
                permanent: [...searchFilters, ...genderFilters],
            },
            sorters: {
                initial: [
                    {
                        field: "id",
                        order: "desc",
                    },
                ],
            },
        }
    });

    return (
        <ListView>
            <Breadcrumb />
            <h1 className="page-title">Tenants</h1>

            <div className="intro-row">
                <p>Manage tenant information and active leases.</p>

                <div className="actions-row">
                    <div className="search-field">
                        <Search className="search-icon" />
                        <Input
                            type="text"
                            placeholder="Search by name or code..."
                            className="pl-10 w-full"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                        />
                    </div>
                    <div className="flex items-center border rounded-md p-1 gap-1">
                        <Button
                            type="button"
                            variant={viewMode === "table" ? "secondary" : "ghost"}
                            size="icon"
                            onClick={() => setViewMode("table")}
                            title="Table view"
                        >
                            <List className="h-4 w-4" />
                        </Button>

                        <Button
                            type="button"
                            variant={viewMode === "grid" ? "secondary" : "ghost"}
                            size="icon"
                            onClick={() => setViewMode("grid")}
                            title="Grid view"
                        >
                            <Grid2X2 className="h-4 w-4" />
                        </Button>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <Select value={selectedGender} onValueChange={setSelectedGender}>
                            <SelectTrigger className="w-[130px]">
                                <SelectValue placeholder="Gender" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Genders</SelectItem>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                            </SelectContent>
                        </Select>
                    <CreateButton resource="tenants" name="Add Tenant">Add Tenant</CreateButton>
                    </div>
                </div>
            </div>

            {viewMode === "table" ? (
                <DataTable table={tenantsTable} />
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {tenantsTable.reactTable
                        .getRowModel()
                        .rows.map((row) => (
                            <TenantCard
                                key={row.original.id}
                                tenant={row.original}
                            />
                        ))}

                    {tenantsTable.reactTable.getRowModel().rows.length === 0 && (
                        <div className="col-span-full py-12 text-center text-muted-foreground">
                            No tenant found.
                        </div>
                    )}
                </div>
            )}
        </ListView>
    )
}
export default TenantsList
