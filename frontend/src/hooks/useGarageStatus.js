import { useQuery } from '@tanstack/react-query'
import { fetchAllGarages } from '../services/api'

export const useGarageStatus = () => {
  return useQuery({
    queryKey: ['garageStatus'],
    queryFn: fetchAllGarages,
    refetchInterval: 30000, // Refetch every 30 seconds
  })
}
