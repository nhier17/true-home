import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
    Building2,
    DoorOpen,
    Layers,
    MoreHorizontal,
    Pencil,
    Eye,
} from "lucide-react";

import { useGo } from "@refinedev/core";
import type { Property } from "@/types";
import AddUnitDialog from "@/components/units/add-unit-dialog.tsx";
import AddFloorDialog from "@/components/units/add-floor-dialog.tsx";
import AddBlockDialog from "@/components/units/add-block.dialog.tsx";

interface PropertyActionsDropdownProps {
    property: Property;
}

const PropertyActionsDropdown = ({
                                     property,
                                 }: PropertyActionsDropdownProps) => {
    const go = useGo();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    className="flex h-9 w-9 items-center justify-center rounded-md border hover:bg-muted transition-colors"
                    aria-label={`Actions for ${property.name}`}
                >
                    <MoreHorizontal className="h-4 w-4" />
                </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="truncate">
                    {property.name}
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    onSelect={(event) => event.preventDefault()}
                >
                    <DoorOpen className="mr-2 h-4 w-4" />
                    <AddUnitDialog propertyId={property.id} />
                </DropdownMenuItem>

                <DropdownMenuItem
                    onSelect={(event) => event.preventDefault()}
                >
                    <Layers className="mr-2 h-4 w-4" />
                    <AddFloorDialog propertyId={property.id} />
                </DropdownMenuItem>

                <DropdownMenuItem
                    onSelect={(event) => event.preventDefault()}
                >
                    <Building2 className="mr-2 h-4 w-4" />
                    <AddBlockDialog propertyId={property.id} />
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    onSelect={() =>
                        go({
                            to: {
                                resource: "properties",
                                action: "show",
                                id: property.id,
                            },
                        })
                    }
                >
                    <Eye className="mr-2 h-4 w-4" />
                    View Property
                </DropdownMenuItem>

            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default PropertyActionsDropdown;
