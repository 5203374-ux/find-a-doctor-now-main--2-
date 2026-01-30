import { Search, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroImage from "@/assets/hero-bg.jpg";

interface HeroProps {
  onSearch: (query: string) => void;
}

export const Hero = ({ onSearch }: HeroProps) => {
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("search") as string;
    onSearch(query);
  };

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-secondary/95 backdrop-blur-sm" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 drop-shadow-2xl">
          Find Your Perfect Doctor
        </h1>
        <p className="text-xl md:text-2xl text-white/95 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150 drop-shadow-lg">
          Connect with trusted healthcare professionals instantly
        </p>
        
        <form 
          onSubmit={handleSearch}
          className="flex gap-2 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300"
        >
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
            <Input
              name="search"
              placeholder="Search by doctor name, specialty, or condition..."
              className="pl-14 h-16 text-lg bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-white/50 focus:border-secondary transition-all duration-300 rounded-xl"
            />
          </div>
          <Button 
            type="submit"
            size="lg" 
            className="h-16 px-10 bg-secondary hover:bg-secondary/90 text-white shadow-2xl hover-scale rounded-xl font-semibold text-lg flex items-center gap-2"
          >
            <Stethoscope className="h-5 w-5" />
            Find Doctor
          </Button>
        </form>
      </div>
    </section>
  );
};
