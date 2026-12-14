import { useRef } from "react";
import Input from "./Input";
import Modal from "./Modal";

const NewProject = ({ onSaveProject, onCancelProject }) => {
  const titleRef = useRef();
  const descriptionRef = useRef();
  const dueDateRef = useRef();
  const modalRef = useRef();
  const handleSave = () => {
    const title = titleRef.current.value;
    const description = descriptionRef.current.value;
    const dueDate = dueDateRef.current.value;
    if (
      title.trim() === "" ||
      description.trim() === "" ||
      dueDate.trim() === ""
    ) {
      modalRef.current.open();
      return;
    }
    onSaveProject({
      title,
      description,
      dueDate,
    });
  };
  return (
    <>
      <Modal modalRef={modalRef} buttonCaption="Close">
        <h2 className="my-4 text-xl font-bold text-stone-700">Invalid Input</h2>
        <p className="text-stone-600 mb-4">
          Oops... looks like you forgot to enter value.
        </p>
        <p className="text-stone-600 mb-4">
          Please make sure you provide a valid value for every input field.
        </p>
      </Modal>
      <div className="w-[35rem] mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button
              className="text-stone-800 hover:text-stone-950"
              onClick={onCancelProject}
            >
              Cancel
            </button>
          </li>
          <li>
            <button
              className="bg-stone-800 text-stone-50 hover:bg-stone-950 px-6 py-2 rounded-md"
              onClick={handleSave}
            >
              Save
            </button>
          </li>
        </menu>
        <div>
          <Input name="Title" isTextarea={false} type="text" ref={titleRef} />
          <Input name="Description" isTextarea={true} ref={descriptionRef} />
          <Input
            name="Due Date"
            isTextarea={false}
            type="date"
            ref={dueDateRef}
          />
        </div>
      </div>
    </>
  );
};

export default NewProject;
