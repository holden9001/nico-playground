import { AppMenubar } from "./Menubar";
import { SettingsDropdownMenu } from "./SettingsDropdownMenu";

export function TopNavBar() {
  return (
    <header className="bg-background border-b border-border h-12">
      <div className="flex items-center justify-between h-full px-6">
        {/* Left side - Menubar */}
        <div className="flex items-center">
          <AppMenubar />
        </div>
        
        {/* Right side - Settings Dropdown */}
        <div className="flex items-center">
          <SettingsDropdownMenu />
        </div>
      </div>
    </header>
  );
}
