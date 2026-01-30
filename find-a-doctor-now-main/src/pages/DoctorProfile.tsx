import { useParams, useSearchParams, Link } from "react-router-dom";
import { doctors } from "@/data/doctors";
import { Star, MapPin, Calendar, Award, Languages, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookingForm } from "@/components/BookingForm";
import { Navigation } from "@/components/Navigation";
import { useEffect, useState } from "react";

const DoctorProfile = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const showBooking = searchParams.get("booking") === "true";
  const [isBookingOpen, setIsBookingOpen] = useState(showBooking);
  
  const doctor = doctors.find((d) => d.id === id);

  useEffect(() => {
    setIsBookingOpen(showBooking);
  }, [showBooking]);

  if (!doctor) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Doctor not found</h1>
            <Link to="/">
              <Button>Return Home</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Search
          </Button>
        </Link>

        <Card className="overflow-hidden">
          <div className="bg-gradient-hero p-8 text-white">
            <div className="flex flex-col md:flex-row gap-6">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
              />
              
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{doctor.name}</h1>
                <p className="text-xl mb-3 text-white/90">{doctor.specialty}</p>
                
                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-lg">{doctor.rating}</span>
                    <span className="text-white/80">({doctor.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    <span>{doctor.experience} years experience</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-white/90">
                  <MapPin className="h-5 w-5" />
                  <span>{doctor.location} • {doctor.hospital}</span>
                </div>
              </div>
              
              <div className="flex flex-col gap-3">
                <Button 
                  size="lg"
                  onClick={() => setIsBookingOpen(true)}
                  className="bg-white text-primary hover:bg-white/90"
                >
                  Book Appointment
                </Button>
                <div className="text-center bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                  <div className="text-sm text-white/80">Consultation Fee</div>
                  <div className="text-2xl font-bold">₹{doctor.consultationFee}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">About</h2>
              <p className="text-muted-foreground leading-relaxed">{doctor.about}</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Education & Training</h2>
              <ul className="space-y-2">
                {doctor.education.map((edu, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary mt-0.5" />
                    <span className="text-muted-foreground">{edu}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Languages</h2>
              <div className="flex flex-wrap gap-2">
                {doctor.languages.map((lang) => (
                  <Badge key={lang} variant="secondary" className="flex items-center gap-1">
                    <Languages className="h-3 w-3" />
                    {lang}
                  </Badge>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Availability</h2>
              <div className="flex flex-wrap gap-2">
                {doctor.availability.map((day) => (
                  <Badge key={day} className="bg-primary">
                    <Calendar className="h-3 w-3 mr-1" />
                    {day}
                  </Badge>
                ))}
              </div>
            </section>
          </div>
        </Card>
      </div>

      <BookingForm 
        doctor={doctor}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
};

export default DoctorProfile;
