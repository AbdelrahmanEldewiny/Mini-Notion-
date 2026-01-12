import { useEffect, useState } from "react";
import LoginPage from './pages/login';
import RegisterPage from './pages/register';
import Ui from './pages/ui';
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/router";

type List = { id: string; name: string };

export default function App() {
  const [lists, setLists] = useState<List[]>([]);
  const [name, setName] = useState("");

  async function load() {
    const res = await fetch("http://localhost:4000/api/lists");
    const data = await res.json();
    setLists(data);
  }

  async function createList() {
    await fetch("http://localhost:4000/api/lists", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    setName("");
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return <RouterProvider router={router} />;
}
