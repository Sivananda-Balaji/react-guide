import { useRef, useState, useCallback, useEffect } from "react";

import Places from "./components/Places.jsx";
import Modal from "./components/Modal.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import logoImg from "./assets/logo.png";
import AvailablePlaces from "./components/AvailablePlaces.jsx";
import { getUserPlaces, updateUserPlaces } from "./https.js";
import ErrorMessage from "./components/ErrorMessage.jsx";

function App() {
  const selectedPlace = useRef();

  const [userPlaces, setUserPlaces] = useState([]);

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [errorUpdatingPlaces, setErrorUpdatingPlaces] = useState("");
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [errorLoadingPlaces, setErrorLoadingPlaces] = useState("");

  useEffect(() => {
    const fetchUserPlaces = async () => {
      try {
        setIsPageLoading(true);
        const userSelectedPlaces = await getUserPlaces();
        setUserPlaces(userSelectedPlaces);
      } catch (err) {
        setErrorLoadingPlaces(err.message || "Something went wrong!");
      } finally {
        setIsPageLoading(false);
      }
    };
    fetchUserPlaces();
  }, []);

  function handleStartRemovePlace(place) {
    setModalIsOpen(true);
    selectedPlace.current = place;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  async function handleSelectPlace(selectedPlace) {
    setUserPlaces((prevPickedPlaces) => {
      if (!prevPickedPlaces) {
        prevPickedPlaces = [];
      }
      if (prevPickedPlaces.some((place) => place.id === selectedPlace.id)) {
        return prevPickedPlaces;
      }
      return [selectedPlace, ...prevPickedPlaces];
    });
    try {
      const response = await updateUserPlaces([...userPlaces, selectedPlace]);
      console.log(response);
    } catch (err) {
      console.log(err);
      setUserPlaces(userPlaces);
      setErrorUpdatingPlaces(err.message);
    }
  }

  const handleRemovePlace = useCallback(
    async function handleRemovePlace() {
      setUserPlaces((prevPickedPlaces) =>
        prevPickedPlaces.filter(
          (place) => place.id !== selectedPlace.current.id,
        ),
      );

      try {
        const response = await updateUserPlaces(
          userPlaces.filter((place) => place.id !== selectedPlace.current.id),
        );
        console.log(response);
      } catch (err) {
        console.log(err);
        setErrorUpdatingPlaces(err.message);
        setUserPlaces(userPlaces);
      }

      setModalIsOpen(false);
    },
    [userPlaces],
  );

  const handleError = () => {
    setErrorUpdatingPlaces("");
  };

  return (
    <>
      {errorUpdatingPlaces && (
        <Modal open={errorUpdatingPlaces} onClose={handleError}>
          <ErrorMessage
            title="An Error Occurred!"
            message={errorUpdatingPlaces}
            onConfirm={handleError}
          />
        </Modal>
      )}
      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        {!isPageLoading && errorLoadingPlaces && (
          <ErrorMessage
            title="An Error Occurred!"
            message={errorLoadingPlaces}
          />
        )}
        {!isPageLoading && !errorLoadingPlaces && (
          <Places
            title="I'd like to visit ..."
            fallbackText="Select the places you would like to visit below."
            places={userPlaces}
            onSelectPlace={handleStartRemovePlace}
            isLoading={isPageLoading}
            loadingText="Loading User Selected Places..."
          />
        )}

        <AvailablePlaces onSelectPlace={handleSelectPlace} />
      </main>
    </>
  );
}

export default App;
