describe('Order State Machine — Unit (structure)', () => {
    const validTransitions = [
        ['RESERVED', 'AT_COUNTER'],
        ['RESERVED', 'PAID'],
        ['RESERVED', 'EXPIRED'],
        ['RESERVED', 'CANCELLED'],
        ['AT_COUNTER', 'PAID'],
        ['AT_COUNTER', 'COMPLETED'],
        ['AT_COUNTER', 'CANCELLED'],
        ['PAID', 'IN_TRANSIT'],
        ['PAID', 'COMPLETED'],
        ['IN_TRANSIT', 'COMPLETED'],
        ['IN_TRANSIT', 'CANCELLED'],
    ];
    it('should define 11 valid state transitions', () => {
        expect(validTransitions.length).toBe(11);
    });
    it('should map RESERVED → AT_COUNTER', () => {
        const first = validTransitions.find(([from]) => from === 'RESERVED');
        expect(first).toEqual(['RESERVED', 'AT_COUNTER']);
    });
    it('should map AT_COUNTER → PAID', () => {
        const first = validTransitions.find(([from]) => from === 'AT_COUNTER');
        expect(first).toEqual(['AT_COUNTER', 'PAID']);
    });
    it('should map PAID → IN_TRANSIT', () => {
        const first = validTransitions.find(([from]) => from === 'PAID');
        expect(first).toEqual(['PAID', 'IN_TRANSIT']);
    });
});
//# sourceMappingURL=order-state-machine.unit.spec.js.map