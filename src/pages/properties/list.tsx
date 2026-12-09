import {Grid2X2, List, Search} from "lucide-react";
import { useMemo, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { useTable } from "@refinedev/react-table";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ListView } from "@/components/refine-ui/views/list-view";
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { DataTable } from "@/components/refine-ui/data-table/data-table";
import { CreateButton } from "@/components/refine-ui/buttons/create";
import {Property} from "@/types";
import {formatPropertyType} from "@/lib/utils.ts";
import PropertyActionsDropdown from "@/components/PropertyActionsDropdown.tsx";
import {Button} from "@/components/ui/button.tsx";
import PropertyCard from "@/components/PropertyCard.tsx";

type ViewMode = "table" | "grid";

const PropertyList = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [viewMode, setViewMode] = useState<ViewMode>("table");

    const propertyColumns =useMemo<ColumnDef<Property>[]>(
        () => [
            {
                id: "name",
                accessorKey: "name",
                header: () => <p className="column-title">Name</p>,
                cell: ({ getValue }) => (
                    <span className="text-foreground">{getValue<string>()}</span>
                ),
                filterFn: "includesString",
            },
            {
                id: "propertyType",
                accessorKey: "propertyType",
                header: () => <p className="column-title">Type</p>,
                cell: ({ getValue }) => (
                    <span className="text-foreground">{formatPropertyType(getValue<string>())}</span>
                ),
                filterFn: "includesString",
            },
            {
                id: "address",
                accessorKey: "address",
                header: () => <p className="column-title">Address</p>,
                cell: ({ getValue }) => (
                    <span className="text-foreground">{getValue<string>()}</span>
                ),
                filterFn: "includesString",
            },
            {
                id: "status",
                accessorKey: "status",
                header: () => (
                    <p className="column-title">Status</p>
                ),
                cell: ({ getValue }) => {
                    const status = getValue<string>();

                    return (
                        <Badge variant="outline">
                            {status}
                        </Badge>
                    );
                },
            },
            {
                id: "actions",
                header: () => <p className="column-title">Actions</p>,
                cell: ({ row }) => (
                    <PropertyActionsDropdown property={row.original} />
                ),
            },
        ],
        []
    );

    const searchFilters = searchQuery
        ? [
            {
                field: "name",
                operator: "contains" as const,
                value: searchQuery,
            }
        ]
        : [];

    const propertyTable = useTable<Property>({
        columns: propertyColumns,
        refineCoreProps: {
            resource: "properties",
            pagination: {
                pageSize: 10,
                mode: "server",
            },
            filters: {
                permanent: [...searchFilters],
            },
            sorters: {
                initial: [
                    {
                        field: "code",
                        order: "desc",
                    },
                ],
            },
        }
    });
    
    return (
        <ListView>
            <Breadcrumb />
            <h1 className="page-title">Properties</h1>

            <div className="intro-row">
                <p>Manage your real estate with blocks, floors and units.</p>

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
                    <CreateButton name="Add Property" resource="properties">Add Property</CreateButton>
                </div>
            </div>

            {viewMode === "table" ? (
                <DataTable table={propertyTable} />
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {propertyTable.reactTable
                        .getRowModel()
                        .rows.map((row) => (
                            <PropertyCard
                                key={row.original.id}
                                property={row.original}
                            />
                        ))}

                    {propertyTable.reactTable.getRowModel().rows.length === 0 && (
                        <div className="col-span-full py-12 text-center text-muted-foreground">
                            No properties found.
                        </div>
                    )}
                </div>
            )}
        </ListView>
    )
}
export default PropertyList
