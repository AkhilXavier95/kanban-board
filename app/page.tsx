import { AntDesignShowcase } from "@/components/AntDesignShowcase";
import { HomeIcon, PencilIcon, SearchIcon, UserIcon } from "@/components/Icons";
import { SWATCH_CLASSES } from "@/constant/global";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-6 py-12">
        <header className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            Design system
          </p>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Tokens & components
          </h1>
          <p className="max-w-2xl text-base text-neutral-600 dark:text-neutral-400">
            Tailwind v4 theme: primary, secondary, tertiary, and neutral scales;
            Manrope for headlines and Inter for body and labels.
          </p>
        </header>

        <section className="space-y-4" aria-labelledby="colors-heading">
          <h2
            id="colors-heading"
            className="font-heading text-xl font-semibold text-foreground"
          >
            Color palette
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                { name: "Primary", token: "primary" as const },
                { name: "Secondary", token: "secondary" as const },
                { name: "Tertiary", token: "tertiary" as const },
                { name: "Neutral", token: "neutral" as const },
              ] as const
            ).map(({ name, token }) => (
              <div
                key={token}
                className="rounded-lg border border-border bg-surface p-4 shadow-sm"
              >
                <p className="font-label text-sm font-medium text-foreground">
                  {name}
                </p>
                <div className="mt-3 flex gap-1">
                  {SWATCH_CLASSES[token].map((swatchClass) => (
                    <div
                      key={swatchClass}
                      title={swatchClass.replace("bg-", "")}
                      className={`h-10 flex-1 rounded-sm first:rounded-l-md last:rounded-r-md ${swatchClass}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4" aria-labelledby="type-heading">
          <h2
            id="type-heading"
            className="font-heading text-xl font-semibold text-foreground"
          >
            Typography
          </h2>
          <div className="grid gap-4 rounded-lg border border-border bg-surface p-6 shadow-sm md:grid-cols-3">
            <div>
              <p className="font-label text-xs font-medium uppercase tracking-wider text-neutral-500">
                Headline
              </p>
              <p className="mt-2 font-heading text-2xl font-semibold text-foreground">
                Manrope
              </p>
            </div>
            <div>
              <p className="font-label text-xs font-medium uppercase tracking-wider text-neutral-500">
                Body
              </p>
              <p className="mt-2 text-base text-neutral-700 dark:text-neutral-300">
                Inter — comfortable reading size for UI copy and longer
                paragraphs.
              </p>
            </div>
            <div>
              <p className="font-label text-xs font-medium uppercase tracking-wider text-neutral-500">
                Label
              </p>
              <p className="mt-2 font-label text-sm font-medium text-neutral-800 dark:text-neutral-200">
                Inter — medium weight for labels and metadata.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4" aria-labelledby="ui-heading">
          <h2
            id="ui-heading"
            className="font-heading text-xl font-semibold text-foreground"
          >
            UI components
          </h2>
          <div className="grid gap-8 rounded-lg border border-border bg-surface p-6 shadow-sm lg:grid-cols-2">
            <div className="space-y-3">
              <p className="font-label text-xs font-medium uppercase tracking-wider text-neutral-500">
                Buttons
              </p>
              <div className="flex flex-wrap gap-2">
                <button type="button" className="ds-btn ds-btn-primary">
                  Primary
                </button>
                <button type="button" className="ds-btn ds-btn-secondary">
                  Secondary
                </button>
                <button type="button" className="ds-btn ds-btn-inverted">
                  Inverted
                </button>
                <button type="button" className="ds-btn ds-btn-outlined">
                  Outlined
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-label text-xs font-medium uppercase tracking-wider text-neutral-500">
                Search input
              </p>
              <label className="ds-input">
                <SearchIcon className="size-4 shrink-0 text-neutral-400" />
                <input
                  type="search"
                  placeholder="Search"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                  aria-label="Search"
                />
              </label>
            </div>

            <div className="space-y-3 lg:col-span-2">
              <p className="font-label text-xs font-medium uppercase tracking-wider text-neutral-500">
                Indicators
              </p>
              <div className="space-y-2">
                <div className="ds-progress-track">
                  <div
                    className="ds-progress-fill w-[72%] bg-primary-500"
                    role="progressbar"
                    aria-valuenow={72}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  />
                </div>
                <div className="ds-progress-track">
                  <div
                    className="ds-progress-fill w-[48%] bg-secondary-500"
                    role="progressbar"
                    aria-valuenow={48}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  />
                </div>
                <div className="ds-progress-track">
                  <div
                    className="ds-progress-fill w-[90%] bg-tertiary-500"
                    role="progressbar"
                    aria-valuenow={90}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-label text-xs font-medium uppercase tracking-wider text-neutral-500">
                Navigation
              </p>
              <nav className="ds-nav-pill" aria-label="Sample navigation">
                <span
                  className="ds-nav-item ds-nav-item-active"
                  aria-current="page"
                >
                  <HomeIcon className="size-4" />
                </span>
                <button
                  type="button"
                  className="ds-nav-item"
                  aria-label="Search"
                >
                  <SearchIcon className="size-4" />
                </button>
                <button
                  type="button"
                  className="ds-nav-item"
                  aria-label="Profile"
                >
                  <UserIcon className="size-4" />
                </button>
              </nav>
            </div>

            <div className="space-y-3">
              <p className="font-label text-xs font-medium uppercase tracking-wider text-neutral-500">
                Icon & action buttons
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="ds-icon-btn rounded-md bg-tertiary-500 text-white hover:bg-tertiary-600"
                  aria-label="Edit"
                >
                  <PencilIcon className="size-4" />
                </button>
                <button
                  type="button"
                  className="ds-btn ds-btn-primary rounded-md px-3"
                >
                  <PencilIcon className="size-4" />
                  Label
                </button>
                <button
                  type="button"
                  className="ds-icon-btn bg-primary-500 text-white hover:bg-primary-600"
                  aria-label="Magic"
                >
                  <span className="text-xs font-bold">✦</span>
                </button>
                <button
                  type="button"
                  className="ds-icon-btn bg-secondary-500 text-white hover:bg-secondary-600"
                  aria-label="Shapes"
                >
                  <span className="text-xs font-bold">◇</span>
                </button>
                <button
                  type="button"
                  className="ds-icon-btn bg-tertiary-500 text-white hover:bg-tertiary-600"
                  aria-label="Tag"
                >
                  <span className="text-xs font-bold">⌖</span>
                </button>
                <button
                  type="button"
                  className="ds-icon-btn bg-red-600 text-white hover:bg-red-700"
                  aria-label="Delete"
                >
                  <span className="text-xs font-bold">⌫</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <AntDesignShowcase />
      </main>
    </div>
  );
}
