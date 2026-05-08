import { Card } from "@/components/ui/card";
import { MediaVisual } from "@/components/media-visual";

type StaffCardProps = {
  name: string;
  role: string;
  image: string;
  tag: string;
};

export function StaffCard({ name, role, image, tag }: StaffCardProps) {
  return (
    <Card className="group overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-toxic">
      <MediaVisual id={image} className="min-h-56 rounded-none border-0" showLabel={false} />
      <div className="p-5">
        <p className="font-display text-xs uppercase tracking-[0.24em] text-toxic">{role}</p>
        <h3 className="mt-2 font-display text-2xl font-black uppercase tracking-[0.08em] text-white">{name}</h3>
        <p className="mt-3 border-l border-reactor/30 bg-black/20 py-2 pl-3 text-sm uppercase tracking-[0.14em] text-steel">{tag}</p>
      </div>
    </Card>
  );
}
