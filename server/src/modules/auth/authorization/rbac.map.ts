import { Permission } from './permission.enum';
import { Role } from './role.enum';

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.ADMIN]: [
    Permission.BORROW_REQUEST_CREATE,
    Permission.BORROW_REQUEST_READ_OWN,
    Permission.BORROW_REQUEST_READ_ALL,
    Permission.BORROW_REQUEST_APPROVE,
    Permission.BORROW_REQUEST_REJECT,
    Permission.BORROW_REQUEST_RETURN,
    Permission.VEHICLE_READ,
    Permission.VEHICLE_CREATE,
    Permission.VEHICLE_UPDATE,
    Permission.VEHICLE_DELETE,
  ],

  [Role.STAFF]: [
    Permission.BORROW_REQUEST_READ_ALL,
    Permission.BORROW_REQUEST_APPROVE,
    Permission.BORROW_REQUEST_REJECT,
    Permission.BORROW_REQUEST_RETURN,
    Permission.VEHICLE_READ,
    Permission.VEHICLE_UPDATE,
  ],

  [Role.USER]: [
    Permission.BORROW_REQUEST_CREATE,
    Permission.BORROW_REQUEST_READ_OWN,
    Permission.VEHICLE_READ,
  ],
};