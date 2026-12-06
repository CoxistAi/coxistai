import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import type { JsonObject, SwaggerUiOptions } from "swagger-ui-express";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const OPENAPI_SPEC_PATH = path.resolve(
  __dirname,
  "../../docs/openapi.yaml",
);

const rawYaml = fs.readFileSync(OPENAPI_SPEC_PATH, "utf8");

export const openApiSpec = YAML.parse(rawYaml) as JsonObject;

export const swaggerUiOptions: SwaggerUiOptions = {
  explorer: false,
  customSiteTitle: "Coxist AI API Documentation",
  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true,
    docExpansion: "list",
    filter: true,
    tagsSorter: "alpha",
  },
};
