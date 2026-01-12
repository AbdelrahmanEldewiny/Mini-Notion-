import { useEffect, useState } from "react";
import SideBar from "../components/ui/sidebar";
import MainSide from "../components/ui/mainside";
import { apiFetch } from "../lib/api";

export type ListItem = { id: string; name: string; editing?: boolean };

export default function Ui() {
  const [lists, setLists] = useState<ListItem[]>([]);
  const [selectedListId, setSelectedListId] = useState<string | null>(null);
  const selectedList = lists.find((l) => l.id === selectedListId) ?? null;

  async function loadLists() {
    const data = await apiFetch<ListItem[]>("/api/lists");
    setLists(data.map((l) => ({ ...l, editing: false })));
    if (!selectedListId && data.length) setSelectedListId(data[0].id);
  }

  useEffect(() => {
    loadLists().catch(console.error);

  }, []);

  async function addList() {
    const created = await apiFetch<ListItem>("/api/lists", {
      method: "POST",
      body: JSON.stringify({ name: "New List" }),
    });

    setLists((prev) => [{ ...created, editing: true }, ...prev.map((l) => ({ ...l, editing: false }))]);
    setSelectedListId(created.id);
  }

  function toggleEditList(id: string) {
    setLists((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, editing: !l.editing } : { ...l, editing: false }
      )
    );
  }

  function changeListNameLocal(id: string, name: string) {
    setLists((prev) => prev.map((l) => (l.id === id ? { ...l, name } : l)));
  }

  async function saveListName(id: string) {
    const current = lists.find((l) => l.id === id);
    if (!current) return;

    const cleaned = current.name.trim();
    if (!cleaned) {

      await loadLists();
      return;
    }

    const updated = await apiFetch<ListItem>(`/api/lists/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ name: cleaned }),
    });

    setLists((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, name: updated.name, editing: false } : l
      )
    );
  }

  async function deleteList(id: string) {
    await apiFetch<{ ok: true }>(`/api/lists/${id}`, { method: "DELETE" });

    setLists((prev) => prev.filter((l) => l.id !== id));

    if (selectedListId === id) {
      const remaining = lists.filter((l) => l.id !== id);
      setSelectedListId(remaining[0]?.id ?? null);
    }
  }

  return (
    <div className="flex">
      <SideBar
        lists={lists}
        selectedListId={selectedListId}
        onSelect={setSelectedListId}
        onAdd={addList}
        onDelete={deleteList}
        onToggleEdit={toggleEditList}
        onNameChange={changeListNameLocal}
        onSaveEdit={saveListName}
      />
      <MainSide selectedList={selectedList} />
    </div>
  );
}
