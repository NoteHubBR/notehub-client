import { Benefit as BenefitRoot } from './Benefit';
import { Image } from './Benefit.Image';

export * from './Badge';
export * from './H3';
export * from './H4';
export * from './H5';
export * from './GreaterThanOrEqual';
export * from './Period';
export * from './Benefits';
export * from './Benefit';
export const Benefit = Object.assign(BenefitRoot, {
    Image,
})
export * from './Option';