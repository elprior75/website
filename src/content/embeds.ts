import type { ComponentType } from 'react'
import { Board } from '../features/departures-board/Board'

/**
 * Live components an article can embed. In markdown:
 *
 *   ```embed
 *   departures-board
 *   Optional caption on the following lines.
 *   ```
 */
export const EMBEDS: Record<string, ComponentType> = {
    'departures-board': Board,
}
