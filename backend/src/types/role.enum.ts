
export enum Role{
    USER = "USER",
    ADMIN = "ADMIN",
    HOTEL = "HOTEL",
    SUPER_ADMIN = "SUPER_ADMIN",
    DELIVERY = "DELIVERY"

}

export const  All_Admins = [Role.ADMIN, Role.SUPER_ADMIN];
export const  Delivery_Only = [Role.DELIVERY];
export const  User_Only = [Role.USER];
export const Hotel_Only = [Role.HOTEL];