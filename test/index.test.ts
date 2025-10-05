import { describe, it } from 'mocha';
import { expect } from 'chai';
import { fare } from '../src/index';

describe('Fare Calculator', () => {
  it('should throw error for invalid input (-10, 20)', () => {
    expect(() => fare(-10, 20)).to.throw('Invalid input');
  });

  it('should calculate fare for child (4, 20)', () => {
    const result = fare(4, 20);
    expect(result).to.equal(0);
  });

  it('should calculate fare for teenager (14, 80)', () => {
    const result = fare(14, 80);
    expect(result).to.equal(370000);
  });

  it('should calculate fare for toddler (3, 250)', () => {
    const result = fare(3, 250);
    expect(result).to.equal(0);
  });
});