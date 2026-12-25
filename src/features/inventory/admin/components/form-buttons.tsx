import { Button } from "@/components/ui/button";

export function FormButtons({ label, isSubmitting, onCancel }: { label: string; isSubmitting: boolean; onCancel?: () => void }) {
  return (
    <div className="flex gap-2">
      <Button type="submit" disabled={isSubmitting}>
        {label}
      </Button>
      {onCancel && (
        <Button variant="plain" onClick={onCancel}>
          Thôi
        </Button>
      )}
    </div>
  );
}
