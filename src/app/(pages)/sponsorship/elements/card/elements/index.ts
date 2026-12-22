import { Benefit as BenefitRoot } from './Benefit';
import { Icon } from './Benefit.Icon';

export * from './Badge';
export * from './H3';
export * from './H4';
export * from './H5';
export * from './GreaterThanOrEqual';
export * from './Period';
export * from './Benefits';
export const Benefit = Object.assign(BenefitRoot, {
    Icon,
});
export * from './Option';