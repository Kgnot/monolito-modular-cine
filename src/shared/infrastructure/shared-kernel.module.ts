import { DynamicModule, Module, Provider } from "@nestjs/common";
import { InMemoryEventBus } from "./InMemoryEventBus";
import { RabbitMQEventBus } from "./RabbitMQEventBus";
import { HybridEventBus } from "./HybridEventBus";

export type EventBusMode = "inmemory" | "rabbitmq" | "hybrid";

/**
 * SharedKernelModule is a NestJS module that provides an abstraction over different event bus implementations.
 * To implement this one in a module, lets to example how: 
@Module({
    imports: [
        SharedKernelModule.register("rabbitmq")
    ]
})
export class _Some_Module {}
 */
@Module({})
export class SharedKernelModule {

    static register(mode: EventBusMode = "inmemory"): DynamicModule {
        const providers: Provider[] = [
            InMemoryEventBus,
            RabbitMQEventBus,
            HybridEventBus,
            {
                provide: "EVENT_BUS",
                useFactory: (
                    inMemoryEventBus: InMemoryEventBus,
                    rabbitMQEventBus: RabbitMQEventBus,
                    hybridEventBus: HybridEventBus) => {
                    switch (mode) {
                        case "inmemory":
                            return inMemoryEventBus;
                        case "rabbitmq":
                            return rabbitMQEventBus;
                        case "hybrid":
                            return hybridEventBus;
                        default:
                            throw new Error(`Unsupported event bus mode: ${mode}`);
                    }
                },
                inject: [InMemoryEventBus, RabbitMQEventBus, HybridEventBus]
            }
        ];
        return {
            module: SharedKernelModule,
            providers: providers,
            exports: ["EVENT_BUS"]
        };
    }

}
