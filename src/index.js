// Entry point. Importing the modules only declares things; calling lv() runs the
// start-up code of every module in dependency order and returns the public API
// object, which the build exposes as the global `luckysheet`.
import { lv } from "./modules/124-lv.entry.js";

export default lv();
