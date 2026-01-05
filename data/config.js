const CONFIG = {
    appName: "Snackzilla",
    whatsappNumber: "233202525239", // Your number here
    currency: "GH₵",
    
    // TIME SETTINGS (24-hour format)
    // Example: Opens at 8:00 AM, Closes at 6:00 PM (18:00)
    openHour: 8, 
    closeHour: 18, 
    
    // MESSAGES
    statusMessages: {
        open: "KITCHEN IS LIVE. FEED THE BEAST.",
        closed: "THE BEAST IS SLEEPING. BACK AT 8 AM.",
        preorder: "PRE-ORDERS ONLY. DELIVERY TOMORROW."
    },

    // Force Store Open (Useful for testing late at night)
    // Set this to 'true' if you are coding at midnight and want to test the buttons
    debugOpen: false 
};