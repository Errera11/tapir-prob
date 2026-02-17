export const useCustomFetch = () => {
  const { public: config } = useRuntimeConfig()

  return $fetch.create({
    baseURL: config.apiUrl as string
  })
}
