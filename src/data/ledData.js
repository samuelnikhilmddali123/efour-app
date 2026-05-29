export const LED_LOCATIONS = [
    {
        id: 'loc1',
        locationName: "Benz Circle",
        description: "Primary traffic hub with maximum visibility.",
        image: 'https://images.unsplash.com/photo-1545147986-a9d6f2bb03b5?auto=format&fit=crop&q=80&w=800',
        screens: [
            {
                screenId: "BENZ_A",
                name: "Benz Circle - Screen A",
                facingDirection: "RIGHT_FLOW",
                trafficFlow: "RIGHT",
                visibilitySide: "Vehicles moving right side",
                previewImage: 'https://images.unsplash.com/photo-1562619425-c307bb83bc42?auto=format&fit=crop&q=80&w=800',
                availability: "Available",
                pricing: "₹500/hr"
            },
            {
                screenId: "BENZ_B",
                name: "Benz Circle - Screen B",
                facingDirection: "LEFT_FLOW",
                trafficFlow: "LEFT",
                visibilitySide: "Vehicles moving left side",
                previewImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
                availability: "Available",
                pricing: "₹450/hr"
            }
        ]
    },
    {
        id: 'loc2',
        locationName: "MG Road",
        description: "Commercial heart of the city with high footfall.",
        image: 'https://images.unsplash.com/photo-1566438480900-0609be27a4be?auto=format&fit=crop&q=80&w=800',
        screens: [
            {
                screenId: "MG_A",
                name: "MG Road - Screen A",
                facingDirection: "RIGHT_FLOW",
                trafficFlow: "RIGHT",
                visibilitySide: "Vehicles moving right side",
                previewImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=800',
                availability: "Available",
                pricing: "₹600/hr"
            },
            {
                screenId: "MG_B",
                name: "MG Road - Screen B",
                facingDirection: "LEFT_FLOW",
                trafficFlow: "LEFT",
                visibilitySide: "Vehicles moving left side",
                previewImage: 'https://images.unsplash.com/photo-1554629947-334ff61d85dc?auto=format&fit=crop&q=80&w=800',
                availability: "Available",
                pricing: "₹550/hr"
            }
        ]
    },
    {
        id: 'loc3',
        locationName: "Ramavarappadu",
        description: "Strategic entry point to the city.",
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800',
        screens: [
            {
                screenId: "RAMA_A",
                name: "Ramavarappadu - Screen A",
                facingDirection: "RIGHT_FLOW",
                trafficFlow: "RIGHT",
                visibilitySide: "Vehicles moving right side",
                previewImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800',
                availability: "Available",
                pricing: "₹400/hr"
            },
            {
                screenId: "RAMA_B",
                name: "Ramavarappadu - Screen B",
                facingDirection: "LEFT_FLOW",
                trafficFlow: "LEFT",
                visibilitySide: "Vehicles moving left side",
                previewImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800',
                availability: "Available",
                pricing: "₹380/hr"
            }
        ]
    }
];
