// LocationDialog.tsx
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import FloatingLabelInput from "./FloatingLabelInput";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  location?: any;
  onSubmit: (data: any) => Promise<void>;
}

export default function LocationDialog({
  open,
  onOpenChange,
  location,
  onSubmit,
}: Props) {
  const [form, setForm] = useState({
    name: "",
    latitude: "",
    longitude: "",
    temperature: "",
    humidity: "",
    windSpeed: "",
    precipitation: "",
  });

  useEffect(() => {
    if (location) {
      setForm({
        name: location.name,
        latitude: location.latitude,
        longitude: location.longitude,
        temperature: location.weather?.temperature ?? "",
        humidity: location.weather?.humidity ?? "",
        windSpeed: location.weather?.windSpeed ?? "",
        precipitation: location.weather?.precipitation ?? "",
      });
    } else {
      setForm({
        name: "",
        latitude: "",
        longitude: "",
        temperature: "",
        humidity: "",
        windSpeed: "",
        precipitation: "",
      });
    }
  }, [location]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      name: form.name,
      latitude: parseFloat(form.latitude),
      longitude: parseFloat(form.longitude),
      temperature: parseFloat(form.temperature),
      humidity: parseFloat(form.humidity),
      windSpeed: parseFloat(form.windSpeed),
      precipitation: parseFloat(form.precipitation),
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {location ? "Edit Location" : "Add Location"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3 mt-3">
          <FloatingLabelInput
            name="name"
            label="Location name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <FloatingLabelInput
            name="latitude"
            label="Latitude"
            value={form.latitude}
            onChange={handleChange}
            required
          />
          <FloatingLabelInput
            name="longitude"
            label="Longitude"
            value={form.longitude}
            onChange={handleChange}
            required
          />

          <div className="grid grid-cols-2 gap-2 mt-4">
            <FloatingLabelInput
              name="temperature"
              label="Temperature (°C)"
              value={form.temperature}
              onChange={handleChange}
            />
            <FloatingLabelInput
              name="humidity"
              label="Humidity (%)"
              value={form.humidity}
              onChange={handleChange}
            />
            <FloatingLabelInput
              name="windSpeed"
              label="Wind Speed (m/s)"
              value={form.windSpeed}
              onChange={handleChange}
            />
            <FloatingLabelInput
              name="precipitation"
              label="Precipitation (mm)"
              value={form.precipitation}
              onChange={handleChange}
            />
          </div>

          <Button type="submit" className="w-full mt-4">
            {location ? "Update" : "Add"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
