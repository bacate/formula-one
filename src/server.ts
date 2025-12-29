import fastify from "fastify";
import { getDataService } from "./services/getdata-service";
import { Drivers } from "./models/drivers-model";
import { STATUS_CODE } from "./utils/statuscode";
import { ROUTES } from "./utils/routes";

export const server = fastify({ logger: true })

server.get(ROUTES.TEAMS, async (request, response) => {
    response.type("application/json").code(STATUS_CODE.OK)
    return (await getDataService()).teams
})

server.get(ROUTES.DRIVERS, async (request, response) => {
    response.type("application/json").code(STATUS_CODE.OK)
    return (await getDataService()).drivers
})

server.get<{ Params: Drivers }>(ROUTES.DRIVER, async (request, response) => {
    const id = parseInt(request.params.id)
    const driver = (await getDataService()).drivers.find((d) => d.id === id)

    if (!driver) {
        response.type("Application/json").code(STATUS_CODE.BAD_REQUEST)
        return { message: "Driver not fund" }
    } else {
        response.type("Application/json").code(STATUS_CODE.OK)
        return { driver }
    }
})

server.listen({ port: 3030 }, () => {
    console.log("Server init")
})