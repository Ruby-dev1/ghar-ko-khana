import { IJwtpayload } from "./global";


declare global {
    namespace Express{
        interface Request{
            
            user?:IJwtpayload;
        }
    }
}
export {};