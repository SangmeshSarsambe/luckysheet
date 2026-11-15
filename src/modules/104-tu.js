import { lazyInit } from "./000-runtime-header.js";

    function vm(e, n, t) { }
    function My(e, n) {
        let t = new Blob([e], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        })
            , l = URL.createObjectURL(t)
            , a = document.createElement("a");
        a.href = l,
            a.download = n,
            a.click(),
            URL.revokeObjectURL(l)
    }
    function km(e, n, t) {
        let l = luckysheet.toJson();
        fetch(e, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(l)
        }).then(a => a.blob()).then(a => {
            let o = l.title + ".xlsx";
            My(a, o),
                n && n()
        }
        ).catch(a => {
            console.error("fetch error:", a),
                t && t()
        }
        )
    }
    var tu = lazyInit(() => { }
    );

export { km, tu, vm };
