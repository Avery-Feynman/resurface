# Resurface

Brings natural color back to blue or green underwater photos.

**Try it: https://avery-feynman.github.io/resurface/**

Free, no account, no ads. Photos are processed on your own device and never uploaded.

![Before and after](share.jpg)

## Use it

1. Tap **Choose photos** and pick up to 20 underwater photos.
2. Drag the line to compare before and after.
3. Adjust Strength, Warmth, Tint or Light if you like. Tint moves between green and pink, which helps with green lake water.
4. Tap **Save photo**, or **Save all** if you opened several.

To keep it as an app on iPhone, open the link in Safari, tap Share, then **Add to Home Screen**. On Android, choose **Install** or **Add to Home screen** in the browser menu. After that it works offline.

## Help test it

Useful things to report under [Issues](https://github.com/Avery-Feynman/resurface/issues):

- photos where the color looks wrong, especially purple water, odd skin tones or blown-out sand
- photos that won't open or won't save, with your phone model and browser

Issues are public, so only attach photos you're happy for anyone to see.

## How it works

Water absorbs red light first, which squeezes each color into a narrow part of the scale. Resurface measures the part that red, green and blue still use in each photo and stretches each one back out. It also finds open water and keeps it blue, and gently balances the reef, sand and fish towards neutral. Things that were already nearly white stay white, bright spots fade out softly instead of cutting to pure white, and a color that is almost missing is not boosted into noise. When red is nearly gone, it is rebuilt from the detail that green and blue still share. There is no AI model involved.

## Limits

- If a photo has almost no red left, it improves but won't look like a surface photo.
- Photos over 16 megapixels are saved slightly smaller.
- Saved copies leave out the date and location, so keep your originals.
- Photos only for now, no video.

## Files

Plain HTML and JavaScript with no build step: `index.html` is the whole app and `sw.js` makes it work offline. When you change a file, also change the version in both.

## Credits

Example photo: NOAA diver and grey reef shark, Baker Island, 2023. Public domain, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:NOAA_diver_grey_reef_shark_Baker_Island_2023.png). Font: Familjen Grotesk, under the SIL Open Font License (`FONT-LICENSE.txt`).
