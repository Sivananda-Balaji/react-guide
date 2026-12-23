import { useMemo } from "react";
import MealItem from "./MealItem";
import useHttp from "../hooks/useHttp";
import Error from "./Error";

const Meals = () => {
  const {
    data: availableMeals,
    isLoading,
    error,
  } = useHttp(
    "/api/meals",
    useMemo(() => ({ method: "GET" }), []),
    [],
  );

  if (isLoading) {
    return <p className="center">Loading Meals...</p>;
  }
  if (error) {
    return <Error title="Failed to Fetch Meals" description={error} />;
  }

  return (
    <ul id="meals">
      {availableMeals.map((meal) => (
        <MealItem key={meal.id} meal={meal} />
      ))}
    </ul>
  );
};

export default Meals;
