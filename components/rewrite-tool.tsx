"use client";

import { FormEvent, useState } from "react";

export function RewriteTool() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!text.trim()) {
      setError("Please enter text before generating.");
      setResult("");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("/api/rewrite", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
      });

      const data = (await response.json().catch(() => null)) as
        | { result?: string; message?: string }
        | null;

      if (!response.ok) {
        setError(data?.message ?? "Generation failed. Please try again.");
        return;
      }

      setResult(data?.result ?? "");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Input copy</h2>
        <p className="mt-2 text-sm text-slate-500">
          Click generate to send your text to the n8n webhook and display the
          returned `result` field.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Paste the copy you want to rewrite..."
          className="min-h-[220px] w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-base leading-7 text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
        />

        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            {loading ? "Generating, please wait..." : "Long-form text is supported."}
          </p>
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-300"
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>
      </form>

      {error ? (
        <div className="mt-6 rounded-3xl border border-red-100 bg-red-50 px-5 py-4 text-sm text-red-600">
          {error}
        </div>
      ) : null}

      <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Result
          </h3>
          {result ? (
            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(result)}
              className="text-sm font-medium text-emerald-700 transition hover:text-emerald-800"
            >
              Copy
            </button>
          ) : null}
        </div>
        <div className="min-h-[180px] whitespace-pre-wrap rounded-2xl bg-white px-4 py-4 text-sm leading-7 text-slate-700">
          {loading
            ? "Waiting for the rewrite result..."
            : result || "The generated result will appear here."}
        </div>
      </div>
    </section>
  );
}
