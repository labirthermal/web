import { useMemo } from '@wordpress/element';

export const useIdentificator = () => {
    return useMemo( () => Math.random().toString(), [] );
}