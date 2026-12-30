mapboxgl.accessToken = mapAccessToken;

// Default location: New Delhi
const defaultLocation = [77.209, 28.6139];

// Check coordinates
const hasCoordinates =
    Array.isArray(coordinates) &&
    coordinates.length === 2 &&
    coordinates.every(Number.isFinite);

// Select map location
const mapLocation = hasCoordinates
    ? coordinates
    : defaultLocation;

// Create Map
const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: mapLocation,
    zoom: 9
});

// Add marker with popup
new mapboxgl.Marker({ color: "red" })
    .setLngLat(mapLocation)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 })
            .setHTML(`
                <h4>${listing.title}</h4>
                <p>Exact location will be provided after booking !</p>
            `)
    )
    .addTo(map);