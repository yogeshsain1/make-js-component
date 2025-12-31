import * as fs from "fs";
import path from "path";
import { configs } from "../../configs.cjs";
import { checkFileExists } from "../../utils.mjs";

export function makeSolidComponent(filePathDestination, component, componentName) {
  const componentContent = component.replaceAll("ComponentName", componentName);
  checkFileExists(filePathDestination, componentContent);
}
