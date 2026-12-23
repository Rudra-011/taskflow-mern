import { useEffect, useState } from 'react';
import { getApiError } from '../api/taskApi';

export default function useApiData(loader) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: '',
  });

  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await loader(controller.signal);

        if (!controller.signal.aborted) {
          setState({
            data,
            loading: false,
            error: '',
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setState({
            data: null,
            loading: false,
            error: getApiError(error),
          });
        }
      }
    }

    load();

    return () => controller.abort();
  }, [loader, version]);

  function reload() {
    setState({
      data: null,
      loading: true,
      error: '',
    });

    setVersion((previous) => previous + 1);
  }

  return {
    ...state,
    reload,
  };
}