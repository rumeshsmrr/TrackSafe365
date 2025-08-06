const { PollingWatchKind } = require("typescript");

/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}"], // <-- This targets the Expo Router 'app' folder
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#0F1322", // Indigo 600
        secondary: "#93D5E1", // Gray 200
      },
      fontFamily: {
        hostGrotesk: [
          "HostGrotesk-Regular",
          "HostGrotesk-Bold",
          "HostGrotesk-Italic",
          "HostGrotesk-BoldItalic",
          "HostGrotesk-Light",
          "HostGrotesk-LightItalic",
          "HostGrotesk-Medium",
          "HostGrotesk-MediumItalic",
          "HostGrotesk-SemiBold",
          "HostGrotesk-SemiBoldItalic",
          "HostGrotesk-ExtraBold",
          "HostGrotesk-ExtraBoldItalic",
        ],
      },
    },
  },
  plugins: [],
};
