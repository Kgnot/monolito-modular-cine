export interface BranchResponse {
    id: string;
    name: string;
    address?: string;
    location: { lat: number; lon: number };
}
