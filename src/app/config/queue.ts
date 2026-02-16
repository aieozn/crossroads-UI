import { Road } from "../types/update-simulation"

export type QueuePosition = {
    x: number,
    y: number,
    rotation: number
}

export type CarDetails = {
    position: QueuePosition,
    id: string
}


// TODO do we need this mapping?
export enum Direction {
    EAST = 'EAST',
    WEST = 'WEST',
    NORTH = 'NORTH',
    SOUTH = 'SOUTH'
}

export const outPositions: Record<Direction, Record<Direction, QueuePosition[]>> = {
    'EAST': {
        'EAST': [],
        'NORTH': [
            { x: 0.450, y: 0.450, rotation: -30 },
            { x: 0.450, y: 0.250, rotation: 0 },
            { x: 0.454, y: -0.05, rotation: 0 },
        ],
        'WEST': [
            { x: 0.450, y: 0.490, rotation: -86 },
            { x: 0.250, y: 0.465, rotation: -86 },
            { x: -0.05, y: 0.445, rotation: -86 },
        ],
        'SOUTH': [
            { x: 0.430, y: 0.515, rotation: -106 },
            { x: 0.380, y: 0.700, rotation: -180 },
            { x: 0.375, y: 1.050, rotation: -180 },
        ]
    },
    'WEST': {
        'EAST': [
            { x: 0.40, y: 0.528, rotation: 95 },
            { x: 0.60, y: 0.555, rotation: 95 },
            { x: 1.05, y: 0.593, rotation: 95 },
        ],
        'WEST': [],
        'NORTH': [
            { x: 0.400, y: 0.500, rotation: 65 },
            { x: 0.433, y: 0.320, rotation: 0 },
            { x: 0.440, y: -0.05, rotation: 0 },
        ],
        'SOUTH': [
            { x: 0.350, y: 0.8, rotation: 180 },
            { x: 0.345, y: 1.05, rotation: 180 },
        ]
    },
    'NORTH': {
        'EAST': [
            { x: 0.41, y: 0.52, rotation: 125 },
            { x: 0.6, y: 0.555, rotation: 94 },
            { x: 1.05, y: 0.593, rotation: 95 },
        ],
        'WEST': [
            { x: 0.375, y: 0.45, rotation: 225 },
            { x: 0.28, y: 0.47, rotation: 275 },
            { x: -0.05, y: 0.445, rotation: -86 },
        ],
        'NORTH': [],
        'SOUTH': [
            { x: 0.386, y: 0.51, rotation: 182 },
            { x: 0.380, y: 0.69, rotation: 182 },
            { x: 0.375, y: 1.05, rotation: 182 },
        ]
    },
    'SOUTH': {
        'EAST': [
            { x: 0.60, y: 0.578, rotation: 93 },
            { x: 0.80, y: 0.575, rotation: 93 },
            { x: 1.05, y: 0.593, rotation: 95 },
        ],
        'WEST': [
            { x: 0.405, y: 0.51, rotation: -30 },
            { x: 0.250, y: 0.465, rotation: -86 },
            { x: -0.05, y: 0.445, rotation: -86 },
        ],
        'SOUTH': [],
        'NORTH': [
            { x: 0.425, y: 0.5, rotation: 0 },
            { x: 0.433, y: 0.3, rotation: 0 },
            { x: 0.440, y: -0.05, rotation: 0 },
        ]
    }
}

