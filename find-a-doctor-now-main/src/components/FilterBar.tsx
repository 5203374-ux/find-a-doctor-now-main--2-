import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { specialties } from "@/types/doctor";

interface FilterBarProps {
  selectedSpecialty: string;
  onSpecialtyChange: (specialty: string) => void;
}

export const FilterBar = ({ selectedSpecialty, onSpecialtyChange }: FilterBarProps) => {
  return (
    <div className="bg-card border-b sticky top-0 z-20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-[200px]">
            <Select value={selectedSpecialty} onValueChange={onSpecialtyChange}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select specialty" />
              </SelectTrigger>
              <SelectContent>
                {specialties.map((specialty) => (
                  <SelectItem key={specialty} value={specialty}>
                    {specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="text-sm text-muted-foreground">
            {selectedSpecialty === "All Specialties" 
              ? "Showing all doctors" 
              : `Filtered by ${selectedSpecialty}`}
          </div>
        </div>
      </div>
    </div>
  );
};
