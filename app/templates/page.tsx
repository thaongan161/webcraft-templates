"use client";

import { useState } from "react";
import TemplateSidebar from "@/components/templates/TemplateSidebar";
import TemplateGrid from "@/components/templates/TemplateGrid";

export default function TemplatesPage() {
  const [activeType, setActiveType] = useState("company");

  return (
    <main className="min-h-screen bg-black text-white pt-28">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl font-semibold mb-10">
          Website Templates
        </h1>

        <div className="flex flex-col md:flex-row gap-8">
          <TemplateSidebar
            active={activeType}
            onChange={setActiveType}
          />

          <section className="flex-1">
            <TemplateGrid type={activeType} />
          </section>
        </div>
      </div>
    </main>
  );
}
