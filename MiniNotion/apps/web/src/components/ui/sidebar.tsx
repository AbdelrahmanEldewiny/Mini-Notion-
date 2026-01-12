import AddHeader from "./addheader";
import TodoList from "./todolist";
import type { ListItem } from "../../pages/ui";

export default function SideBar(props: {
  lists: ListItem[];
  selectedListId: string | null;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onDelete: (id: string) => void;
  onToggleEdit: (id: string) => void;
  onNameChange: (id: string, val: string) => void;
  onSaveEdit: (id: string) => void;
}) {
  return (
    <div className="basis-1/6 h-screen bg-indigo-900 text-white p-4">
      <AddHeader
        title="Your Lists"
        titleSize="text-2xl"
        iconsize="size-8"
        color="text-white"
        addTask={props.onAdd}
      />

      <ul className="flex flex-col gap-3">
        {props.lists.map((l) => (
          <div
            key={l.id}
            onClick={() => props.onSelect(l.id)}
            className={`rounded-lg ${
              props.selectedListId === l.id ? "bg-indigo-700" : ""
            }`}
          >
            <TodoList
              name={l.name}
              editable={!!l.editing}
              deleted={() => props.onDelete(l.id)}
              edited={() => {
                if (l.editing) props.onSaveEdit(l.id);
                else props.onToggleEdit(l.id);
              }}
              onNameChange={(val) => props.onNameChange(l.id, val)}
            />
          </div>
        ))}
      </ul>
    </div>
  );
}
