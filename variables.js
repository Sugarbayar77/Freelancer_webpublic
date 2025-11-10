// variables.js
const GOOEY_NAV_CONFIG = {
    items: [
        { label: "Ажил", href: "#jobs" },
        { label: "Үйлчилгээ", href: "#services" },
        { label: "Уралдаан", href: "#contests" }
    ],
    particleCount: 15, // Increased for more visibility
    particleDistances: [60, 20], // Adjusted for smaller buttons
    particleR: 70, // Adjusted for smaller buttons
    initialActiveIndex: 0,
    animationTime: 600, // Slightly longer for more visibility
    timeVariance: 250,
    colors: [1, 2, 3, 4, 1, 2, 3, 4], // More color variety
    particleSize: 14 // Smaller particles for smaller buttons
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GOOEY_NAV_CONFIG };
}