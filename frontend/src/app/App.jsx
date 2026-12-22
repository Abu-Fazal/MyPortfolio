import React from "react";
import { AppProviders } from "./providers/AppProviders.jsx";
import { AppRouter } from "./router/index.jsx";
import { CustomCursor } from "../design-system/organisms/CustomCursor.jsx";

export default function App() {
  return (
    <AppProviders>
      <CustomCursor />
      <AppRouter />
    </AppProviders>
  );
}
