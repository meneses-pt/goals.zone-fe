// RollerAds push notifications (zone 735652). Registered by their SDK (index.html) with this
// path and scope "/", which existing subscriptions are tied to, so neither can move.
//
// Isolation: the worker's code comes from push-sdk.com at run time and can change without a
// deploy here. It is only needed for push and notification clicks, so it is never allowed a
// fetch handler: with scope "/" that would let it see and answer every request the site makes.
// The guard runs before the import and can't be undone by it (non-configurable properties).
(function () {
    "use strict";
    var original = EventTarget.prototype.addEventListener;
    Object.defineProperty(EventTarget.prototype, "addEventListener", {
        configurable: false,
        writable: false,
        value: function (type) {
            // A bare addEventListener(...) call arrives with `this` undefined, and means self.
            var target = this == null ? self : this;
            if (target === self && String(type).toLowerCase() === "fetch") return undefined;
            return original.apply(target, arguments);
        },
    });
    Object.defineProperty(self, "onfetch", {
        configurable: false,
        get: function () { return null; },
        set: function () {},
    });
})();

self.opts = {
    zoneID: 735652,
    swDomain: "push-sdk.com",
}
importScripts("https://push-sdk.com/f/sw.js")
