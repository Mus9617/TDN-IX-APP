import { RoleCard } from "@/components/role-card";
import { SectionHeading } from "@/components/section-heading";
import { roles } from "@/data/site";

export default function RolesPage() {
  return (
    <section className="section-pad pt-36">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Roles"
          title="Economia social de Banov"
          description="Roles premium y oficios con presencia narrativa. Las tarjetas son expandibles y los datos se editan en un unico archivo."
        />
        <div className="grid gap-5">
          {roles.map((role) => <RoleCard key={role.name} {...role} />)}
        </div>
      </div>
    </section>
  );
}
