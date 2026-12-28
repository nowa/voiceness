// The phones, and the poses of the ones that fold. Sizes are points on iOS and dp on Android.
import { S } from "../store.js";

/*
 * nav     bars: titles above and a tab bar below. strip: iPhone Duo has all of it in a narrow column at the right.
 *         rail: Android has it at the left from 600 dp on.
 * columns the width of the first one of two columns; without it there is one.
 * fold    x: the device is a book, and columns meet at the fold. y: its lower half lies on the table.
 * scape   how wide the pictures of the statistics can be.
 */
const DEVICES = {
  ios: {
    phone: { w: 402, h: 874, nav: "bars", scape: 350 },
    closed: { w: 466, h: 678, nav: "strip", scape: 350 },
    open: { w: 951, h: 669, nav: "strip", columns: 360, scape: 450 },
    tall: { w: 669, h: 951, nav: "bars", scape: 600 },
    book: { w: 951, h: 669, nav: "strip", columns: 455, fold: "x", scape: 345 },
    table: { w: 669, h: 951, nav: "bars", fold: "y", scape: 600 },
  },
  android: {
    phone: { w: 412, h: 892, nav: "bars", scape: 362 },
    closed: { w: 480, h: 768, nav: "bars", scape: 440 },
    open: { w: 1024, h: 768, nav: "rail", columns: 360, scape: 490 },
    square: { w: 802, h: 802, nav: "rail", scape: 600 },
    book: { w: 1024, h: 768, nav: "rail", columns: 404, fold: "x", scape: 460 },
    table: { w: 768, h: 1024, nav: "bars", fold: "y", scape: 640 },
  },
};

export const posesOf = (platform) => Object.keys(DEVICES[platform] || {});
// Lock screen, notifications and Control Center are drawn by the system. How they look on a phone that folds is not ours.
export const pose = () => (S.screen !== "menu" && posesOf(S.platform).includes(S.pose) ? S.pose : "phone");
export const device = () => DEVICES[S.platform][pose()];
export const isFolding = () => pose() !== "phone";
/** Apple does not list an Action button for iPhone Duo. Control Center starts the recording there. */
export const isDuo = () => S.platform === "ios" && isFolding();
