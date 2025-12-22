// Utility functions for encoding/decoding a binary mask for book sharing

export function encodeMaskCompact(mask: number[]): string {
  if (mask.length === 0) return "";
  const bytes = [];
  for (let i = 0; i < mask.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) {
      if (i + j < mask.length) {
        byte |= mask[i + j] << j;
      }
    }
    bytes.push(byte);
  }
  const uint8 = new Uint8Array(bytes);
  let binary = "";
  for (let i = 0; i < uint8.length; i++) {
    binary += String.fromCharCode(uint8[i]);
  }
  return typeof btoa !== "undefined"
    ? btoa(binary)
    : Buffer.from(binary, "binary").toString("base64");
}

export function decodeMaskCompact(encoded: string): number[] {
  if (!encoded) return [];
  let binary: string;
  if (typeof atob !== "undefined") {
    binary = atob(encoded);
  } else {
    binary = Buffer.from(encoded, "base64").toString("binary");
  }
  const mask: number[] = [];
  for (let i = 0; i < binary.length; i++) {
    const byte = binary.charCodeAt(i);
    for (let j = 0; j < 8; j++) {
      mask.push((byte >> j) & 1);
    }
  }
  return mask;
}
