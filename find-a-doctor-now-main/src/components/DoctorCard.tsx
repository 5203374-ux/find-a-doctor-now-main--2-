import { Star, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Doctor } from "@/types/doctor";
import { Link } from "react-router-dom";

interface DoctorCardProps {
  doctor: Doctor;
}

export const DoctorCard = ({ doctor }: DoctorCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-card-hover transition-all duration-300 bg-gradient-card">
      <div className="p-6">
        <div className="flex gap-4">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-primary/10"
          />
          
          <div className="flex-1">
            <Link to={`/doctor/${doctor.id}`}>
              <h3 className="text-xl font-semibold text-foreground hover:text-primary transition-colors">
                {doctor.name}
              </h3>
            </Link>
            <p className="text-secondary font-medium">{doctor.specialty}</p>
            
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{doctor.rating}</span>
              </div>
              <span className="text-muted-foreground text-sm">({doctor.reviews} reviews)</span>
            </div>
          </div>
        </div>
        
        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span>{doctor.location} • {doctor.hospital}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>{doctor.experience} years experience</span>
          </div>
        </div>
        
        <div className="mt-4 flex gap-2">
          <Link to={`/doctor/${doctor.id}`} className="flex-1">
            <Button variant="outline" className="w-full">
              View Profile
            </Button>
          </Link>
          <Link to={`/doctor/${doctor.id}?booking=true`} className="flex-1">
            <Button className="w-full bg-primary hover:bg-primary/90">
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};
