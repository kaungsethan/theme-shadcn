import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import useThemeStore from "@/store/useThemeStore"


export default function ThemeSwitch() {
   const {isDark,themeToggle} = useThemeStore();
  return (
    <div className="flex items-center space-x-2">
      <Label htmlFor="mode" className="text-foreground">Light</Label>
      <Switch id="mode" checked={isDark} onCheckedChange={themeToggle}  />
      <Label htmlFor="mode" className="text-foreground">Dark</Label>
    </div>
  )
}