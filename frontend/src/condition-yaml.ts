import { parseDocument, stringify } from "yaml";
import type { Condition } from "./model";

function isCondition(value: unknown): value is Condition {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const node = value as Condition;
  if (typeof node.condition !== "string" || !node.condition.trim()) return false;
  return !["and", "or", "not"].includes(node.condition)
    || (Array.isArray(node.conditions) && node.conditions.every(isCondition));
}

export function stringifyConditionYaml(conditions: Condition[], list: boolean): string {
  return stringify(list ? conditions : conditions[0]);
}

export function parseConditionYaml(source: string, list: boolean): Condition[] | null {
  const document = parseDocument(source);
  const error = document.errors[0] ?? document.warnings[0];
  if (error) throw error;
  // Convert YAML aliases and scalars to the JSON values accepted by Home Assistant.
  const value: unknown = JSON.parse(JSON.stringify(document.toJS(), (_, item: unknown) => {
    if (typeof item === "number" && !Number.isFinite(item)) throw new Error("Numbers must be finite");
    return item;
  }));
  const conditions: unknown = list ? value : [value];
  return Array.isArray(conditions) && conditions.every(isCondition) ? conditions : null;
}
