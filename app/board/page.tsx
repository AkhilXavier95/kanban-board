export default function BoardPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-8 md:px-6 md:py-10">
      <h1 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
        Board
      </h1>
      <p className="text-sm text-neutral-600">
        Your kanban columns and cards go here.
      </p>
    </div>
  );
}
