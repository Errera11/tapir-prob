export interface FetchProducParams {
  page: number
  limit: number
}

const defaultInitialPageParam: FetchProducParams = {
  limit: 10,
  page: 1
}

export const useProductListInfiniteQuery = () => {
  const customFetch = useCustomFetch()

  return useInfiniteQuery({
    queryKey: ['products'],
    queryFn: async ({ pageParam }) => {
      const response = await customFetch<PaginatedProductModel>('/products', {
        query: pageParam as FetchProducParams
      })
      return response
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.currentPage >= lastPage.totalPages) return undefined

      return {
        limit: lastPage.limit,
        page: lastPage.currentPage + 1
      }
    },
    initialPageParam: defaultInitialPageParam,
    refetchOnMount: false
  })
}
