import { useState, useEffect } from "react";
import { Doctor } from "@/types/doctor";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import { z } from "zod";

interface BookingFormProps {
  doctor: Doctor;
  isOpen: boolean;
  onClose: () => void;
}

const emailSchema = z.string().trim().email("Invalid email address").max(255);

export const BookingForm = ({ doctor, isOpen, onClose }: BookingFormProps) => {
  const [date, setDate] = useState<Date>();
  const [email, setEmail] = useState("");
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user?.email) {
        setEmail(session.user.email);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
        if (session?.user?.email) {
          setEmail(session.user.email);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    try {
      emailSchema.parse(email);
      
      if (!user) {
        toast({
          variant: "destructive",
          title: "Authentication Required",
          description: "Please sign in to book an appointment",
        });
        navigate("/auth");
        return;
      }

      setIsLoading(true);

      const formData = new FormData(e.currentTarget);
      const name = formData.get("name") as string;
      const phone = formData.get("phone") as string;
      const age = formData.get("age") as string;
      const reason = formData.get("reason") as string;

      // Insert booking into database
      const { error: insertError } = await supabase
        .from("bookings")
        .insert({
          user_id: user.id,
          doctor_id: doctor.id,
          doctor_name: doctor.name,
          patient_name: name,
          patient_email: email,
          patient_phone: phone,
          patient_age: parseInt(age),
          preferred_date: date?.toLocaleDateString() || "Not selected",
          reason: reason,
          status: "confirmed",
        });

      if (insertError) {
        console.error("Database insert error:", insertError);
        throw new Error("Failed to save booking");
      }

      // Try to send confirmation email (optional)
      try {
        await supabase.functions.invoke('send-booking-confirmation', {
          body: {
            email,
            name,
            doctorName: doctor.name,
            date: date?.toLocaleDateString() || "Not selected",
            reason,
          },
        });
      } catch (emailError) {
        console.log("Email notification could not be sent:", emailError);
      }

      toast({
        title: "Appointment Confirmed!",
        description: "Your appointment has been booked successfully.",
      });
      
      setIsLoading(false);
      onClose();
      
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          variant: "destructive",
          title: "Validation Error",
          description: error.errors[0].message,
        });
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to submit appointment request. Please try again.",
        });
      }
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Book Appointment with {doctor.name}</DialogTitle>
          <DialogDescription>
            {user ? "Fill in your details to request an appointment" : "Please sign in to book an appointment"}
          </DialogDescription>
        </DialogHeader>

        {!user ? (
          <div className="py-8 text-center space-y-4">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Sign in Required</h3>
              <p className="text-muted-foreground text-sm mb-4">
                You need to be signed in to book an appointment
              </p>
              <Button onClick={() => navigate("/auth")} className="w-full">
                Go to Sign In
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 mt-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email (Authenticated)</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input 
                  id="email" 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10" 
                  required 
                  maxLength={255}
                  disabled
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Confirmation will be sent to this email
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" required placeholder="John Doe" maxLength={100} />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" name="phone" type="tel" required placeholder="+1 (555) 000-0000" maxLength={20} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input id="age" name="age" type="number" required placeholder="25" min="1" max="150" />
            </div>

            <div className="space-y-2">
              <Label>Preferred Date</Label>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(date) => date < new Date()}
                className={cn("rounded-md border pointer-events-auto")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Visit</Label>
              <Textarea
                id="reason"
                name="reason"
                required
                placeholder="Please describe your symptoms or reason for consultation..."
                className="min-h-[100px]"
                maxLength={1000}
              />
            </div>

            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90" disabled={isLoading}>
                {isLoading ? "Submitting..." : "Book Appointment"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
