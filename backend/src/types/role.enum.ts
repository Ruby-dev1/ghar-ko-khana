
export enum Role{
    USER = "USER",
    ADMIN = "ADMIN",
    SUPER_ADMIN = "SUPER_ADMIN",
    DELIVERY = "DELIVERY"

}

export const  All_Admins = [Role.ADMIN, Role.SUPER_ADMIN];
export const  Delivery_Only = [Role.DELIVERY];
export const  User_Only = [Role.USER];