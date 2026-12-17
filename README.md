# Resurface

Brings natural color back to blue or green underwater photos.

**Try it: https://resurface.feynmanstudio.com/**

Free, no account, no ads. Photos are processed on your own device and never uploaded.

![Before and after](share.jpg)

## Use it

1. Tap **Add photos** and pick up to 20 underwater photos.
2. Drag the line to compare before and after.
3. Fine-tune if you like. The tabs hold Restore (Strength, Warmth, Tint, Light), Adjust (Contrast, Highlights, Shadows), Color (Vivid, Reds, Blues) and Detail (Clarity, Sharpness). You can also crop, rotate and zoom.
4. Tap **Save photo**, or **Save all** if you opened several.

To keep it as an app on iPhone, open the link in Safari, tap Share, then **Add to Home Screen**. On Android, choose **Install** or **Add to Home screen** in the browser menu. After that it works offline.

The first page is a slideshow of the examples. It stops as soon as you touch anything, and the round button starts it again. It doesn't start by itself if your device asks for less motion or less data.

## Help test it

Email hello@feynmanstudio.com about:

- photos where the color looks wrong, especially purple water, odd skin tones or blown-out sand
- photos that won't open or won't save, with your phone model and browser

## How it works

Water absorbs red light first, which squeezes each color into a narrow part of the scale. Resurface measures the part that red, green and blue still use in each photo and stretches each one back out. It also finds open water and keeps it blue, and gently balances the reef, sand and fish towards neutral. Things that were already nearly white stay white, bright spots fade out softly instead of cutting to pure white, and a color that is almost missing is not boosted into noise. When red is nearly gone, it is rebuilt from the detail that green and blue still share. There is no AI model involved.

## Limits

- If a photo has almost no red left, it improves but won't look like a surface photo.
- Photos over 16 megapixels are saved slightly smaller.
- Saved copies leave out the date and location, so keep your originals.
- Photos only for now, no video.
- Visits are counted with [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/), without cookies. It sees that the page was opened, from which country, site and kind of device, and how fast it loaded. Photos and their names are never sent. A visit made offline isn't counted.

## Files

Plain HTML and JavaScript with no build step: `index.html` is the whole app and `sw.js` makes it work offline. When you change a file, also change the version in both.

## Credits

Example photos, all public domain:

- Green sea turtle: Dr. Robert Schroeder, [NOAA](https://www.noaa.gov/media/digital-library-photo/pl23reef5001jpg)
- CC0 via rawpixel: [clownfish](https://www.rawpixel.com/image/6018892/photo-image-public-domain-ocean-nature), [soft coral](https://www.rawpixel.com/image/5925174/photo-image-public-domain-blue-ocean), [reef fish](https://www.rawpixel.com/image/5921498/photo-image-public-domain-blue-ocean), [blue tang](https://www.rawpixel.com/image/6038143/photo-image-public-domain-nature-cute), [butterflyfish](https://www.rawpixel.com/image/6020768/photo-image-public-domain-nature-cute), [anemone reef](https://www.rawpixel.com/image/5920511/photo-image-public-domain-blue-ocean), [hanging coral](https://www.rawpixel.com/image/5906090/photo-image-public-domain-green-wave), [pillar coral](https://www.rawpixel.com/image/5952450/free-public-domain-cc0-photo), [busy reef](https://www.rawpixel.com/image/6030355/photo-image-public-domain-blue-nature)
- CC0 via WordPress Photos: [blacktip reef sharks](https://wordpress.org/photos/photo/5396961b51/) by Faisal Ahammad, [orange coral](https://wordpress.org/photos/photo/72869e7e80/) by Elena Zheng

Font: Figtree, under the SIL Open Font License (`FONT-LICENSE.txt`).
