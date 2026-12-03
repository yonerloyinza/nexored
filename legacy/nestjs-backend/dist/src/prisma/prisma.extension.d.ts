export declare class PrismaExtension {
    private currentBusinessId;
    setBusinessId(businessId: string | null): void;
    getBusinessId(): string | null;
    middleware(): (client: any) => {
        $extends: {
            extArgs: import("@prisma/client/runtime/library").InternalArgs<unknown, unknown, {}, unknown>;
        };
    };
}
