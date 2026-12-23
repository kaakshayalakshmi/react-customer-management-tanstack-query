import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createCustomer,
  deleteCustomer,
  getCustomer,
  getCustomers,
  updateCustomer,
} from "../services/customerService";
import type { CustomerInput } from "../types/customer";

const listKey = ["customers"];
const detailKey = (id: number) => ["customer", id];

export function useCustomers() {
  return useQuery({
    queryKey: listKey,
    queryFn: getCustomers,
  });
}

export function useCustomer(id: number) {
  return useQuery({
    queryKey: detailKey(id),
    queryFn: () => getCustomer(id),
    enabled: Number.isSafeInteger(id) && id > 0,
  });
}

// Refresh the list after a successful write, even if its cache is still fresh.
export function useCreateCustomer() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: createCustomer,
    onSuccess: () => client.invalidateQueries({ queryKey: listKey }),
  });
}

export function useUpdateCustomer() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: CustomerInput }) =>
      updateCustomer(id, data),
    onSuccess: (customer) => {
      client.setQueryData(detailKey(customer.id), customer);
      return client.invalidateQueries({ queryKey: listKey });
    },
  });
}

export function useDeleteCustomer() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: deleteCustomer,
    onSuccess: (_, id) => {
      client.removeQueries({ queryKey: detailKey(id) });
      return client.invalidateQueries({ queryKey: listKey });
    },
  });
}
