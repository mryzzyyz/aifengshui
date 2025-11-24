import PlacementSelector from '../PlacementSelector';

export default function PlacementSelectorExample() {
  return (
    <div className="p-6 bg-background min-h-[400px]">
      <PlacementSelector 
        onSelect={(item) => console.log('Selected item:', item)}
      />
    </div>
  );
}
