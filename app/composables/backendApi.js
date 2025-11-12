export const useBackendAPI = () => {
  const config = useRuntimeConfig();

  console.log("config", config);

  return {
    baseURL: config.apiBase || config.public.apiBase,
  };
};
