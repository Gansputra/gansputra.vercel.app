"use client";

import React, { useEffect, useState } from "react";
import { Github, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface GitHubSummary {
  publicRepos: number;
  latestRepoName: string;
  latestRepoUrl: string;
}

const CACHE_KEY = "gp_github_pulse_v1";
const CACHE_TTL_MS = 10 * 60 * 1000;

export const GitHubPulse = () => {
  const { lang } = useLanguage();
  const [data, setData] = useState<GitHubSummary | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw) as { ts: number; data: GitHubSummary };
          if (Date.now() - parsed.ts < CACHE_TTL_MS) {
            if (!cancelled) setData(parsed.data);
            return;
          }
        }

        const [userRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/Gansputra"),
          fetch("https://api.github.com/users/Gansputra/repos?sort=updated&per_page=3"),
        ]);

        if (!userRes.ok || !reposRes.ok) return;

        const userJson = (await userRes.json()) as { public_repos?: number };
        const reposJson = (await reposRes.json()) as Array<{
          name?: string;
          html_url?: string;
          fork?: boolean;
        }>;

        const latest = reposJson.find((r) => !r.fork) ?? reposJson[0];
        if (typeof userJson.public_repos === "number" && latest?.name && latest?.html_url) {
          const summary: GitHubSummary = {
            publicRepos: userJson.public_repos,
            latestRepoName: latest.name,
            latestRepoUrl: latest.html_url,
          };
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: summary }));
          if (!cancelled) setData(summary);
        }
      } catch {
        // Silent graceful fallback if offline or rate-limited
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!data) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border border-border bg-card/40 text-[10px] font-mono uppercase tracking-[0.14em]">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Github size={12} className="text-primary" />
        <span>
          GitHub Live:{" "}
          <strong className="text-foreground">{data.publicRepos}</strong>{" "}
          {lang === "id" ? "Repo Publik" : "Public Repos"}
        </span>
      </div>

      <a
        href={data.latestRepoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-foreground hover:text-primary transition-colors"
      >
        <span>
          {lang === "id" ? "Terbaru:" : "Latest:"} {data.latestRepoName}
        </span>
        <ArrowUpRight size={11} />
      </a>
    </div>
  );
};

