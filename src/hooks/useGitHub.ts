'use client';
import { useState, useEffect, useCallback } from 'react';

interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
}

interface GitHubData {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  languages: Record<string, number>;
  loading: boolean;
  error: string | null;
}

export function useGitHub(username: string): GitHubData {
  const [data, setData] = useState<GitHubData>({
    user: null,
    repos: [],
    languages: {},
    loading: true,
    error: null,
  });

  const fetchData = useCallback(async () => {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=30`),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error('Failed to fetch GitHub data');
      }

      const user: GitHubUser = await userRes.json();
      const repos: GitHubRepo[] = await reposRes.json();

      // Aggregate languages
      const languages: Record<string, number> = {};
      repos.forEach((repo) => {
        if (repo.language) {
          languages[repo.language] = (languages[repo.language] || 0) + 1;
        }
      });

      setData({ user, repos, languages, loading: false, error: null });
    } catch (err) {
      setData((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : 'Unknown error',
      }));
    }
  }, [username]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return data;
}
