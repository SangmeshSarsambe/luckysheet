import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { typeOf, ht } from "./099-ht.js";

    function Ks(e, n, t, l, a) {
        let o = {}, s, u;
        a == null ? (s = store.config,
            u = store.flowdata) : (s = store.luckysheetfile[sheetPosition(a)].config,
                u = store.luckysheetfile[sheetPosition(a)].data);
        let d = s.borderInfo;
        if (d != null && d.length > 0)
            for (let f = 0; f < d.length; f++) {
                let m = d[f].rangeType;
                if (m == "range") {
                    let g = d[f].borderType
                        , y = d[f].color
                        , v = d[f].style
                        , k = d[f].range;
                    for (let b = 0; b < k.length; b++) {
                        let w = k[b].row[0]
                            , x = k[b].row[1]
                            , C = k[b].column[0]
                            , S = k[b].column[1];
                        if (w < e && (w = e),
                            x > n && (x = n),
                            C < t && (C = t),
                            S > l && (S = l),
                            g == "border-left")
                            for (let _ = w; _ <= x; _++) {
                                if (s.rowhidden != null && s.rowhidden[_] != null)
                                    continue;
                                o[_ + "_" + C] == null && (o[_ + "_" + C] = {}),
                                    o[_ + "_" + C].l = {
                                        color: y,
                                        style: v
                                    };
                                let T = C - 1;
                                if (T >= 0 && o[_ + "_" + T])
                                    if (u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null) {
                                        let R = u[_][T]
                                            , I = s.merge[R.mc.r + "_" + R.mc.c];
                                        I.c + I.cs - 1 == T && (o[_ + "_" + T].r = {
                                            color: y,
                                            style: v
                                        })
                                    } else
                                        o[_ + "_" + T].r = {
                                            color: y,
                                            style: v
                                        };
                                let A = s.merge || {};
                                for (let R in A) {
                                    let { c: I, r: F, cs: N, rs: D } = A[R];
                                    C <= I + N - 1 && C > I && _ >= F && _ <= F + D - 1 && (o[_ + "_" + C].l = null)
                                }
                            }
                        else if (g == "border-right")
                            for (let _ = w; _ <= x; _++) {
                                if (s.rowhidden != null && s.rowhidden[_] != null)
                                    continue;
                                o[_ + "_" + S] == null && (o[_ + "_" + S] = {}),
                                    o[_ + "_" + S].r = {
                                        color: y,
                                        style: v
                                    };
                                let T = S + 1;
                                if (T < u[0].length && o[_ + "_" + T])
                                    if (u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null) {
                                        let R = u[_][T];
                                        s.merge[R.mc.r + "_" + R.mc.c].c == T && (o[_ + "_" + T].l = {
                                            color: y,
                                            style: v
                                        })
                                    } else
                                        o[_ + "_" + T].l = {
                                            color: y,
                                            style: v
                                        };
                                let A = s.merge || {};
                                for (let R in A) {
                                    let { c: I, r: F, cs: N, rs: D } = A[R];
                                    S < I + N - 1 && S >= I && _ >= F && _ <= F + D - 1 && (o[_ + "_" + S].r = null)
                                }
                            }
                        else if (g == "border-top") {
                            if (s.rowhidden != null && s.rowhidden[w] != null)
                                continue;
                            for (let _ = C; _ <= S; _++) {
                                o[w + "_" + _] == null && (o[w + "_" + _] = {}),
                                    o[w + "_" + _].t = {
                                        color: y,
                                        style: v
                                    };
                                let T = w - 1;
                                if (T >= 0 && o[T + "_" + _])
                                    if (u[T] != null && typeOf(u[T][_]) == "object" && u[T][_].mc != null) {
                                        let R = u[T][_]
                                            , I = s.merge[R.mc.r + "_" + R.mc.c];
                                        I.r + I.rs - 1 == T && (o[T + "_" + _].b = {
                                            color: y,
                                            style: v
                                        })
                                    } else
                                        o[T + "_" + _].b = {
                                            color: y,
                                            style: v
                                        };
                                let A = s.merge || {};
                                for (let R in A) {
                                    let { c: I, r: F, cs: N, rs: D } = A[R];
                                    w <= F + D - 1 && w > F && _ >= I && _ <= I + N - 1 && (o[w + "_" + _].t = null)
                                }
                            }
                        } else if (g == "border-bottom") {
                            if (s.rowhidden != null && s.rowhidden[x] != null)
                                continue;
                            for (let _ = C; _ <= S; _++) {
                                o[x + "_" + _] == null && (o[x + "_" + _] = {}),
                                    o[x + "_" + _].b = {
                                        color: y,
                                        style: v
                                    };
                                let T = x + 1;
                                if (T < u.length && o[T + "_" + _])
                                    if (u[T] != null && typeOf(u[T][_]) == "object" && u[T][_].mc != null) {
                                        let R = u[T][_];
                                        s.merge[R.mc.r + "_" + R.mc.c].r == T && (o[T + "_" + _].t = {
                                            color: y,
                                            style: v
                                        })
                                    } else
                                        o[T + "_" + _].t = {
                                            color: y,
                                            style: v
                                        };
                                let A = s.merge || {};
                                for (let R in A) {
                                    let { c: I, r: F, cs: N, rs: D } = A[R];
                                    x < F + D - 1 && x >= F && _ >= I && _ <= I + N - 1 && (o[x + "_" + _].b = null)
                                }
                            }
                        } else if (g == "border-all") {
                            for (let _ = w; _ <= x; _++)
                                if (!(s.rowhidden != null && s.rowhidden[_] != null))
                                    for (let T = C; T <= S; T++) {
                                        if (u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null) {
                                            let A = u[_][T]
                                                , R = s.merge[A.mc.r + "_" + A.mc.c];
                                            R.r == _ && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].t = {
                                                    color: y,
                                                    style: v
                                                }),
                                                R.r + R.rs - 1 == _ && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].b = {
                                                        color: y,
                                                        style: v
                                                    }),
                                                R.c == T && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].l = {
                                                        color: y,
                                                        style: v
                                                    }),
                                                R.c + R.cs - 1 == T && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].r = {
                                                        color: y,
                                                        style: v
                                                    })
                                        } else
                                            o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].l = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].r = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].t = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].b = {
                                                    color: y,
                                                    style: v
                                                };
                                        if (_ == w) {
                                            let A = w - 1;
                                            if (A >= 0 && o[A + "_" + T])
                                                if (u[A] != null && typeOf(u[A][T]) == "object" && u[A][T].mc != null) {
                                                    let R = u[A][T]
                                                        , I = s.merge[R.mc.r + "_" + R.mc.c];
                                                    I.r + I.rs - 1 == A && (o[A + "_" + T].b = {
                                                        color: y,
                                                        style: v
                                                    })
                                                } else
                                                    o[A + "_" + T].b = {
                                                        color: y,
                                                        style: v
                                                    }
                                        }
                                        if (_ == x) {
                                            let A = x + 1;
                                            if (A < u.length && o[A + "_" + T])
                                                if (u[A] != null && typeOf(u[A][T]) == "object" && u[A][T].mc != null) {
                                                    let R = u[A][T];
                                                    s.merge[R.mc.r + "_" + R.mc.c].r == A && (o[A + "_" + T].t = {
                                                        color: y,
                                                        style: v
                                                    })
                                                } else
                                                    o[A + "_" + T].t = {
                                                        color: y,
                                                        style: v
                                                    }
                                        }
                                        if (T == C) {
                                            let A = C - 1;
                                            if (A >= 0 && o[_ + "_" + A])
                                                if (u[_] != null && typeOf(u[_][A]) == "object" && u[_][A].mc != null) {
                                                    let R = u[_][A]
                                                        , I = s.merge[R.mc.r + "_" + R.mc.c];
                                                    I.c + I.cs - 1 == A && (o[_ + "_" + A].r = {
                                                        color: y,
                                                        style: v
                                                    })
                                                } else
                                                    o[_ + "_" + A].r = {
                                                        color: y,
                                                        style: v
                                                    }
                                        }
                                        if (T == S) {
                                            let A = S + 1;
                                            if (A < u[0].length && o[_ + "_" + A])
                                                if (u[_] != null && typeOf(u[_][A]) == "object" && u[_][A].mc != null) {
                                                    let R = u[_][A];
                                                    s.merge[R.mc.r + "_" + R.mc.c].c == A && (o[_ + "_" + A].l = {
                                                        color: y,
                                                        style: v
                                                    })
                                                } else
                                                    o[_ + "_" + A].l = {
                                                        color: y,
                                                        style: v
                                                    }
                                        }
                                    }
                        } else if (g == "border-outside") {
                            for (let _ = w; _ <= x; _++)
                                if (!(s.rowhidden != null && s.rowhidden[_] != null)) {
                                    for (let T = C; T <= S; T++)
                                        if (_ == w || _ == x || T == C || T == S) {
                                            if (_ == w) {
                                                o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].t = {
                                                        color: y,
                                                        style: v
                                                    };
                                                let A = w - 1;
                                                if (A >= 0 && o[A + "_" + T])
                                                    if (u[A] != null && typeOf(u[A][T]) == "object" && u[A][T].mc != null) {
                                                        let R = u[A][T]
                                                            , I = s.merge[R.mc.r + "_" + R.mc.c];
                                                        I.r + I.rs - 1 == A && (o[A + "_" + T].b = {
                                                            color: y,
                                                            style: v
                                                        })
                                                    } else
                                                        o[A + "_" + T].b = {
                                                            color: y,
                                                            style: v
                                                        }
                                            }
                                            if (_ == x) {
                                                o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].b = {
                                                        color: y,
                                                        style: v
                                                    };
                                                let A = x + 1;
                                                if (A < u.length && o[A + "_" + T])
                                                    if (u[A] != null && typeOf(u[A][T]) == "object" && u[A][T].mc != null) {
                                                        let R = u[A][T];
                                                        s.merge[R.mc.r + "_" + R.mc.c].r == A && (o[A + "_" + T].t = {
                                                            color: y,
                                                            style: v
                                                        })
                                                    } else
                                                        o[A + "_" + T].t = {
                                                            color: y,
                                                            style: v
                                                        }
                                            }
                                            if (T == C) {
                                                o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].l = {
                                                        color: y,
                                                        style: v
                                                    };
                                                let A = C - 1;
                                                if (A >= 0 && o[_ + "_" + A])
                                                    if (u[_] != null && typeOf(u[_][A]) == "object" && u[_][A].mc != null) {
                                                        let R = u[_][A]
                                                            , I = s.merge[R.mc.r + "_" + R.mc.c];
                                                        I.c + I.cs - 1 == A && (o[_ + "_" + A].r = {
                                                            color: y,
                                                            style: v
                                                        })
                                                    } else
                                                        o[_ + "_" + A].r = {
                                                            color: y,
                                                            style: v
                                                        }
                                            }
                                            if (T == S) {
                                                o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].r = {
                                                        color: y,
                                                        style: v
                                                    };
                                                let A = S + 1;
                                                if (A < u[0].length && o[_ + "_" + A])
                                                    if (u[_] != null && typeOf(u[_][A]) == "object" && u[_][A].mc != null) {
                                                        let R = u[_][A];
                                                        s.merge[R.mc.r + "_" + R.mc.c].c == A && (o[_ + "_" + A].l = {
                                                            color: y,
                                                            style: v
                                                        })
                                                    } else
                                                        o[_ + "_" + A].l = {
                                                            color: y,
                                                            style: v
                                                        }
                                            }
                                        }
                                }
                        } else if (g == "border-inside") {
                            for (let _ = w; _ <= x; _++)
                                if (!(s.rowhidden != null && s.rowhidden[_] != null))
                                    for (let T = C; T <= S; T++)
                                        if (_ == w && T == C)
                                            u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null || (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].r = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].b = {
                                                    color: y,
                                                    style: v
                                                });
                                        else if (_ == x && T == C)
                                            u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null || (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].r = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].t = {
                                                    color: y,
                                                    style: v
                                                });
                                        else if (_ == w && T == S)
                                            u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null || (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].l = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].b = {
                                                    color: y,
                                                    style: v
                                                });
                                        else if (_ == x && T == S)
                                            u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null || (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].l = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].t = {
                                                    color: y,
                                                    style: v
                                                });
                                        else if (_ == w)
                                            if (u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null) {
                                                let A = u[_][T]
                                                    , R = s.merge[A.mc.r + "_" + A.mc.c];
                                                R.c == T ? (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].l = {
                                                        color: y,
                                                        style: v
                                                    }) : R.c + R.cs - 1 == T && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                        o[_ + "_" + T].r = {
                                                            color: y,
                                                            style: v
                                                        })
                                            } else
                                                o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].l = {
                                                        color: y,
                                                        style: v
                                                    },
                                                    o[_ + "_" + T].r = {
                                                        color: y,
                                                        style: v
                                                    },
                                                    o[_ + "_" + T].b = {
                                                        color: y,
                                                        style: v
                                                    };
                                        else if (_ == x)
                                            if (u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null) {
                                                let A = u[_][T]
                                                    , R = s.merge[A.mc.r + "_" + A.mc.c];
                                                R.c == T ? (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].l = {
                                                        color: y,
                                                        style: v
                                                    }) : R.c + R.cs - 1 == T && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                        o[_ + "_" + T].r = {
                                                            color: y,
                                                            style: v
                                                        })
                                            } else
                                                o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].l = {
                                                        color: y,
                                                        style: v
                                                    },
                                                    o[_ + "_" + T].r = {
                                                        color: y,
                                                        style: v
                                                    },
                                                    o[_ + "_" + T].t = {
                                                        color: y,
                                                        style: v
                                                    };
                                        else if (T == C)
                                            if (u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null) {
                                                let A = u[_][T]
                                                    , R = s.merge[A.mc.r + "_" + A.mc.c];
                                                R.r == _ ? (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].t = {
                                                        color: y,
                                                        style: v
                                                    }) : R.r + R.rs - 1 == _ && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                        o[_ + "_" + T].b = {
                                                            color: y,
                                                            style: v
                                                        })
                                            } else
                                                o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].r = {
                                                        color: y,
                                                        style: v
                                                    },
                                                    o[_ + "_" + T].t = {
                                                        color: y,
                                                        style: v
                                                    },
                                                    o[_ + "_" + T].b = {
                                                        color: y,
                                                        style: v
                                                    };
                                        else if (T == S)
                                            if (u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null) {
                                                let A = u[_][T]
                                                    , R = s.merge[A.mc.r + "_" + A.mc.c];
                                                R.r == _ ? (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].t = {
                                                        color: y,
                                                        style: v
                                                    }) : R.r + R.rs - 1 == _ && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                        o[_ + "_" + T].b = {
                                                            color: y,
                                                            style: v
                                                        })
                                            } else
                                                o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].l = {
                                                        color: y,
                                                        style: v
                                                    },
                                                    o[_ + "_" + T].t = {
                                                        color: y,
                                                        style: v
                                                    },
                                                    o[_ + "_" + T].b = {
                                                        color: y,
                                                        style: v
                                                    };
                                        else if (u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null) {
                                            let A = u[_][T]
                                                , R = s.merge[A.mc.r + "_" + A.mc.c];
                                            R.r == _ ? (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].t = {
                                                    color: y,
                                                    style: v
                                                }) : R.r + R.rs - 1 == _ && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].b = {
                                                        color: y,
                                                        style: v
                                                    }),
                                                R.c == T ? (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].l = {
                                                        color: y,
                                                        style: v
                                                    }) : R.c + R.cs - 1 == T && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                        o[_ + "_" + T].r = {
                                                            color: y,
                                                            style: v
                                                        })
                                        } else
                                            o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].l = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].r = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].t = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].b = {
                                                    color: y,
                                                    style: v
                                                }
                        } else if (g == "border-horizontal") {
                            for (let _ = w; _ <= x; _++)
                                if (!(s.rowhidden != null && s.rowhidden[_] != null))
                                    for (let T = C; T <= S; T++)
                                        if (_ == w)
                                            u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null || (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].b = {
                                                    color: y,
                                                    style: v
                                                });
                                        else if (_ == x)
                                            u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null || (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].t = {
                                                    color: y,
                                                    style: v
                                                });
                                        else if (u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null) {
                                            let A = u[_][T]
                                                , R = s.merge[A.mc.r + "_" + A.mc.c];
                                            R.r == _ ? (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].t = {
                                                    color: y,
                                                    style: v
                                                }) : R.r + R.rs - 1 == _ && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].b = {
                                                        color: y,
                                                        style: v
                                                    })
                                        } else
                                            o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].t = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].b = {
                                                    color: y,
                                                    style: v
                                                }
                        } else if (g == "border-vertical") {
                            for (let _ = w; _ <= x; _++)
                                if (!(s.rowhidden != null && s.rowhidden[_] != null))
                                    for (let T = C; T <= S; T++)
                                        if (T == C)
                                            u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null || (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].r = {
                                                    color: y,
                                                    style: v
                                                });
                                        else if (T == S)
                                            u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null || (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].l = {
                                                    color: y,
                                                    style: v
                                                });
                                        else if (u[_] != null && typeOf(u[_][T]) == "object" && u[_][T].mc != null) {
                                            let A = u[_][T]
                                                , R = s.merge[A.mc.r + "_" + A.mc.c] || {};
                                            R.c == T ? (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].l = {
                                                    color: y,
                                                    style: v
                                                }) : R.c + R.cs - 1 == T && (o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                    o[_ + "_" + T].r = {
                                                        color: y,
                                                        style: v
                                                    })
                                        } else
                                            o[_ + "_" + T] == null && (o[_ + "_" + T] = {}),
                                                o[_ + "_" + T].l = {
                                                    color: y,
                                                    style: v
                                                },
                                                o[_ + "_" + T].r = {
                                                    color: y,
                                                    style: v
                                                }
                        } else if (g == "border-none") {
                            for (let _ = w; _ <= x; _++)
                                if (!(s.rowhidden != null && s.rowhidden[_] != null))
                                    for (let T = C; T <= S; T++) {
                                        if (o[_ + "_" + T] != null && delete o[_ + "_" + T],
                                            _ == w) {
                                            let A = w - 1;
                                            A >= 0 && o[A + "_" + T] && delete o[A + "_" + T].b
                                        }
                                        if (_ == x) {
                                            let A = x + 1;
                                            A < u.length && o[A + "_" + T] && delete o[A + "_" + T].t
                                        }
                                        if (T == C) {
                                            let A = C - 1;
                                            A >= 0 && o[_ + "_" + A] && delete o[_ + "_" + A].r
                                        }
                                        if (T == S) {
                                            let A = S + 1;
                                            A < u[0].length && o[_ + "_" + A] && delete o[_ + "_" + A].l
                                        }
                                    }
                        }
                    }
                } else if (m == "cell") {
                    let g = d[f].value
                        , y = g.row_index
                        , v = g.col_index;
                    if (y < e || y > n || v < t || v > l || s.rowhidden != null && s.rowhidden[y] != null)
                        continue;
                    if (g.l != null || g.r != null || g.t != null || g.b != null)
                        if (o[y + "_" + v] == null && (o[y + "_" + v] = {}),
                            u[y] != null && typeOf(u[y][v]) == "object" && u[y][v].mc != null) {
                            let k = u[y][v]
                                , b = s.merge[k.mc.r + "_" + k.mc.c] || {};
                            if (g.l != null && v == b.c) {
                                o[y + "_" + v].l = {
                                    color: g.l.color,
                                    style: g.l.style
                                };
                                let w = v - 1;
                                if (w >= 0 && o[y + "_" + w])
                                    if (u[y] != null && typeOf(u[y][w]) == "object" && u[y][w].mc != null) {
                                        let x = u[y][w]
                                            , C = s.merge[x.mc.r + "_" + x.mc.c];
                                        C.c + C.cs - 1 == w && (o[y + "_" + w].r = {
                                            color: g.l.color,
                                            style: g.l.style
                                        })
                                    } else
                                        o[y + "_" + w].r = {
                                            color: g.l.color,
                                            style: g.l.style
                                        }
                            } else
                                o[y + "_" + v].l = null;
                            if (g.r != null && v == b.c + b.cs - 1) {
                                o[y + "_" + v].r = {
                                    color: g.r.color,
                                    style: g.r.style
                                };
                                let w = v + 1;
                                if (w < u[0].length && o[y + "_" + w])
                                    if (u[y] != null && typeOf(u[y][w]) == "object" && u[y][w].mc != null) {
                                        let x = u[y][w];
                                        s.merge[x.mc.r + "_" + x.mc.c].c == w && (o[y + "_" + w].l = {
                                            color: g.r.color,
                                            style: g.r.style
                                        })
                                    } else
                                        o[y + "_" + w].l = {
                                            color: g.r.color,
                                            style: g.r.style
                                        }
                            } else
                                o[y + "_" + v].r = null;
                            if (g.t != null && y == b.r) {
                                o[y + "_" + v].t = {
                                    color: g.t.color,
                                    style: g.t.style
                                };
                                let w = y - 1;
                                if (w >= 0 && o[w + "_" + v])
                                    if (u[w] != null && typeOf(u[w][v]) == "object" && u[w][v].mc != null) {
                                        let x = u[w][v]
                                            , C = s.merge[x.mc.r + "_" + x.mc.c];
                                        C.r + C.rs - 1 == w && (o[w + "_" + v].b = {
                                            color: g.t.color,
                                            style: g.t.style
                                        })
                                    } else
                                        o[w + "_" + v].b = {
                                            color: g.t.color,
                                            style: g.t.style
                                        }
                            } else
                                o[y + "_" + v].t = null;
                            if (g.b != null && y == b.r + b.rs - 1) {
                                o[y + "_" + v].b = {
                                    color: g.b.color,
                                    style: g.b.style
                                };
                                let w = y + 1;
                                if (w < u.length && o[w + "_" + v])
                                    if (u[w] != null && typeOf(u[w][v]) == "object" && u[w][v].mc != null) {
                                        let x = u[w][v];
                                        s.merge[x.mc.r + "_" + x.mc.c].r == w && (o[w + "_" + v].t = {
                                            color: g.b.color,
                                            style: g.b.style
                                        })
                                    } else
                                        o[w + "_" + v].t = {
                                            color: g.b.color,
                                            style: g.b.style
                                        }
                            } else
                                o[y + "_" + v].b = null
                        } else {
                            if (g.l != null) {
                                o[y + "_" + v].l = {
                                    color: g.l.color,
                                    style: g.l.style
                                };
                                let k = v - 1;
                                if (k >= 0 && o[y + "_" + k])
                                    if (u[y] != null && typeOf(u[y][k]) == "object" && u[y][k].mc != null) {
                                        let b = u[y][k]
                                            , w = s.merge[b.mc.r + "_" + b.mc.c];
                                        w.c + w.cs - 1 == k && (o[y + "_" + k].r = {
                                            color: g.l.color,
                                            style: g.l.style
                                        })
                                    } else
                                        o[y + "_" + k].r = {
                                            color: g.l.color,
                                            style: g.l.style
                                        }
                            } else
                                o[y + "_" + v].l = null;
                            if (g.r != null) {
                                o[y + "_" + v].r = {
                                    color: g.r.color,
                                    style: g.r.style
                                };
                                let k = v + 1;
                                if (k < u[0].length && o[y + "_" + k])
                                    if (u[y] != null && typeOf(u[y][k]) == "object" && u[y][k].mc != null) {
                                        let b = u[y][k];
                                        s.merge[b.mc.r + "_" + b.mc.c].c == k && (o[y + "_" + k].l = {
                                            color: g.r.color,
                                            style: g.r.style
                                        })
                                    } else
                                        o[y + "_" + k].l = {
                                            color: g.r.color,
                                            style: g.r.style
                                        }
                            } else
                                o[y + "_" + v].r = null;
                            if (g.t != null) {
                                o[y + "_" + v].t = {
                                    color: g.t.color,
                                    style: g.t.style
                                };
                                let k = y - 1;
                                if (k >= 0 && o[k + "_" + v])
                                    if (u[k] != null && typeOf(u[k][v]) == "object" && u[k][v].mc != null) {
                                        let b = u[k][v]
                                            , w = s.merge[b.mc.r + "_" + b.mc.c];
                                        w.r + w.rs - 1 == k && (o[k + "_" + v].b = {
                                            color: g.t.color,
                                            style: g.t.style
                                        })
                                    } else
                                        o[k + "_" + v].b = {
                                            color: g.t.color,
                                            style: g.t.style
                                        }
                            } else
                                o[y + "_" + v].t = null;
                            if (g.b != null) {
                                o[y + "_" + v].b = {
                                    color: g.b.color,
                                    style: g.b.style
                                };
                                let k = y + 1;
                                if (k < u.length && o[k + "_" + v])
                                    if (u[k] != null && typeOf(u[k][v]) == "object" && u[k][v].mc != null) {
                                        let b = u[k][v];
                                        s.merge[b.mc.r + "_" + b.mc.c].r == k && (o[k + "_" + v].t = {
                                            color: g.b.color,
                                            style: g.b.style
                                        })
                                    } else
                                        o[k + "_" + v].t = {
                                            color: g.b.color,
                                            style: g.b.style
                                        }
                            } else
                                o[y + "_" + v].b = null
                        }
                    else
                        delete o[y + "_" + v]
                }
            }
        return o
    }
    // (custom) Border map for one block of a sheet plus a one-cell margin (a border can
    // come from the neighbouring cell). Same content as Ur() for every cell of the block.
    function lsBorderWindow(sheetIndex, r0, r1, c0, c1) {
        let data = sheetIndex == null ? store.flowdata : store.luckysheetfile[sheetPosition(sheetIndex)].data;
        if (!data || !data[0])
            return Ur(sheetIndex);
        return Ks(Math.max(0, r0 - 1), Math.min(data.length, r1 + 1), Math.max(0, c0 - 1), Math.min(data[0].length, c1 + 1), sheetIndex)
    }
    function Ur(e) {
        let n = {}, t, l;
        return e == null ? (t = store.config,
            l = store.flowdata) : (t = store.luckysheetfile[sheetPosition(e)].config,
                l = store.luckysheetfile[sheetPosition(e)].data),
            n = Ks(0, l.length, 0, l[0].length, e),
            n
    }
    var za = lazyInit(() => {
        Et();
        ht();
        Ze()
    }
    );

export { Ks, Ur, lsBorderWindow, za };
