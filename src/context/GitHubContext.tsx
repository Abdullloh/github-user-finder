import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import axios from 'axios';
import { GitHubUser, GitHubRepo, CachedData } from '../types/github';

interface GitHubContextType {
  userData: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
  hasMoreRepos: boolean;
  fetchUser: (username: string) => Promise<GitHubUser | void>;
  fetchRepos: (username: string, page?: number, perPage?: number) => Promise<GitHubRepo[] | void>;
  loadMoreRepos: () => Promise<void>;
  clearData: () => void;
}

const GitHubContext = createContext<GitHubContextType | undefined>(undefined);

const GITHUB_API_BASE = 'https://api.github.com';
const CACHE_EXPIRY = 1000 * 60 * 10; 

const getCachedData = <T,>(key: string): T | null => {
  try {
    const cached = localStorage.getItem(key);
    if (cached) {
      const { data, timestamp }: CachedData<T> = JSON.parse(cached);
      if (Date.now() - timestamp < CACHE_EXPIRY) {
        return data;
      }
      localStorage.removeItem(key);
    }
  } catch (err) {
    console.error('Cache read error:', err);
  }
  return null;
};

const setCachedData = <T,>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify({
      data,
      timestamp: Date.now()
    } as CachedData<T>));
  } catch (err) {
    console.error('Cache write error:', err);
  }
};

export const useGitHub = (): GitHubContextType => {
  const context = useContext(GitHubContext);
  if (!context) {
    throw new Error('useGitHub must be used within a GitHubProvider');
  }
  return context;
};

interface GitHubProviderProps {
  children: ReactNode;
}

export const GitHubProvider = ({ children }: GitHubProviderProps) => {
  const [userData, setUserData] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reposPage, setReposPage] = useState(1);
  const [hasMoreRepos, setHasMoreRepos] = useState(true);

  const fetchUser = useCallback(async (username: string): Promise<GitHubUser | void> => {
    if (!username) return;

    setLoading(true);
    setError(null);

    try {
      const cacheKey = `user_${username}`;
      const cachedUser = getCachedData<GitHubUser>(cacheKey);
      
      if (cachedUser) {
        setUserData(cachedUser);
        setLoading(false);
        return cachedUser;
      }

      const response = await axios.get<GitHubUser>(`${GITHUB_API_BASE}/users/${username}`);
      setUserData(response.data);
      setCachedData(cacheKey, response.data);
      setLoading(false);
      return response.data;
    } catch (err: any) {
      setError(err.response?.status === 404 
        ? 'User not found' 
        : 'Failed to fetch user data');
      setUserData(null);
      setRepos([]);
      setLoading(false);
      throw err;
    }
  }, []);

  const fetchRepos = useCallback(async (
    username: string, 
    page: number = 1, 
    perPage: number = 30
  ): Promise<GitHubRepo[] | void> => {
    if (!username) return;

    setLoading(true);
    setError(null);

    try {
      if (page === 1) {
        const cacheKey = `repos_${username}`;
        const cachedRepos = getCachedData<GitHubRepo[]>(cacheKey);
        
        if (cachedRepos) {
          setRepos(cachedRepos);
          setReposPage(1);
          setHasMoreRepos(cachedRepos.length >= perPage);
          setLoading(false);
          return cachedRepos;
        }
      }

      const response = await axios.get<GitHubRepo[]>(
        `${GITHUB_API_BASE}/users/${username}/repos`,
        {
          params: {
            page,
            per_page: perPage,
            sort: 'updated',
            direction: 'desc'
          }
        }
      );

      const newRepos = response.data;
      
      if (page === 1) {
        setRepos(newRepos);
        setCachedData(`repos_${username}`, newRepos);
      } else {
        setRepos(prev => [...prev, ...newRepos]);
      }
      
      setReposPage(page);
      setHasMoreRepos(newRepos.length >= perPage);
      setLoading(false);
      return newRepos;
    } catch (err) {
      setError('Failed to fetch repositories');
      if (page === 1) setRepos([]);
      setLoading(false);
      throw err;
    }
  }, []);

  const loadMoreRepos = useCallback(async (): Promise<void> => {
    if (!userData || !hasMoreRepos || loading) return;
    await fetchRepos(userData.login, reposPage + 1);
  }, [userData, reposPage, hasMoreRepos, loading, fetchRepos]);

  const clearData = useCallback((): void => {
    setUserData(null);
    setRepos([]);
    setError(null);
    setReposPage(1);
    setHasMoreRepos(true);
  }, []);

  const value: GitHubContextType = {
    userData,
    repos,
    loading,
    error,
    hasMoreRepos,
    fetchUser,
    fetchRepos,
    loadMoreRepos,
    clearData
  };

  return (
    <GitHubContext.Provider value={value}>
      {children}
    </GitHubContext.Provider>
  );
};

