import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { locationsAPI, weatherAPI } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import LocationCard from "@/components/LocationCard";
import LocationDialog from "@/components/LocationDialog";
import { LogOut, Plus, Search, Cloud, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
}

interface Weather {
  id: number;
  locationId: number;
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  updatedAt: string;
}

const Dashboard = () => {
  const { logout } = useAuth();
  const [locations, setLocations] = useState<Location[]>([]);
  const [weatherData, setWeatherData] = useState<Weather[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [locationsRes, weatherRes] = await Promise.all([
        locationsAPI.getAll(),
        weatherAPI.getAll(),
      ]);
      setLocations(locationsRes.data);
      setWeatherData(weatherRes.data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (data: {
    name: string;
    latitude: number;
    longitude: number;
    temperature: number;
    humidity: number;
    windSpeed: number;
    precipitation: number;
  }) => {
    try {
      if (editingLocation) {
        // update location
        await locationsAPI.update(editingLocation.id, {
          name: data.name,
          latitude: data.latitude,
          longitude: data.longitude,
        });

        // update or create weather for that location
        const existingWeather = weatherData.find(
          (w) => w.locationId === editingLocation.id
        );
        if (existingWeather) {
          await weatherAPI.addOrUpdate(editingLocation.id, {
            temperature: data.temperature,
            humidity: data.humidity,
            windSpeed: data.windSpeed,
            precipitation: data.precipitation,
          });
        } else {
          await weatherAPI.add(editingLocation.id, {
            temperature: data.temperature,
            humidity: data.humidity,
            windSpeed: data.windSpeed,
            precipitation: data.precipitation,
          });
        }

        toast({
          title: "Success",
          description: "Location and weather updated successfully",
        });
      } else {
        // create location
        const locRes = await locationsAPI.create({
          name: data.name,
          latitude: data.latitude,
          longitude: data.longitude,
        });

        const newLocId = locRes.data.id;
        await weatherAPI.add(newLocId, {
          temperature: data.temperature,
          humidity: data.humidity,
          windSpeed: data.windSpeed,
          precipitation: data.precipitation,
        });

        toast({
          title: "Success",
          description: "Location and weather created successfully",
        });
      }

      fetchData();
      setEditingLocation(null);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message || "Operation failed",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this location?")) return;

    try {
      await locationsAPI.delete(id);
      toast({
        title: "Success",
        description: "Location deleted successfully",
      });
      fetchData();
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to delete location",
        variant: "destructive",
      });
    }
  };

  // const handleEdit = (location: Location) => {
  //   setEditingLocation(location);
  //   setDialogOpen(true);
  // };

  const handleEdit = async (location: Location) => {
    try {
      setLoading(true);
      // fetch the weather for this location
      const weatherRes = await weatherAPI.getByLocationId(location.id);
      const weather = weatherRes.data;

      // merge weather with location object
      const locationWithWeather = { ...location, weather };

      setEditingLocation(locationWithWeather);
      setDialogOpen(true);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load weather for this location",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    setEditingLocation(null);
    setDialogOpen(true);
  };

  const filteredLocations = locations.filter((loc) =>
    loc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getWeatherForLocation = (locationId: number) => {
    return weatherData.find((w) => w.locationId === locationId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/5">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Cloud className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Weather Dashboard</h1>
                <p className="text-sm text-muted-foreground">
                  Monitor locations worldwide
                </p>
              </div>
            </div>
            <Button variant="outline" onClick={logout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search and Add Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={handleAddNew} className="sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Add Location
          </Button>
        </div>

        {/* Locations Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : filteredLocations.length === 0 ? (
          <div className="text-center py-20">
            <Cloud className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No locations found</h3>
            <p className="text-muted-foreground mb-6">
              {searchTerm
                ? "Try a different search term"
                : "Start by adding your first location"}
            </p>
            {!searchTerm && (
              <Button onClick={handleAddNew}>
                <Plus className="w-4 h-4 mr-2" />
                Add Location
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLocations.map((location) => (
              <LocationCard
                key={location.id}
                location={location}
                weather={getWeatherForLocation(location.id)}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {/* Location Dialog */}
      <LocationDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        location={editingLocation}
        onSubmit={handleCreateOrUpdate}
      />
    </div>
  );
};

export default Dashboard;
