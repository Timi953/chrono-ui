import { DarkModeToggle } from "./dark-mode-toggle";
import { TypographySwitcher } from "./typography-switcher";
import { Separator } from "./ui/separator";

export default function Footer() {
  return (
    <div className="space-y-4 px-5 pb-5 typo-body text-xs md:text-sm">
      <Separator />
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="flex items-center gap-3">
          <TypographySwitcher />
          <DarkModeToggle />
        </div>
      </div>
    </div>
  );
}
