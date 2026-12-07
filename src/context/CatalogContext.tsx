import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { FlyxoneCatalog, SubmissionRecord, SubmissionType } from '../data/catalogTypes';
import { SEED_CATALOG } from '../data/seedCatalog';

export interface SubmitPayload {
  type: SubmissionType;
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  country?: string;
  details?: Record<string, string>;
}

interface CatalogContextValue {
  catalog: FlyxoneCatalog;
  loading: boolean;
  refreshCatalog: () => Promise<void>;
  adminToken: string | null;
  setAdminToken: (token: string | null) => void;
  submitInquiry: (payload: SubmitPayload) => Promise<SubmissionRecord>;
}

const CatalogContext = createContext<CatalogContextValue | undefined>(undefined);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<FlyxoneCatalog>(SEED_CATALOG);
  const [loading, setLoading] = useState(true);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const refreshCatalog = useCallback(async () => {
    try {
      const res = await fetch('/api/catalog');
      if (res.ok) {
        const data = (await res.json()) as FlyxoneCatalog;
        setCatalog(data);
      }
    } catch {
      // Retain seed fallback if offline
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCatalog();
  }, [refreshCatalog]);

  const submitInquiry = useCallback(async (payload: SubmitPayload): Promise<SubmissionRecord> => {
    const res = await fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data?.error || 'Could not submit inquiry. Please verify your details.');
    }
    return data as SubmissionRecord;
  }, []);

  return (
    <CatalogContext.Provider
      value={{
        catalog,
        loading,
        refreshCatalog,
        adminToken,
        setAdminToken,
        submitInquiry,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) {
    throw new Error('useCatalog must be used inside CatalogProvider');
  }
  return ctx;
}
