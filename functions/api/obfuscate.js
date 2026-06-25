import JavaScriptObfuscator from "javascript-obfuscator";

const LEVELS = {
  1: { compact: true },
  2: { compact: true, stringArray: true, stringArrayEncoding: ["base64"] },
  3: { compact: true, stringArray: true, controlFlowFlattening: true },
  4: { compact: true, selfDefending: true, stringArrayEncoding: ["base64", "rc4"] }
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
