// it is a function start with word 'use'
// used to handle repeated logic

import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState([]);
  const [laoding, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchApi();
  }, [url]);

  async function fetchApi() {
    try {
      let result = await axios.get(url);
      setData(result);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }
  return { data, laoding, error };
}
