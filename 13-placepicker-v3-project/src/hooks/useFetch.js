import { useEffect, useState } from "react";

export const useFetch = (fetchFn) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const responseData = await fetchFn();
        setData(responseData);
      } catch (err) {
        console.log(err);
        setError(err.message || "Something went wrong, try again!");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  return { data, isLoading, error, setData };
};
