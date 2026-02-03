import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchAllGarages, fetchGarageById, updateGarage } from '../services/api'

export const useGarages = () => {
  return useQuery({
    queryKey: ['garages'],
    queryFn: fetchAllGarages,
  })
}

export const useGarage = (id) => {
  return useQuery({
    queryKey: ['garages', id],
    queryFn: () => fetchGarageById(id),
    enabled: !!id,
  })
}

export const useUpdateGarage = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ id, data }) => updateGarage(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['garages'] })
      queryClient.invalidateQueries({ queryKey: ['garages', variables.id] })
    },
  })
}
