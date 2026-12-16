import type {
  LookupItem,
  LookupNameValues,
} from "../../../../shared/types/lookup.types";

export type Privilege = LookupItem & {
  /** the permission picked in the form's dropdown */
  permissionId: number;
};

export type PrivilegeFormValues = LookupNameValues & {
  permissionId: number;
};
