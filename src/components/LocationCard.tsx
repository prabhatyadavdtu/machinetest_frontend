import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Thermometer, Droplets, Wind, CloudRain, Edit, Trash2 } from 'lucide-react';

interface LocationCardProps {
  location: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
  };
  weather?: {
    temperature: number;
    humidity: number;
    windSpeed: number;
    precipitation: number;
    updatedAt: string;
  };
  onEdit: (location: any) => void;
  onDelete: (id: number) => void;
}

const LocationCard = ({ location, weather, onEdit, onDelete }: LocationCardProps) => {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            <CardTitle className="text-xl">{location.name}</CardTitle>
          </div>
          <div className="flex gap-1">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onEdit(location)}
              className="h-8 w-8"
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onDelete(location.id)}
              className="h-8 w-8 hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {location.latitude.toFixed(4)}°, {location.longitude.toFixed(4)}°
        </p>
      </CardHeader>
      <CardContent>
        {weather ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg">
              <div className="flex items-center gap-2">
                <Thermometer className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">Temperature</span>
              </div>
              <span className="text-2xl font-bold text-accent">{weather.temperature}°C</span>
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col items-center p-2 bg-secondary/50 rounded-lg">
                <Droplets className="w-4 h-4 text-primary mb-1" />
                <span className="text-xs text-muted-foreground">Humidity</span>
                <span className="text-sm font-semibold">{weather.humidity}%</span>
              </div>
              
              <div className="flex flex-col items-center p-2 bg-secondary/50 rounded-lg">
                <Wind className="w-4 h-4 text-primary mb-1" />
                <span className="text-xs text-muted-foreground">Wind</span>
                <span className="text-sm font-semibold">{weather.windSpeed} m/s</span>
              </div>
              
              <div className="flex flex-col items-center p-2 bg-secondary/50 rounded-lg">
                <CloudRain className="w-4 h-4 text-primary mb-1" />
                <span className="text-xs text-muted-foreground">Rain</span>
                <span className="text-sm font-semibold">{weather.precipitation} mm</span>
              </div>
            </div>
            
            <p className="text-xs text-muted-foreground text-center">
              Updated: {new Date(weather.updatedAt).toLocaleString()}
            </p>
          </div>
        ) : (
          <div className="text-center py-6 text-muted-foreground">
            <p>No weather data available</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default LocationCard;
