import { AuthPassportModule } from "./auth/AuthPassport.module";
import { Borrow_requestModule } from "./borrow_request/borrow_request.module";
import { UserModule } from "./user/user.module";
import { VehicleModule } from "./vehicle/vehicle.module";

export const modules = [
    UserModule,
    VehicleModule,
    Borrow_requestModule,
    AuthPassportModule
]