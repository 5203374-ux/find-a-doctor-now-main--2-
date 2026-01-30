import { Doctor } from "@/types/doctor";
import { DoctorCard } from "./DoctorCard";

interface DoctorGridProps {
  doctors: Doctor[];
}

export const DoctorGrid = ({ doctors }: DoctorGridProps) => {
  if (doctors.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl text-muted-foreground">No doctors found matching your criteria</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {doctors.map((doctor) => (
        <DoctorCard key={doctor.id} doctor={doctor} />
      ))}
    </div>
  );
};
