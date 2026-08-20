import {describe, it, expect, vi} from 'vitest';
import CalculateTaxPrice from '../functions/math.ts';

describe('Logic', ()=> {

it('Should math', ()=> {

    const price = 100;

    const result = CalculateTaxPrice(price);

    expect(result).toBe(125);

}); 

expect(() => CalculateTaxPrice(-50)).toThrow('Price cannot be negative')

});
