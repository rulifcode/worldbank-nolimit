import { useEffect, useMemo, useState } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import Layout from "./components/layout/Layout";
import SplashScreen from "./components/layout/SplashScreen";
import Dashboard from "./pages/Dashboard";
import { createAppTheme } from "./theme/appTheme";

function getInitialMode() {
  const savedMode = window.localStorage.getItem("color-mode");

  if (savedMode === "dark" || savedMode === "light") return savedMode;

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function App() {
  const [mode, setMode] = useState(getInitialMode);
  const [showSplash, setShowSplash] = useState(true);
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  useEffect(() => {
    window.localStorage.setItem("color-mode", mode);
  }, [mode]);

  useEffect(() => {
    const splashTimer = window.setTimeout(() => {
      setShowSplash(false);
    }, 1100);

    return () => window.clearTimeout(splashTimer);
  }, []);

  const handleToggleColorMode = () => {
    setMode((currentMode) => (currentMode === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {showSplash && <SplashScreen />}
      <Layout mode={mode} onToggleColorMode={handleToggleColorMode}>
        <Dashboard />
      </Layout>
    </ThemeProvider>
  );
}
