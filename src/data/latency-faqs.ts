export const faqs = [
  {
    q: 'How do I check mouse latency in a browser?',
    a: 'Open this page, click the pad at a relaxed pace 10 to 20 times, and read the last, average, and best values. Move the cursor across the pad for a second or two to get a polling rate estimate. The result covers the click reaching your computer and the next frame being drawn. It does not include the mouse itself.',
  },
  {
    q: 'Is this an input lag test?',
    a: 'Yes, in the everyday sense. It times input lag from the moment the operating system hands the click to the page until the next frame appears. Full input lag runs from your finger to the photons leaving the screen, and a phone camera is the only way to see all of it. This page measures the slice a browser can observe, and says so.',
  },
  {
    q: 'What is a normal event delivery time?',
    a: 'Under 2 ms is healthy. Between 2 and 4 ms is common on a busy computer. Above 4 ms means clicks sat in a queue before the page ran its code, which points to heavy background work, a throttled tab, or an extension inspecting input.',
  },
  {
    q: 'Why do the results change every time?',
    a: 'A click lands at a random point inside the screen refresh cycle, so the wait for the next frame shifts by up to one interval. Processor load and browser scheduling add noise on top. Average at least ten clicks, keep conditions steady, and compare averages rather than single readings.',
  },
  {
    q: 'How much does the monitor refresh rate matter?',
    a: 'It sets the floor. A 60 Hz screen can only show a new frame every 16.7 ms, a 144 Hz screen every 6.9 ms, and a 240 Hz screen every 4.2 ms. On a slow panel the frame wait is usually the largest part of the number, and no mouse can beat it.',
  },
  {
    q: 'Do 4000 Hz or 8000 Hz polling rates lower latency?',
    a: 'A little. The mouse reports on a fixed schedule, so a click waits for the next report: up to 8 ms at 125 Hz and up to 1 ms at 1000 Hz. Beyond 1000 Hz the remaining wait is already tiny, and browsers merge some input events, so the visible gain shrinks while processor cost rises.',
  },
  {
    q: 'Do wireless mice have more latency?',
    a: 'Modern 2.4 GHz gaming mice stay close to wired models. Bluetooth adds pairing and power-saving delays, so it usually reads slower. Test both connections with the camera method, note the connection in each run, and compare the medians.',
  },
  {
    q: 'Does this test measure reaction time?',
    a: 'No. Reaction time is your body answering a cue, and it changes by tens of milliseconds from click to click. That is far more than the few milliseconds that separate one mouse from another, so a click-when-you-see-a-light test measures you, not your hardware.',
  },
];
