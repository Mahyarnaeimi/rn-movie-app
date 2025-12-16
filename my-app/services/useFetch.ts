import { useState, useEffect } from "react";

export const useFetch = <T>(
    fetchFunction: () => Promise<T>,
    autoFetch = true,
    dependencies: unknown[] = []
) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);

            const result = await fetchFunction();
            setData(result);
        } catch (err) {
            setError(
                err instanceof Error ? err : new Error("An unknown error occurred")
            );
        } finally {
            setLoading(false);
        }
    };

    const reset = () => {
        setData(null);
        setError(null);
        setLoading(false);
    };

    useEffect(() => {
        if (autoFetch) {
            fetchData();
        }
    }, dependencies);

    return { data, loading, error, refetch: fetchData, reset };
};
