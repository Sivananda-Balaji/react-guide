import { useCallback, useEffect, useState } from "react";
import { sendHttpRequest } from "../api/api";

const useHttp = (endPoint, config, initialValue) => {
  const [data, setData] = useState(initialValue);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const sendRequest = useCallback(
    async (bodyContent) => {
      try {
        setIsLoading(true);
        const responseData = await sendHttpRequest(endPoint, {
          ...config,
          body: bodyContent,
        });
        setData(responseData);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    },
    [endPoint, config],
  );
  useEffect(() => {
    if (config.method === "GET") {
      sendRequest();
    }
  }, [config, sendRequest]);
  const clearData = () => {
    setData(initialValue);
  };
  return {
    data,
    isLoading,
    error,
    sendRequest,
    clearData,
  };
};

export default useHttp;
