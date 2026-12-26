"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { api, type ApiError, unwrap } from "@/lib/api-client";
import type { CustomerGroup, CustomerGroupInput, CustomerPatch, CustomerRow, PageMeta, paths, Permission, Role, Staff, StaffInput, StaffPatch } from "@/lib/api-types";

const showError = (error: ApiError) => void toast.error(error.message);

/* Khách hàng */

type CustomerQuery = NonNullable<paths["/admin/customers"]["get"]["parameters"]["query"]>;

export const useCustomers = (query: CustomerQuery, enabled = true) =>
  useQuery<{ data: CustomerRow[]; meta: PageMeta }, ApiError>({
    queryKey: ["admin", "customers", query],
    queryFn: () => unwrap(api.GET("/admin/customers", { params: { query } })),
    placeholderData: keepPreviousData,
    enabled,
  });

export const useCustomer = (id: number | null) =>
  useQuery<CustomerRow | null, ApiError>({
    queryKey: ["admin", "customer", id],
    queryFn: async () => (id === null ? null : (await unwrap(api.GET("/admin/customers/{id}", { params: { path: { id } } }))).data),
    enabled: id !== null,
  });

/** Đổi nhóm, khoá, mở khoá. */
export function useUpdateCustomer(id: number) {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiError, { patch: CustomerPatch; done: string }>({
    mutationFn: ({ patch }) => unwrap(api.PATCH("/admin/customers/{id}", { params: { path: { id } }, body: patch })),
    onSuccess: (_, { done }) => void toast.success(done),
    onError: showError,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["admin"] }),
  });
}

export function useResetCustomerMfa(id: number) {
  const queryClient = useQueryClient();
  return useMutation<unknown, ApiError>({
    mutationFn: () => unwrap(api.DELETE("/admin/customers/{id}/mfa", { params: { path: { id } } })),
    onSuccess: () => void toast.success("Đã gỡ xác thực 2 bước và gửi email báo cho khách"),
    onError: showError,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["admin"] }),
  });
}

/* Nhóm khách */

export const customerGroupsKey = ["admin", "customer-groups"];

export const useCustomerGroups = () =>
  useQuery<CustomerGroup[], ApiError>({
    queryKey: customerGroupsKey,
    queryFn: async () => (await unwrap(api.GET("/admin/customer-groups"))).data,
  });

export const saveCustomerGroup = (body: CustomerGroupInput, id?: number) =>
  unwrap(id ? api.PUT("/admin/customer-groups/{id}", { params: { path: { id } }, body }) : api.POST("/admin/customer-groups", { body }));

/* Nhân viên */

const staffKey = ["admin", "staff"];

export const useStaff = () =>
  useQuery<Staff[], ApiError>({
    queryKey: staffKey,
    queryFn: async () => (await unwrap(api.GET("/admin/staff"))).data,
  });

export const createStaff = async (body: StaffInput): Promise<Staff> => (await unwrap(api.POST("/admin/staff", { body }))).data;

export const updateStaff = async (id: number, body: StaffPatch): Promise<Staff> =>
  (await unwrap(api.PATCH("/admin/staff/{id}", { params: { path: { id } }, body }))).data;

export function useRefreshStaff() {
  const queryClient = useQueryClient();
  // Có thể vừa sửa chính mình, nên hồ sơ và quyền của người đang dùng cũng tải lại
  return () => Promise.all([queryClient.invalidateQueries({ queryKey: staffKey }), queryClient.invalidateQueries({ queryKey: ["me"] })]);
}

export function useSetStaffStatus() {
  const refresh = useRefreshStaff();
  return useMutation<Staff, ApiError, Pick<Staff, "id" | "status">>({
    mutationFn: ({ id, status }) => updateStaff(id, { status }),
    onSuccess: ({ fullName, status }) => {
      toast.success(status === "LOCKED" ? `Đã khoá tài khoản của ${fullName}` : `Đã mở khoá cho ${fullName}`);
      return refresh();
    },
    onError: showError,
  });
}

/** Cho nhân viên mất cả điện thoại lẫn mã dự phòng. */
export function useResetMfa() {
  const refresh = useRefreshStaff();
  return useMutation<unknown, ApiError, number>({
    mutationFn: (id) => unwrap(api.DELETE("/admin/staff/{id}/mfa", { params: { path: { id } } })),
    onSuccess: () => {
      toast.success("Đã gỡ xác thực 2 bước. Nhân viên phải đăng nhập và bật lại");
      return refresh();
    },
    onError: showError,
  });
}

/* Vai trò và quyền */

const rolesKey = ["admin", "roles"];

export const useRoles = () =>
  useQuery<Role[], ApiError>({
    queryKey: rolesKey,
    queryFn: async () => (await unwrap(api.GET("/admin/roles"))).data,
  });

/** @param enabled chỉ người có quyền `user.manage` mới tải được */
export const usePermissions = (enabled = true) =>
  useQuery<Permission[], ApiError>({
    queryKey: ["admin", "permissions"],
    queryFn: async () => (await unwrap(api.GET("/admin/permissions"))).data,
    enabled,
    staleTime: Infinity, // Danh sách quyền nằm trong code backend, không ai đổi được khi web đang chạy
  });

export function useSaveRoles() {
  const queryClient = useQueryClient();
  return useMutation<void, ApiError, Pick<Role, "id" | "permissions">[]>({
    mutationFn: async (roles) => {
      for (const { id, permissions } of roles) {
        await unwrap(api.PUT("/admin/roles/{id}/permissions", { params: { path: { id } }, body: { permissions } }));
      }
    },
    onSuccess: () => void toast.success("Đã lưu quyền"),
    onError: showError,
    // Hỏng giữa chừng thì vài vai trò đã lưu, vẫn phải tải lại cho đúng
    onSettled: () => queryClient.invalidateQueries({ queryKey: rolesKey }),
  });
}
