// Local asset mapping for ride images
export const RIDE_IMAGES = {
    '2D THEATRE': { uri: 'https://via.placeholder.com/150' },
    '360 ride': { uri: 'https://via.placeholder.com/150' },
    'BASKET BALL': { uri: 'https://via.placeholder.com/150' },
    'BOUNCY': { uri: 'https://via.placeholder.com/150' },
    'GUN SHOOT': { uri: 'https://via.placeholder.com/150' },
    'M. COLUMBUS': { uri: 'https://via.placeholder.com/150' },
    'ROCKET EJECTOR': { uri: 'https://via.placeholder.com/150' },
    'ROPE COURSE': { uri: 'https://via.placeholder.com/150' },
    'SAMBA BALLOON': { uri: 'https://via.placeholder.com/150' },
    'SUN @ MOON ride': { uri: 'https://via.placeholder.com/150' },
    'SURFER RIDE': { uri: 'https://via.placeholder.com/150' },
    'TL train': { uri: 'https://via.placeholder.com/150' },
    'TRAMPOLINE': { uri: 'https://via.placeholder.com/150' },
    'ZIP BIKE': { uri: 'https://via.placeholder.com/150' },
    'bUMPING CARS double': { uri: 'https://via.placeholder.com/150' },
    'bUMPING CARS single': { uri: 'https://via.placeholder.com/150' },
    'battery car ride': { uri: 'https://via.placeholder.com/150' },
    'break-dance-ride-': { uri: 'https://via.placeholder.com/150' },
    'bull ride': { uri: 'https://via.placeholder.com/150' },
    'e three bus ride': { uri: 'https://via.placeholder.com/150' },
    'melt down': { uri: 'https://via.placeholder.com/150' },
};

export const RIDE_DATA = Object.keys(RIDE_IMAGES).map((key, i) => ({
    id: i.toString(),
    title: key.toUpperCase(),
    time: '12m',
    price: '₹100',
    unit: '1 Unit',
    imageSource: RIDE_IMAGES[key],
}));

