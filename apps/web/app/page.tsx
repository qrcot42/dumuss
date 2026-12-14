"use client";

import Link from "next/link";
import { AutoHingeDemo } from "./auto-hinge-demo";

export default function HomePage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Главная страница</h1>
      <p>
        <Link href="/folder-cards">Folder Cards</Link>
      </p>
      <AutoHingeDemo />
    </main>
  );
}