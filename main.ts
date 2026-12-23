import { readFileSync, readdirSync, writeFileSync } from "node:fs";

// Manacher's algorithm: longest palindromic substring length in O(n).
function longestPalindrome(s) {
  const n = s.length;
  if (n === 0) return 0;
  let best = 1;
  // Odd-length palindromes: d1[i] = radius count around center i.
  const d1 = new Int32Array(n);
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(d1[left + right - i], right - i + 1);
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
  }
  // Even-length palindromes: d2[i] = radius around center between i-1, i.
  const d2 = new Int32Array(n);
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(d2[left + right - i + 1], right - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
  }
  return best;
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const lines = readFileSync(inDir + "/" + name, "utf8").split("\n");
if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
const out = lines.map((line) => String(longestPalindrome(line)));
writeFileSync(outDir + "/" + name.slice(0, -2) + "out", out.join("\n") + "\n");
