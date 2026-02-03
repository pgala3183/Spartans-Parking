import { useQuery } from '@tanstack/react-query'
import { fetchGarageSlots } from '../services/api'

export const useGarageSlots = (garageId, section = null) => {
  return useQuery({
    queryKey: ['slots', garageId, section],
    queryFn: () => fetchGarageSlots(garageId, section),
    enabled: !!garageId,
  })
}
