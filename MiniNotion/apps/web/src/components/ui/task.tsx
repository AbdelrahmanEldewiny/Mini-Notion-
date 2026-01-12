import { useEffect, useRef, useState } from "react";

type TaskProps = {
  name: string;
  checked: boolean;
  editable?: boolean;
  onToggleComplete: () => void;
  onToggleEdit: () => void;
  onTitleChange: (newTitle: string) => void;
  onDelete: () => void;
};

export default function Task(props: TaskProps) {
  const [draft, setDraft] = useState(props.name);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (props.editable) {
      setDraft(props.name);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [props.editable, props.name]);

  function save() {
    props.onTitleChange(draft);
    props.onToggleEdit();
  }

  return (
    <li
      className={`mb-2 flex items-center justify-between p-3 rounded-lg shadow-md
      ${props.checked ? "bg-green-500" : "bg-white"}
      ${props.checked ? "hover:bg-green-300" : "hover:bg-gray-300"}
      transition duration-300`}
    >
      {}
      <div className="flex-1 pr-4">
        {props.editable ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") props.onToggleEdit();
            }}
            onBlur={save}
            className="w-full rounded px-2 py-1 outline-none"
          />
        ) : (
          <p
            className={`select-none ${
              props.checked ? "line-through opacity-80" : ""
            }`}
          >
            {props.name}
          </p>
        )}
      </div>

     
      <div className="flex items-center gap-4">
        <svg
          onClick={props.onToggleComplete}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={`size-6 cursor-pointer ${props.editable ? "hidden" : "block"}`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m4.5 12.75 6 6 9-13.5"
          />
        </svg>

        <svg
          onClick={props.onToggleEdit}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={`size-6 cursor-pointer ${props.editable ? "hidden" : "block"}`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
          />
        </svg>

        <svg
          onClick={props.onDelete}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={`size-6 cursor-pointer ${props.editable ? "hidden" : "block"}`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
          />
        </svg>

        <svg
          onClick={save}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={`size-6 cursor-pointer ${props.editable ? "block" : "hidden"}`}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
          />
        </svg>
      </div>
    </li>
  );
}
