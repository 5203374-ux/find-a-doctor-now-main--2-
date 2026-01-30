import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Info, Shield, Heart, Clock, Users, Award, MapPin } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex justify-center mb-4">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center">
              <Info className="h-10 w-10 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4">About HealthCare</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Your trusted platform for finding and connecting with qualified healthcare professionals
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6 hover-scale transition-all animate-scale-in">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide easy access to quality healthcare by connecting patients with experienced doctors and specialists.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover-scale transition-all animate-scale-in">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Security & Privacy</h3>
                <p className="text-muted-foreground">
                  Your data is protected with industry-standard encryption and security measures. We never share your personal information.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover-scale transition-all animate-scale-in">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">24/7 Availability</h3>
                <p className="text-muted-foreground">
                  Book appointments anytime, anywhere. Our platform is available round the clock for your convenience.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover-scale transition-all animate-scale-in">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Verified Doctors</h3>
                <p className="text-muted-foreground">
                  All our healthcare professionals are verified and licensed. Browse profiles, reviews, and specializations.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover-scale transition-all animate-scale-in">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Find Doctors Near You</h3>
                <p className="text-muted-foreground">
                  Discover healthcare professionals in your area. Search by location to find convenient medical care nearby.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover-scale transition-all animate-scale-in">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Quality Healthcare</h3>
                <p className="text-muted-foreground">
                  Access to top-rated doctors and specialists. Read patient reviews and ratings before booking.
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-8 text-center animate-fade-in">
          <div className="flex justify-center mb-4">
            <div className="bg-primary/10 p-4 rounded-full">
              <Info className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-4">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div>
              <div className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">Create Account</h3>
              <p className="text-muted-foreground text-sm">
                Sign up with your email to get started
              </p>
            </div>
            <div>
              <div className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">Find Doctor</h3>
              <p className="text-muted-foreground text-sm">
                Search and filter doctors by specialization
              </p>
            </div>
            <div>
              <div className="bg-primary text-primary-foreground w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">Book Appointment</h3>
              <p className="text-muted-foreground text-sm">
                Choose date and receive confirmation email
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default About;
