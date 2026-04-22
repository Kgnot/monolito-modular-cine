export enum AuditoriumState {
    ACTIVE = "ACTIVE",
    MAINTENANCE = "MAINTENANCE",
    CLOSED = "CLOSED"
}

export class AuditoriumStateMachine {

    private static transition: Record<AuditoriumState, AuditoriumState[]> = {
        [AuditoriumState.ACTIVE]: [AuditoriumState.MAINTENANCE, AuditoriumState.CLOSED],
        [AuditoriumState.MAINTENANCE]: [AuditoriumState.ACTIVE, AuditoriumState.CLOSED],
        [AuditoriumState.CLOSED]: [AuditoriumState.ACTIVE]
    };

    public static canTransition(from: AuditoriumState, to: AuditoriumState): boolean {
        return this.transition[from].includes(to);
    }

}