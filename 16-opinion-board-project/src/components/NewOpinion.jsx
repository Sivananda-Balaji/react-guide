import { use } from "react";
import { useActionState } from "react";
import { OpinionsContext } from "../store/opinions-context";
import Submit from "./Submit";

export function NewOpinion() {
  const { addOpinion } = use(OpinionsContext);
  const newOpinionAction = async (_, formData) => {
    const userName = formData.get("userName");
    const title = formData.get("title");
    const body = formData.get("body");

    const errors = [];
    if (userName.length === 0) {
      errors.push("please enter your name.");
    }
    if (title.length === 0) {
      errors.push("please enter title.");
    } else if (title.length < 5) {
      errors.push("The title should atleast 5 characters.");
    }
    if (body.length === 0) {
      errors.push("please enter your opinion.");
    } else if (body.length < 10 || body.length > 3000) {
      errors.push("The opinion between 10 nand 3000 characters");
    }
    if (errors.length > 0) {
      return {
        errors,
        userValues: {
          userName,
          title,
          body,
        },
      };
    }
    console.log(userName, title, body);

    await addOpinion({ userName, title, body });

    return { errors: null };
  };
  const [formState, formAction, pending] = useActionState(newOpinionAction, {
    errors: null,
  });
  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>
      {formState.errors && (
        <ul className="errors">
          {formState.errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
      <form action={formAction}>
        <div className="control-row">
          <p className="control">
            <label htmlFor="userName">Your Name</label>
            <input
              type="text"
              id="userName"
              name="userName"
              defaultValue={formState?.userValues?.userName}
            />
          </p>

          <p className="control">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              defaultValue={formState?.userValues?.title}
            />
          </p>
        </div>
        <p className="control">
          <label htmlFor="body">Your Opinion</label>
          <textarea
            id="body"
            name="body"
            rows={5}
            defaultValue={formState?.userValues?.body}
          ></textarea>
        </p>

        <Submit />
      </form>
    </div>
  );
}
