import { useEffect, useState } from "react";
import Places from "./Places.jsx";
import ErrorMessage from "./ErrorMessage.jsx";
import { fetchAvailablePlaces } from "../https.js";

export default function AvailablePlaces({ onSelectPlace }) {
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        setIsLoading(true);
        const places = await fetchAvailablePlaces();
        setAvailablePlaces(places);
      } catch (err) {
        console.log(err);
        setError(err.message || "Something went wrong, try again!");
      } finally {
        setIsLoading(false);
      }
    };
    fetchPlaces();
  }, []);
  if (error) {
    return <ErrorMessage title="An Error Occured!" message={error} />;
  }
  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={isLoading}
      loadingText="Loading Places..."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
