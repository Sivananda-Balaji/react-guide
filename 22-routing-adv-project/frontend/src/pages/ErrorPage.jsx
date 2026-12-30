import { useRouteError } from "react-router-dom";
import PageContent from "../components/PageContent";
import MainNavigation from "../components/MainNavigation";

const ErrorPage = () => {
  const errors = useRouteError();
  let title = "An Error Occurred!";
  let message = "Something went wrong!";

  if (errors.status === 500) {
    message = JSON.stringify(errors.data).message;
  }

  if (errors.status === 404) {
    title = "Not Found!";
    message = "Could not find this page!";
  }

  return (
    <>
      <MainNavigation />
      <PageContent title={title}>
        <p>{message}</p>
      </PageContent>
    </>
  );
};

export default ErrorPage;
