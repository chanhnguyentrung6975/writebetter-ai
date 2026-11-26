import { afterEach, expect, it, vi } from "vitest"
import { POST } from "./route"

function request(sentence: string) {
  return new Request("http://localhost/api/review-sentence", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sentence })
  })
}
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })
it("sends the sentence to Gemini with server credentials and decodes its structured response", async () => {
  vi.stubEnv("GEMINI_API_KEY", "test-only")
  const provider = vi.fn().mockResolvedValue(Response.json({ candidates: [{ finishReason: "STOP", content: { parts: [{ text: JSON.stringify({ sentence: "She is ready." }) }] } }] }))
  vi.stubGlobal("fetch", provider)
  expect(await (await POST(request("She are ready."))).json()).toEqual({ replacement: "She is ready." })
  const [url, options] = provider.mock.calls[0]
  expect(url).toContain("gemini-3.1-flash-lite:generateContent")
  expect(options.headers["x-goog-api-key"]).toBe("test-only")
  expect(JSON.parse(options.body).contents[0].parts[0].text).toContain("She are ready.")
})
it("surfaces quota exhaustion and rejects incomplete output", async () => {
  vi.stubEnv("GEMINI_API_KEY", "test-only")
  vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(new Response(null, { status: 429 })).mockResolvedValueOnce(Response.json({ candidates: [] })))
  expect((await POST(request("Hello."))).status).toBe(429)
  expect((await POST(request("Hello."))).status).toBe(502)
})
it("validates input before contacting the provider", async () => {
  vi.stubEnv("GEMINI_API_KEY", "test-only")
  const provider = vi.fn()
  vi.stubGlobal("fetch", provider)
  expect((await POST(request("a".repeat(2401)))).status).toBe(400)
  expect(provider).not.toHaveBeenCalled()
})
