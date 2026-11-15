import { lazyCommonJs } from "./000-runtime-header.js";
import { hn } from "./016-gs.vendor-pako-1.js";
import { Qi } from "./018-Qi.vendor-pako-3.js";
import { _s, xs } from "./019-_s.vendor-pako-4.js";
import { Mh } from "./020-Eh.vendor-pako-5.js";
import { Ls, xd } from "./022-Ls.vendor-pako-7.js";
import { Td } from "./023-Td.vendor-pako-8.js";

    var $d = lazyCommonJs(bi => {
        "use strict";
        var Ia = xd()
            , ki = hn()
            , fo = xs()
            , bl = Ls()
            , zs = Qi()
            , $2 = _s()
            , I2 = Td()
            , Sd = Object.prototype.toString;
        function ta(e) {
            if (!(this instanceof ta))
                return new ta(e);
            this.options = ki.assign({
                chunkSize: 16384,
                windowBits: 0,
                to: ""
            }, e || {});
            var n = this.options;
            n.raw && n.windowBits >= 0 && n.windowBits < 16 && (n.windowBits = -n.windowBits,
                n.windowBits === 0 && (n.windowBits = -15)),
                n.windowBits >= 0 && n.windowBits < 16 && !(e && e.windowBits) && (n.windowBits += 32),
                n.windowBits > 15 && n.windowBits < 48 && (n.windowBits & 15) == 0 && (n.windowBits |= 15),
                this.err = 0,
                this.msg = "",
                this.ended = !1,
                this.chunks = [],
                this.strm = new $2,
                this.strm.avail_out = 0;
            var t = Ia.inflateInit2(this.strm, n.windowBits);
            if (t !== bl.Z_OK)
                throw new Error(zs[t]);
            if (this.header = new I2,
                Ia.inflateGetHeader(this.strm, this.header),
                n.dictionary && (typeof n.dictionary == "string" ? n.dictionary = fo.string2buf(n.dictionary) : Sd.call(n.dictionary) === "[object ArrayBuffer]" && (n.dictionary = new Uint8Array(n.dictionary)),
                    n.raw && (t = Ia.inflateSetDictionary(this.strm, n.dictionary),
                        t !== bl.Z_OK)))
                throw new Error(zs[t])
        }
        ta.prototype.push = function (e, n) {
            var t = this.strm, l = this.options.chunkSize, a = this.options.dictionary, o, s, u, d, f, m = !1;
            if (this.ended)
                return !1;
            s = n === ~~n ? n : n === !0 ? bl.Z_FINISH : bl.Z_NO_FLUSH,
                typeof e == "string" ? t.input = fo.binstring2buf(e) : Sd.call(e) === "[object ArrayBuffer]" ? t.input = new Uint8Array(e) : t.input = e,
                t.next_in = 0,
                t.avail_in = t.input.length;
            do {
                if (t.avail_out === 0 && (t.output = new ki.Buf8(l),
                    t.next_out = 0,
                    t.avail_out = l),
                    o = Ia.inflate(t, bl.Z_NO_FLUSH),
                    o === bl.Z_NEED_DICT && a && (o = Ia.inflateSetDictionary(this.strm, a)),
                    o === bl.Z_BUF_ERROR && m === !0 && (o = bl.Z_OK,
                        m = !1),
                    o !== bl.Z_STREAM_END && o !== bl.Z_OK)
                    return this.onEnd(o),
                        this.ended = !0,
                        !1;
                t.next_out && (t.avail_out === 0 || o === bl.Z_STREAM_END || t.avail_in === 0 && (s === bl.Z_FINISH || s === bl.Z_SYNC_FLUSH)) && (this.options.to === "string" ? (u = fo.utf8border(t.output, t.next_out),
                    d = t.next_out - u,
                    f = fo.buf2string(t.output, u),
                    t.next_out = d,
                    t.avail_out = l - d,
                    d && ki.arraySet(t.output, t.output, u, d, 0),
                    this.onData(f)) : this.onData(ki.shrinkBuf(t.output, t.next_out))),
                    t.avail_in === 0 && t.avail_out === 0 && (m = !0)
            } while ((t.avail_in > 0 || t.avail_out === 0) && o !== bl.Z_STREAM_END);
            return o === bl.Z_STREAM_END && (s = bl.Z_FINISH),
                s === bl.Z_FINISH ? (o = Ia.inflateEnd(this.strm),
                    this.onEnd(o),
                    this.ended = !0,
                    o === bl.Z_OK) : (s === bl.Z_SYNC_FLUSH && (this.onEnd(bl.Z_OK),
                        t.avail_out = 0),
                        !0)
        }
            ;
        ta.prototype.onData = function (e) {
            this.chunks.push(e)
        }
            ;
        ta.prototype.onEnd = function (e) {
            e === bl.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = ki.flattenChunks(this.chunks)),
                this.chunks = [],
                this.err = e,
                this.msg = this.strm.msg
        }
            ;
        function Os(e, n) {
            var t = new ta(n);
            if (t.push(e, !0),
                t.err)
                throw t.msg || zs[t.err];
            return t.result
        }
        function R2(e, n) {
            return n = n || {},
                n.raw = !0,
                Os(e, n)
        }
        bi.Inflate = ta;
        bi.inflate = Os;
        bi.inflateRaw = R2;
        bi.ungzip = Os
    }
    );
    var Ad = lazyCommonJs((Qv, Rd) => {
        "use strict";
        var A2 = hn().assign
            , D2 = Mh()
            , M2 = $d()
            , F2 = Ls()
            , Id = {};
        A2(Id, D2, M2, F2);
        Rd.exports = Id
    }
    );

export { Ad };
