// information we need to save a Branch on database
export interface BranchApplicationDto {
    id: string,
    name: string,
    city_id: number,
    city_name: string,
    address: string,
    is_active: boolean,
    location: [number, number] // lon, lat
}