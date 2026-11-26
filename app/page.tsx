import LocalWritingPage from "./local-writing-page"
import SentenceWritingPage from "./sentence-writing-page"

export const dynamic = "force-dynamic"

export default function WritingPage() {
  return process.env.GEMINI_API_KEY?.trim() ? <SentenceWritingPage /> : <LocalWritingPage />
}