export const queuePositions: Record<Road, QueuePosition[]> = {
    'EAST_FORWARD_OR_RIGHT': [
        { x: 0.57, y: 0.508, rotation: -86 },
        { x: 0.60, y: 0.510, rotation: -86 },
        { x: 0.63, y: 0.515, rotation: -86 },
        { x: 0.66, y: 0.520, rotation: -86 }
    ],
    'EAST_LEFT': [
        { x: 0.57, y: 0.530, rotation: -86 },
        { x: 0.60, y: 0.535, rotation: -86 },
        { x: 0.63, y: 0.538, rotation: -86 },
        { x: 0.66, y: 0.540, rotation: -86 },
    ],
    'EAST': [
        { x: 0.69, y: 0.528, rotation: -86 },
        { x: 0.72, y: 0.533, rotation: -86 },
        { x: 0.75, y: 0.540, rotation: -86 },
        { x: 0.78, y: 0.545, rotation: -86 },
        { x: 0.81, y: 0.550, rotation: -86 },
        { x: 0.84, y: 0.555, rotation: -86 },
        { x: 0.87, y: 0.560, rotation: -86 },
        { x: 0.90, y: 0.562, rotation: -86 },
        { x: 0.93, y: 0.568, rotation: -86 }
    ],
    'WEST': [
        { x: 0.085, y: 0.484, rotation: 95 },
        { x: 0.060, y: 0.482, rotation: 90 },
        { x: 0.030, y: 0.476, rotation: 105 },
    ],
    'WEST_FORWARD': [
        { x: 0.265, y: 0.508, rotation: 95 },
        { x: 0.235, y: 0.503, rotation: 95 },
        { x: 0.205, y: 0.499, rotation: 95 },
        { x: 0.175, y: 0.496, rotation: 95 },
        { x: 0.145, y: 0.491, rotation: 95 },
        { x: 0.115, y: 0.487, rotation: 95 }
    ],
    'WEST_LEFT': [
        { x: 0.266, y: 0.486, rotation: 95 },
        { x: 0.236, y: 0.482, rotation: 95 },
        { x: 0.206, y: 0.478, rotation: 95 },
        { x: 0.176, y: 0.474, rotation: 95 },
        { x: 0.146, y: 0.471, rotation: 95 },
        { x: 0.116, y: 0.466, rotation: 95 }
    ],
    'WEST_RIGHT': [
        { x: 0.263, y: 0.530, rotation: 95 },
        { x: 0.233, y: 0.526, rotation: 95 },
        { x: 0.203, y: 0.522, rotation: 95 },
        { x: 0.173, y: 0.518, rotation: 95 },
        { x: 0.143, y: 0.514, rotation: 95 },
        { x: 0.113, y: 0.510, rotation: 95 },
    ],
    'WEST_RIGHT_ARROW': [
        { x: 0.348, y: 0.58, rotation: 160 },
        { x: 0.330, y: 0.55, rotation: 130 },
    ],
    'NORTH_FORWARD_OR_RIGHT': [
        { x: 0.393, y: 0.31, rotation: 180 },
        { x: 0.394, y: 0.27, rotation: 180 },
        { x: 0.395, y: 0.23, rotation: 180 },
        { x: 0.396, y: 0.19, rotation: 180 },
        { x: 0.398, y: 0.15, rotation: 180 },
        { x: 0.399, y: 0.11, rotation: 180 },
        { x: 0.400, y: 0.07, rotation: 180 },
    ],
    'NORTH_LEFT': [
        { x: 0.409, y: 0.31, rotation: 180 },
        { x: 0.410, y: 0.27, rotation: 180 },
        { x: 0.411, y: 0.23, rotation: 180 },
        { x: 0.412, y: 0.19, rotation: 180 },
        { x: 0.413, y: 0.15, rotation: 180 },
        { x: 0.414, y: 0.11, rotation: 180 },
        { x: 0.415, y: 0.07, rotation: 180 },
    ],
    'SOUTH_LEFT': [
        { x: 0.405, y: 0.695, rotation: 0 },
        { x: 0.404, y: 0.735, rotation: 0 },
        { x: 0.403, y: 0.775, rotation: 0 },
        { x: 0.402, y: 0.815, rotation: 0 },
        { x: 0.401, y: 0.855, rotation: 0 },
        { x: 0.400, y: 0.895, rotation: 0 }
    ],
    'SOUTH_FORWARD_LEFT': [
        { x: 0.420, y: 0.695, rotation: 0 },
        { x: 0.419, y: 0.735, rotation: 0 },
        { x: 0.418, y: 0.775, rotation: 0 },
        { x: 0.417, y: 0.815, rotation: 0 },
        { x: 0.416, y: 0.855, rotation: 0 },
        { x: 0.415, y: 0.895, rotation: 0 }
    ],
    'SOUTH_FORWARD_RIGHT': [
        { x: 0.434, y: 0.695, rotation: 0 },
        { x: 0.433, y: 0.735, rotation: 0 },
        { x: 0.433, y: 0.775, rotation: 0 },
        { x: 0.432, y: 0.815, rotation: 0 },
        { x: 0.431, y: 0.855, rotation: 0 },
        { x: 0.430, y: 0.895, rotation: 0 }
    ],
    'SOUTH_RIGHT': [
        { x: 0.449, y: 0.695, rotation: 0 },
        { x: 0.448, y: 0.735, rotation: 0 },
        { x: 0.447, y: 0.775, rotation: 0 },
        { x: 0.446, y: 0.815, rotation: 0 },
        { x: 0.445, y: 0.855, rotation: 0 },
        { x: 0.444, y: 0.895, rotation: 0 }
    ],
    'SOUTH_RIGHT_ARROW': [
        { x: 0.505, y: 0.565, rotation: 90 },
        { x: 0.475, y: 0.570, rotation: 50 },
        { x: 0.455, y: 0.600, rotation: 20 },
    ]
}

export enum PedestrialPosition {
  EAST_NORTH = 'EAST_NORTH',
  EAST_SOUTH = 'EAST_SOUTH',

  WEST_NORTH = 'WEST_NORTH',
  WEST_SOUTH = 'WEST_SOUTH',

  NORTH_EAST = 'NORTH_EAST',
  NORTH_ISLAND = 'NORTH_ISLAND',
  NORTH_WEST = 'NORTH_WEST',

  SOUTH_EAST = 'SOUTH_EAST',
  SOUTH_ISLAND = 'SOUTH_ISLAND',
  SOUTH_WEST = 'SOUTH_WEST'
}

export const pedestrialPositions: Record<PedestrialPosition, QueuePosition> = {
    'EAST_NORTH':   { x: 0.530, y: 0.590, rotation: 0 },
    'EAST_SOUTH':   { x: 0.540, y: 0.480, rotation: 0 },
    'WEST_NORTH':   { x: 0.295, y: 0.570, rotation: 0 },
    'WEST_SOUTH':   { x: 0.300, y: 0.445, rotation: 0 },
    'NORTH_EAST':   { x: 0.465, y: 0.370, rotation: 0 },
    'NORTH_ISLAND': { x: 0.420, y: 0.370, rotation: 0 },
    'NORTH_WEST':   { x: 0.375, y: 0.370, rotation: 0 },

    'SOUTH_EAST':   { x: 0.470, y: 0.630, rotation: 0 },
    'SOUTH_ISLAND': { x: 0.400, y: 0.625, rotation: 0 },
    'SOUTH_WEST':   { x: 0.330, y: 0.625, rotation: 0 },
}