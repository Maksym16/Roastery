export default function NoResults({ message = "No coffees match these filters." }: { message?: string }) {
  return (
    <div className="flex w-full flex-col items-center justify-center rounded-panel border border-dashed border-line/20 px-6 py-16 text-center">
      <p className="font-display text-2xl">Nothing brewing here.</p>
      <p className="mt-2 text-sm text-muted">{message}</p>
    </div>
  );
}
