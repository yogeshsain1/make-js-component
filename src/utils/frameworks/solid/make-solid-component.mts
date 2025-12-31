import * as fs from "fs";
import path from "path";
import { configs } from "../../configs.cts";
import { checkFileExists } from "../../utils.mts";

export function makeSolidComponent(filePathDestination: string, component: string, componentName: string) {
  const componentContent = component.replaceAll("ComponentName", componentName);
  checkFileExists(filePathDestination, componentContent);
}
