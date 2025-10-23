import { add, sub }from '../maths';


describe('grouping the sum function', () => {
   test('testing for an sample project', () => {
    const sum = add(2,3);
    expect(sum).toBe(5);
   });

   test('testing for another sample project', () => {
    const sum = add(5,3);
    expect(sum).toBe(8);
   });
});


describe('grouping the sub function', () => {
    test('testing for an sub sample project', () => {
     const minus = sub(2,3);
     expect(minus).toBeCloseTo(-1);
    });
})






