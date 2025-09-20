import axios from "axios";
import { LOCAL_HOST } from "../data/apiData";

export const getUSers = async () => {
    try {
        return await axios.get(`http://localhost:3002/products`)
    } catch (error) {
        console.log("Erreur :", error);
        
    }
}