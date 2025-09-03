import { useState, useEffect } from "react";
import L from "leaflet";
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41] // point of the icon which will correspond to marker's location
});

L.Marker.prototype.options.icon = DefaultIcon;



export default function BikeBusApp() {

  const FitBounds = ({ bounds }) => {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(bounds);
    }, [map, bounds]);
    return null;
  };

  const route = [
    [39.6367, -104.9972], // Start
    [39.6331, -104.9972],
    [39.6331, -104.9949],
    [39.6316, -104.9949],
    [39.6316, -104.9937] // End
  ];

  // Upcoming Rides (you can load from a JSON file or database later)
  const [rides, setRides] = useState([
    { date: "09-03-2025", description: "Morning ride to school" },
    { date: "09-10-2025", description: "Morning ride to school" },
    { date: "09-17-2025", description: "Morning ride to school" },
    { date: "09-24-2025", description: "Morning ride to school" },
    { date: "10-01-2025", description: "Morning ride to school" },
    { date: "10-17-2025", description: "Walk and Roll to School Day" },
  ]);

    // Meeting Times (you can load from a JSON file or database later)
  const [times, setTimes] = useState([
    { time: "7:25 A.M.", description: "Meet at Rotolo Park."},
    { time: "7:30 A.M.", description: "Roll out."}, 
    { time: "7:40 A.M.", description: "Arrive at school."}
  ]);

 // Who Can Ride?
 const participants = [
  "Kids 2nd Grade and older that are confident road riders are welcome to be dropped off to ride with the group.",  
  "Kids in Kindergarten and 1st Grade must have an adult ride with them.",  
  "To participate in the Rolling Tigers Bike Bus, you agree to our terms and liability waiver."];

  // Rolling Tigers Bike Bus Rules:
  const rules = [
    "1.  Wear a helmet - Helmets are required for safety.",
    "2.  Be on time - Arrive a few minutes early so the group can leave together.",
    "3.  Ride Single File (or Two by Two if Safe) - Stay in line with the group, don't weave or race.",
    "4.  Follow the Leader - Stay behind the lead rider and listen to directions.",
    "5.  Obey Traffic Laws - Stop at stop signs and lights, look both ways, and use crosswalks when needed.",
    "6.  Use Hand Signals - Point out turns, stops and obstacles.",
    "7.  Stay Alert - Watch for cars, people and other bikes",
    "8.  Be Respectful - Use kind words, encourage each other and be patient.",
    "9.  Have Fun! - Smile, wave and enjoy the ride together."
  ];

  // Weather cancellation alert (simple version)
  const [alert, setAlert] = useState("");

  useEffect(() => {
    // TODO: Connect to a weather API later
    // For now, just simulate a cancellation
    const today = new Date().toISOString().split("T")[0];
    if (today === "2025-09-01") {
      setAlert("⚠️ Ride cancelled today due to weather");
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">🚲 Rolling Tigers Bike Bus 🚲</h1>

      {alert && (
        <div className="bg-red-200 text-red-800 p-3 mb-4 rounded-xl">
          {alert}
        </div>
      )}

      {/* Upcoming Rides */}
      <h2 className="text-2xl font-semibold mb-2">Upcoming Rides:</h2>
      <ul className="mb-6">
        {rides.map((ride, idx) => (
          <li key={idx} className="p-3 bg-white rounded-xl shadow mb-2">
            <strong>{ride.date}</strong>: {ride.description}
          </li>
        ))}
      </ul>

      {/* Times */}
      <h2 className="text-2xl font-semibold mb-2">Times:</h2>
      <ul className="mb-6">
        {times.map((time, idx) => (
          <li key={idx} className="p-3 bg-white rounded-xl shadow mb-2">
            <strong>{time.time}</strong>: {time.description}
          </li>
        ))}
      </ul>

      {/* Participants Section */}
      <h2 className="text-2xl font-bold mb-2">Participants:</h2>
      <ul className="list-disc list-inside">
        {participants.map((pt, idx) => (
          <li key={idx}>{pt}</li>
        ))}
      </ul>

      {/* Rules Section */}
      <h2 className="text-2xl font-bold mb-2">Rolling Tigers Bike Bus Rules:</h2>
      <ul className="list-disc list-inside">
        {rules.map((rule, idx) => (
          <li key={idx}>{rule}</li>
        ))}
      </ul>

      {/* Map Section */}
      <div style={{height: '400px', width: '400px'}}>
        <MapContainer center={route[0]} zoom={15} style={{ height: "100%", width: "100%" }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <Polyline positions={route} color="blue" />

          <Marker position={route[0]}><Popup>Start</Popup> </Marker> {/* Start marker */}
          <Marker position={route[route.length - 1]}><Popup>Finish</Popup></Marker> {/* End marker */}

          <FitBounds bounds={route} />
        </MapContainer>
      </div>

    </div>

  );
}
