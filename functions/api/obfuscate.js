import JavaScriptObfuscator from "javascript-obfuscator";

const LEVELS = {
  1: { compact: true },

  2: {
    compact: true,
    stringArray: true,
    stringArrayEncoding: ["base64"]
  },

  3: {
    compact: true,
    stringArray: true,
    rotateStringArray: true,
    controlFlowFlattening: true,
    controlFlowFlatteningThreshold: 0.7
  },

  4: {
    compact: true,
    selfDefending: true,
    debugProtection: true,
    stringArray: true,
    stringArrayEncoding: ["base64", "rc4"],
    controlFlowFlattening: true,
    controlFlowFlatteningThreshold: 1,
    deadCodeInjection: true
  }
};

export async function onRequestPost({ request }) {
  const { code, level = 2 } = await request.json();

  const result = JavaScriptObfuscator.obfuscate(
    code,
    LEVELS[level] || LEVELS[2]
  );

  return Response.json({
    result: result.getObfuscatedCode()
  });
}
