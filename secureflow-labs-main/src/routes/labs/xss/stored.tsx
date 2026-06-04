import React, { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import SafeVsVulnerable from "@/components/security/SafeVsVulnerable";
import HintSystem from "@/components/challenges/HintSystem";
import { addCapture } from "@/lib/attackerCapture";
import { toast } from "sonner";

const STORAGE_KEY = "sf_stored_comments";

export default function StoredXSS() {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY) || "[]";
    try {
      setComments(JSON.parse(raw));
    } catch (e) {
      setComments([]);
    }
  }, []);

  function submit() {
    const next = [...comments, comment];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setComments(next);
    setComment("");
    // simulate attacker capture when payload looks like script or on specific markers
    try {
      const lower = comment.toLowerCase();
      if (lower.includes("<script") || lower.includes("onerror=") || lower.includes("payload:capture")) {
        addCapture({ victim: "demo-victim", sourceLab: "Stored XSS", payload: comment, capturedValue: "session=demo-user-123" });
        toast.success("Capture Sent To Attacker Panel");
      }
    } catch (e) {
      // ignore
    }
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Stored XSS (Simulated)</h1>
      <p className="mt-2">A blog comment system that (intentionally) renders comments as HTML to demonstrate stored XSS.</p>

      <div className="mt-4">
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} className="w-full p-2 border" placeholder="Add comment (HTML allowed)" />
        <div className="mt-2">
          <button onClick={submit} className="px-3 py-1 bg-blue-600 rounded text-white">Submit</button>
        </div>
      </div>

      <section className="mt-6">
        <h3 className="font-semibold">Comments (rendered unsafely)</h3>
        <div className="mt-3 space-y-3">
          {comments.map((c, i) => (
            <div key={i} className="p-3 bg-white/5 rounded" dangerouslySetInnerHTML={{ __html: c }} />
          ))}
        </div>
      </section>

      <SafeVsVulnerable
        vulnerableCode={`<div dangerouslySetInnerHTML={{ __html: comment }} />`}
        safeCode={`<div>{DOMPurify.sanitize(comment)}</div>`}
        explanation="Storing and rendering raw HTML is dangerous because it will execute when other users load the comments. Sanitize or escape output on render."
      />

      <HintSystem
        challengeId="stored-xss"
        hints={[
          { level: 1, title: "Persistence", content: "Comments are saved permanently in storage." },
          { level: 2, title: "Cross-user impact", content: "Think about what happens when another user loads the page." },
          { level: 3, title: "Payload", content: "Use a payload that executes after persistence, e.g., <script>alert(1)</script>." },
        ]}
      />
    </main>
  );
}

export const Route = createFileRoute("/labs/xss/stored")({ component: StoredXSS });
