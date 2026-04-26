"use client";

import { useRef, useState } from "react";

interface Result {
  score: number;
  issues: string[];
  summary: string;
}

export default function Home() {
  let urlRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const handleAnalyze = async () => {
    if (urlRef.current?.value === "") {
      alert("URL is required!");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/audit", {
        method: "POST",
        body: JSON.stringify({ url: urlRef.current?.value }),
      });

      const data = await res.json();
      if (data.error) {
        alert(data.error);
        return;
      }
      setResult(data);
    } catch (error) {
      alert("Error while processig url");
      return;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-gray-50">
      <div className="bg-white w-fit flex flex-col justify-center items-center gap-7 border border-gray-200 px-10 py-12 rounded-xl shadow-xs">
        <h2 className="mb-2 text-center text-2xl tracking-tight">
          AI Readiness Test
        </h2>
        <input
          ref={urlRef}
          type="text"
          className="outline-none border border-gray-200 bg-sky-50 py-1 rounded-lg min-w-56 px-3 text-md"
          placeholder="Enter URL"
        ></input>
        <button
          disabled={loading}
          onClick={handleAnalyze}
          className="bg-black text-gray-100 px-4 py-1.5 rounded-xl font-medium w-fit text-sm cursor-pointer"
        >
          {loading ? "Processing..." : "Analyze"}
        </button>
      </div>

      {result && (
        <div className="max-w-150 flex flex-col gap-6 mt-2 justify-center items-center tracking-tight">
          <h2 className="text-center text-2xl font- tracking-tight">
            Score: {result.score}/100
          </h2>

          <ul>
            {result.issues.map((i, idx) => (
              <li key={idx} className="list-disc">
                {i}
              </li>
            ))}
          </ul>

          <p>{result.summary}</p>
        </div>
      )}
    </div>
  );
}
