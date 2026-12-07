import { mkdir, readFile, writeFile } from "fs/promises";

const openapi = JSON.parse(
  await readFile(new URL("../openapi.json", import.meta.url), "utf-8")
);

const targetDirectory = "src/lib/spotify/model";

async function generateSpotifyClient() {
  console.log("\nLaunched generate-spotify-client script");
  console.log('Generating Spotify client from OpenApi spec file...\n')
  await mkdir(targetDirectory, { recursive: true }); // Generate target directory

  const schemas = openapi.components.schemas;
  const typesToGenerate = Object.keys(schemas);

  for (const typeName of typesToGenerate) {
    const typeSchema = schemas[typeName];
    generateType(typeName, typeSchema);
  }
}

function generateType(typeName, typeSchema) {  
  console.log(`Generating type ${typeName}...`);

  const generatedCode = getGeneratedCode(typeName, typeSchema);

  writeFile(`${targetDirectory}/${typeName}.ts`, generatedCode);
}

function getGeneratedCode(typeName, typeSchema) {
  const imports = new Set();

  const generatedType = getGeneratedType(typeSchema, imports);

  const importCode = [...imports]
    .map(importName => `import type { ${importName} } from "./${importName}";`)
    .join("\n");

  let printedText = "";

  if (importCode) {
    printedText += importCode;
    printedText += '\n\n';
  }

  return printedText + `export type ${typeName} = ${generatedType};`;
}

function getGeneratedType(typeSchema, imports) {
  if (typeSchema.$ref) {
    const componentName = typeSchema.$ref.split("/").pop();

    imports.add(componentName);

    return componentName;
  }

  if (typeSchema.allOf) {
    const types = typeSchema.allOf.map(schema =>
      getGeneratedType(schema, imports)
    );
  
    return `(${types.join(" & ")})`;
  }

  if (typeSchema.oneOf) {
    const types = typeSchema.oneOf.map(schema =>
      getGeneratedType(schema, imports)
    );
    
    // Utiliser des paranthèses protège au cas-où on a un array
    // Elles peuvent être inutiles mais ne changent pas le fonctionnement
    // Pex : currently_playing?: (TrackObject | EpisodeObject);
    return `(${types.join(" | ")})`;
  }

  if (typeSchema.enum) {
    return typeSchema.enum
      .map(value => JSON.stringify(value))
      .join(" | ");
  }

  const schemaType = typeSchema.type;

  // TO DO: Generate typescript code from schema
  switch (schemaType) {
    case "number": return "number";
    case "integer": return "number";
    case "string": return "string";
    case "boolean": return "boolean";
    case "array":
      let elementType = getGeneratedType(typeSchema.items, imports);
      return `${elementType}[]`
    case "object":
      if (!typeSchema.properties) {
        return "{}"
      }

      let properties = "{\n"

      for (const [name, value] of Object.entries(typeSchema.properties)) {
        let propertyType = getGeneratedType(value, imports);

        if (!typeSchema.required || !typeSchema.required.includes(name)) {
          properties += `    ${name}?: ${propertyType};\n`;
        } else {
          properties += `    ${name}: ${propertyType};\n`;
        }
      }

      properties += "}";

      return properties;
    default:
      return "";
  }
}

generateSpotifyClient();