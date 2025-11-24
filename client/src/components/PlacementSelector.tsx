import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bed, Lamp, Sofa } from "lucide-react";

type ItemType = 'bed' | 'desk' | 'plant' | null;

interface PlacementSelectorProps {
  selected?: ItemType;
  onSelect?: (item: ItemType) => void;
}

const suggestions = {
  bed: {
    title: "Bed Placement",
    icon: Bed,
    advice: "Place your bed in a commanding position facing the door, ideally toward the North or East for calm, restful energy. Avoid placing it directly in line with the door.",
  },
  desk: {
    title: "Desk Placement", 
    icon: Lamp,
    advice: "Position your desk facing an open direction, preferably toward a window or door for inspiration and clarity. The Southeast direction supports focus and productivity.",
  },
  plant: {
    title: "Plant Placement",
    icon: Sofa,
    advice: "Place plants near light-facing directions like East or South to harness vibrant growth energy. Avoid the bedroom for large plants, prefer the living room or entryway.",
  },
};

export default function PlacementSelector({ selected: externalSelected, onSelect }: PlacementSelectorProps) {
  const [internalSelected, setInternalSelected] = useState<ItemType>(null);
  
  // Use external selected if provided, otherwise use internal state
  const selected = externalSelected !== undefined ? externalSelected : internalSelected;

  const handleSelect = (item: ItemType) => {
    if (externalSelected === undefined) {
      setInternalSelected(item);
    }
    onSelect?.(item);
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6 animate-slide-up" data-testid="placement-selector">
      {/* Selection buttons */}
      <div className="flex gap-3 justify-center">
        {(Object.keys(suggestions) as ItemType[]).filter(Boolean).map((item) => {
          const { icon: Icon, title } = suggestions[item!];
          const isSelected = selected === item;
          
          return (
            <Button
              key={item}
              onClick={() => handleSelect(item)}
              variant={isSelected ? "default" : "outline"}
              className={`flex-1 flex flex-col gap-2 h-auto py-4 ${
                isSelected ? "bg-primary text-primary-foreground" : ""
              }`}
              data-testid={`button-select-${item}`}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs font-medium capitalize">{item}</span>
            </Button>
          );
        })}
      </div>

      {/* Suggestion card */}
      {selected && (
        <Card className="p-6 animate-slide-up border-2 border-primary/20">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-primary/10">
              {(() => {
                const Icon = suggestions[selected].icon;
                return <Icon className="h-6 w-6 text-primary" />;
              })()}
            </div>
            <div className="flex-1 space-y-2">
              <h3 className="font-serif text-lg font-semibold text-card-foreground">
                {suggestions[selected].title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {suggestions[selected].advice}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
