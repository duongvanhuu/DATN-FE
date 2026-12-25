import type { Role } from "@/lib/api-types";

type Props = { roles: Role[]; value: number[]; onChange: (roleIds: number[]) => void; error?: string };

export function RolePicker({ roles, value, onChange, error }: Props) {
  return (
    <fieldset>
      <legend className="mb-1.5 font-medium">Vai trò</legend>
      <div className="flex flex-col gap-2">
        {roles.map((role) => (
          <label key={role.id} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={value.includes(role.id)}
              onChange={(e) => onChange(e.target.checked ? [...value, role.id] : value.filter((id) => id !== role.id))}
              className="size-4 accent-primary"
            />
            {role.name}
          </label>
        ))}
      </div>
      {error && <p className="mt-1 text-[13px] text-buy">{error}</p>}
    </fieldset>
  );
}
