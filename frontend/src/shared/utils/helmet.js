import * as HelmetPackage from "react-helmet-async";

const helmetModule = Reflect.get(HelmetPackage, "default") ?? HelmetPackage;

export const Helmet =
  helmetModule.Helmet ??
  HelmetPackage.Helmet ??
  Reflect.get(helmetModule, "default")?.Helmet;

export const HelmetProvider =
  helmetModule.HelmetProvider ??
  HelmetPackage.HelmetProvider ??
  Reflect.get(helmetModule, "default")?.HelmetProvider;
