import Link from "next/link";

interface Props {
  title: string;
  image: string;
  demoUrl: string;
}

export default function TemplateCard({ title, image, demoUrl }: Props) {
  return (
    <div className="group relative rounded-xl overflow-hidden bg-white/5 border border-white/10">
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover
                     group-hover:scale-105 transition duration-500"
        />
      </div>

      <div className="p-4">
        <h3 className="text-sm font-medium">{title}</h3>

        <div className="mt-3 flex gap-3 opacity-0 group-hover:opacity-100 transition">
          <Link
            href="/contact"
            className="text-xs text-black bg-white px-3 py-1 rounded"
          >
            Liên hệ
          </Link>

          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white border border-white/30 px-3 py-1 rounded hover:bg-white/10 transition"
          >
            Xem demo
          </a>
        </div>
      </div>
    </div>
  );
}
