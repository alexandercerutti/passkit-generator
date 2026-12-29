// @ts-check
import { describe, expect, it } from "@jest/globals";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { nodeFileTrace } from "@vercel/nft";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

/**
 * Next.js uses @vercel/nft to find out the files needed by a route.
 * `lib` is outside of node_modules here, so nft treats it like
 * the code of an app, as it happens once it gets bundled.
 *
 * @see https://github.com/alexandercerutti/passkit-generator/issues/248
 */

describe("NFT Bundling", () => {
	it.each(["esm", "cjs"])(
		"should not make nft trace the whole project (%s)",
		async (format) => {
			const { fileList } = await nodeFileTrace(
				[path.join(ROOT, "lib", format, "index.js")],
				{ base: ROOT, processCwd: ROOT },
			);

			const unrelatedFiles = Array.from(fileList).filter(
				(file) => !/^(lib|node_modules|package\.json)/.test(file),
			);

			expect(fileList.size).toBeGreaterThan(0);
			expect(unrelatedFiles).toEqual([]);
		},
	);
});
