import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const [name] = readdirSync("/input");
writeFileSync("/output/" + name.replace(".in", ".out"), readFileSync("/input/" + name, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
