import { useState, useMemo } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { FilterBar } from "@/components/FilterBar";
import { DoctorGrid } from "@/components/DoctorGrid";
import { doctors } from "@/data/doctors";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doctor) => {
      const matchesSearch = searchQuery === "" || 
        doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesSpecialty = selectedSpecialty === "All Specialties" || 
        doctor.specialty === selectedSpecialty;

      return matchesSearch && matchesSpecialty;
    });
  }, [searchQuery, selectedSpecialty]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero onSearch={setSearchQuery} />
      
      <FilterBar 
        selectedSpecialty={selectedSpecialty}
        onSpecialtyChange={setSelectedSpecialty}
      />

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            {searchQuery ? `Search Results for "${searchQuery}"` : "Available Doctors"}
          </h2>
          <p className="text-muted-foreground">
            Found {filteredDoctors.length} doctors matching your criteria
          </p>
        </div>

        <DoctorGrid doctors={filteredDoctors} />
      </main>
    </div>
  );
};

export default Index;
