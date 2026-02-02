import Nav from "./Nav";
import ThemeSwitch from "./ThemeSwitch";

export default function Header() {
  return (
    <header className="fixed left-0 top-0  w-full border-b p-4 z-100 bg-background/90 backdrop-blur-sm flex justify-between items-center">
      <div className="flex items-center gap-5">
        <h1 className="text-foreground text-2xl font-bold">MMS IT</h1>
        {/* <Nav /> */}
      </div>
      <ThemeSwitch />
    </header>
  );
}
