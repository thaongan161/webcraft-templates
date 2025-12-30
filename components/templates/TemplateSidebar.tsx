"use client";

import clsx from "clsx";
import { TEMPLATE_TYPES } from "./templateData";

interface Props {
  active: string;
  onChange: (key: string) => void;
}

export default function TemplateSidebar({ active, onChange }: Props) {
  return (
    <aside className="w-full md:w-64 shrink-0 border-r border-white/10">
      <ul className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible px-4 md:px-0">
        {TEMPLATE_TYPES.map((item) => (
          <li key={item.key}>
            <button
              onClick={() => onChange(item.key)}
              className={clsx(
                "w-full text-left px-4 py-3 rounded-lg text-sm transition",
                active === item.key
                  ? "bg-white text-black"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
