import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Building2,
    MapPin,
    Layers,
    Grid2X2,
    BuildingIcon
} from "lucide-react";

import PropertyActionsDropdown from "./PropertyActionsDropdown";
import type { Property } from "@/types";
import { ShowButton } from "@/components/refine-ui/buttons/show";


interface PropertyCardProps {
    property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
    return (
        <Card className="overflow-hidden hover:shadow-md transition-shadow p-0">
            <div className="relative aspect-[16/9] w-full bg-muted overflow-hidden">
                {property.imageUrl ? (
                    <img
                        src={property.imageUrl}
                        alt={property.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <Building2 className="h-14 w-14 text-muted-foreground/40" />
                    </div>
                )}

                <div className="absolute top-3 right-3">
                    <PropertyActionsDropdown property={property} />
                </div>

                <div className="absolute top-3 left-3">
                    <Badge variant="secondary">
                        {property.status}
                    </Badge>
                </div>
            </div>

            <CardContent className="p-4 space-y-4">
                <div className="space-y-1">
                    <h3 className="font-semibold text-base truncate">
                        {property.name}
                    </h3>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span className="line-clamp-1">
                            {property.address || "No address provided"}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                        <Layers className="h-4 w-4" />
                        <span>
                            {property.blockCount} {property.blockCount === 1 ? "block" : "blocks"}
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <BuildingIcon className="h-4 w-4" />
                        <span>
                            {property.floorCount} {property.floorCount === 1 ? "floor" : "floors"}
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <Grid2X2 className="h-4 w-4" />
                        <span>
                            {property.totalUnits} {property.totalUnits === 1 ? "unit" : "units"}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                    <Card className="overflow-hidden hover:shadow-md transition-shadow p-0 text-center">
                        <CardContent className="p-2">
                        <p className="text-lg font-semibold">
                            {property.totalUnits}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Total
                        </p>
                        </CardContent>
                    </Card>

                    <Card className="overflow-hidden hover:shadow-md transition-shadow p-0">
                        <CardContent className="p-2">
                        <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                            {property.occupiedUnits}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Occupied
                        </p>
                        </CardContent>
                    </Card>

                    <Card className="overflow-hidden hover:shadow-md transition-shadow p-0">
                        <CardContent className="p-2">
                        <p className="text-lg font-semibold text-sky-600 dark:text-sky-400">
                            {property.vacantUnits}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Vacant
                        </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="flex justify-end border-t pt-3">
                    <ShowButton
                        resource="properties"
                        recordItemId={property.id}
                        variant="ghost"
                        size="sm"
                    >
                        View Property
                    </ShowButton>
                </div>
            </CardContent>
        </Card>
    );
};

export default PropertyCard;