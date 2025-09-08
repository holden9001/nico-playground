import { ThemeProvider } from "@/components/theme-provider"
import { ModeToggle } from "./components/modme-toggle"
import { AppLayout } from "./layout/AppLayout"


function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <AppLayout>
        <ModeToggle />
      </AppLayout>
    </ThemeProvider>
  )
}

export default App