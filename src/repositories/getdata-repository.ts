export const getDataRepository = async () => {
    const teams = [{
        id: "1234",
        name: "ferrari"
    }]

    const drivers = [
        {
            id: 1,
            name: "Hamilton",
            team: "Ferrari"
        },
        {
            id: 2,
            name: "Barrichelo",
            team: "Ferrari"
        }

    ]

    return { teams, drivers }
}