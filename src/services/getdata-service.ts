import { getDataRepository } from "../repositories/getdata-repository"

export const getDataService = async () => {
    return await getDataRepository()
}