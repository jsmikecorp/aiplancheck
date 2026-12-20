import type { z } from 'zod';
import toolsRaw from '../data/tools.json';
import discountsRaw from '../data/discounts.json';
import fxRaw from '../data/fx.json';
import { ToolsFileSchema, type Tool } from '../schemas/tool';
import { DiscountsFileSchema, type Discount } from '../schemas/discount';
import { FxSchema, type FxData } from '../schemas/fx';

export interface DataIssueDetail {
  path: string;
  message: string;
}

export class DataValidationError extends Error {
  public readonly filePath: string;
  public readonly issues: readonly DataIssueDetail[];

  constructor(filePath: string, issues: DataIssueDetail[]) {
    const details = issues
      .map((issue) => `  - ${issue.path}: ${issue.message}`)
      .join('\n');
    super(`[SSOT Schema Validation Failed] File: ${filePath}\n${details}`);
    this.name = 'DataValidationError';
    this.filePath = filePath;
    this.issues = issues;
  }
}

function formatPath(segments: ReadonlyArray<PropertyKey>): string {
  if (segments.length === 0) {
    return '<root>';
  }
  return segments.reduce<string>((acc, segment) => {
    if (typeof segment === 'number') {
      return `${acc}[${segment}]`;
    }
    const key = String(segment);
    return acc.length === 0 ? key : `${acc}.${key}`;
  }, '');
}

function mapZodIssues(error: z.ZodError): DataIssueDetail[] {
  return error.issues.map((issue) => ({
    path: formatPath(issue.path),
    message: issue.message,
  }));
}

export function parseToolsData(
  raw: unknown,
  filePath = 'src/data/tools.json',
): Tool[] {
  const result = ToolsFileSchema.safeParse(raw);
  if (!result.success) {
    throw new DataValidationError(filePath, mapZodIssues(result.error));
  }
  return result.data;
}

export function parseDiscountsData(
  raw: unknown,
  validToolSlugs?: ReadonlySet<string>,
  filePath = 'src/data/discounts.json',
): Discount[] {
  const result = DiscountsFileSchema.safeParse(raw);
  if (!result.success) {
    throw new DataValidationError(filePath, mapZodIssues(result.error));
  }

  if (validToolSlugs) {
    const crossRefIssues: DataIssueDetail[] = [];
    result.data.forEach((discount, idx) => {
      if (!validToolSlugs.has(discount.tool_slug)) {
        crossRefIssues.push({
          path: `[${idx}].tool_slug`,
          message: `Unknown tool_slug "${discount.tool_slug}" — not found in src/data/tools.json`,
        });
      }
    });
    if (crossRefIssues.length > 0) {
      throw new DataValidationError(filePath, crossRefIssues);
    }
  }

  return result.data;
}

export function parseFxData(raw: unknown, filePath = 'src/data/fx.json'): FxData {
  const result = FxSchema.safeParse(raw);
  if (!result.success) {
    throw new DataValidationError(filePath, mapZodIssues(result.error));
  }
  return result.data;
}

export interface AllSsotData {
  tools: Tool[];
  discounts: Discount[];
  fx: FxData;
}

let cachedData: AllSsotData | null = null;

export function loadAllData(): AllSsotData {
  if (cachedData) {
    return cachedData;
  }

  try {
    const tools = parseToolsData(toolsRaw, 'src/data/tools.json');
    const validToolSlugs = new Set(tools.map((tool) => tool.slug));
    const discounts = parseDiscountsData(
      discountsRaw,
      validToolSlugs,
      'src/data/discounts.json',
    );
    const fx = parseFxData(fxRaw, 'src/data/fx.json');

    cachedData = { tools, discounts, fx };
    return cachedData;
  } catch (err) {
    if (err instanceof DataValidationError) {
      console.error(err.message);
    }
    throw err;
  }
}

export function getTools(): Tool[] {
  return loadAllData().tools;
}

export function getDiscounts(): Discount[] {
  return loadAllData().discounts;
}

export function getFx(): FxData {
  return loadAllData().fx;
}
