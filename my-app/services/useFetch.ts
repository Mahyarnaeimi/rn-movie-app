import { useState, useEffect } from "react";

export const useFetch =<T> (fetchFunction: () => Promise<T>, autoFetch = true) => {
    const [date, setData] = useState<T |null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);

            const result = await fetchFunction();

            setData(result);

        } catch (err){
            setError(err instanceof Error ? err : new Error('An error occured'));
        } finally {
            setLoading(false);
        }
    }

    const reset = () => {
        setData(null);
        setLoading(false);
        setError(null);
    }

    useEffect(() => {
        if(autoFetch) {
            fetchData();
        }
    }, []);

    return {date, loading, error, refetch: fetchData, reset}
}