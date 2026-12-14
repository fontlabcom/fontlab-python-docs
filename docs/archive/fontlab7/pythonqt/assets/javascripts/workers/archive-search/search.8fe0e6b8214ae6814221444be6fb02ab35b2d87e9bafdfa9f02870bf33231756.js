(() => {
	var ye = Object.create;
	var G = Object.defineProperty;
	var ve = Object.getOwnPropertyDescriptor;
	var xe = Object.getOwnPropertyNames;
	var Se = Object.getPrototypeOf,
		Te = Object.prototype.hasOwnProperty;
	var Qe = (t, e) => () => (
		e || t((e = { exports: {} }).exports, e), e.exports
	);
	var Ee = (t, e, r, n) => {
		if ((e && typeof e == "object") || typeof e == "function")
			for (let i of xe(e))
				!Te.call(t, i) &&
					i !== r &&
					G(t, i, {
						get: () => e[i],
						enumerable: !(n = ve(e, i)) || n.enumerable,
					});
		return t;
	};
	var be = (t, e, r) => (
		(r = t != null ? ye(Se(t)) : {}),
		Ee(
			e || !t || !t.__esModule
				? G(r, "default", { value: t, enumerable: !0 })
				: r,
			t,
		)
	);
	var Y = Qe((q, J) => {
		(function () {
			var t = function (e) {
				var r = new t.Builder();
				return (
					r.pipeline.add(t.trimmer, t.stopWordFilter, t.stemmer),
					r.searchPipeline.add(t.stemmer),
					e.call(r, r),
					r.build()
				);
			};
			t.version = "2.3.9";
			(t.utils = {}),
				(t.utils.warn = (function (e) {
					return function (r) {
						e.console && console.warn && console.warn(r);
					};
				})(this)),
				(t.utils.asString = function (e) {
					return e == null ? "" : e.toString();
				}),
				(t.utils.clone = function (e) {
					if (e == null) return e;
					for (
						var r = Object.create(null), n = Object.keys(e), i = 0;
						i < n.length;
						i++
					) {
						var s = n[i],
							o = e[s];
						if (Array.isArray(o)) {
							r[s] = o.slice();
							continue;
						}
						if (
							typeof o == "string" ||
							typeof o == "number" ||
							typeof o == "boolean"
						) {
							r[s] = o;
							continue;
						}
						throw new TypeError(
							"clone is not deep and does not support nested objects",
						);
					}
					return r;
				}),
				(t.FieldRef = function (e, r, n) {
					(this.docRef = e), (this.fieldName = r), (this._stringValue = n);
				}),
				(t.FieldRef.joiner = "/"),
				(t.FieldRef.fromString = function (e) {
					var r = e.indexOf(t.FieldRef.joiner);
					if (r === -1) throw "malformed field ref string";
					var n = e.slice(0, r),
						i = e.slice(r + 1);
					return new t.FieldRef(i, n, e);
				}),
				(t.FieldRef.prototype.toString = function () {
					return (
						this._stringValue == null &&
							(this._stringValue =
								this.fieldName + t.FieldRef.joiner + this.docRef),
						this._stringValue
					);
				});
			(t.Set = function (e) {
				if (((this.elements = Object.create(null)), e)) {
					this.length = e.length;
					for (var r = 0; r < this.length; r++) this.elements[e[r]] = !0;
				} else this.length = 0;
			}),
				(t.Set.complete = {
					intersect: function (e) {
						return e;
					},
					union: function () {
						return this;
					},
					contains: function () {
						return !0;
					},
				}),
				(t.Set.empty = {
					intersect: function () {
						return this;
					},
					union: function (e) {
						return e;
					},
					contains: function () {
						return !1;
					},
				}),
				(t.Set.prototype.contains = function (e) {
					return !!this.elements[e];
				}),
				(t.Set.prototype.intersect = function (e) {
					var r,
						n,
						i,
						s = [];
					if (e === t.Set.complete) return this;
					if (e === t.Set.empty) return e;
					this.length < e.length
						? ((r = this), (n = e))
						: ((r = e), (n = this)),
						(i = Object.keys(r.elements));
					for (var o = 0; o < i.length; o++) {
						var a = i[o];
						a in n.elements && s.push(a);
					}
					return new t.Set(s);
				}),
				(t.Set.prototype.union = function (e) {
					return e === t.Set.complete
						? t.Set.complete
						: e === t.Set.empty
							? this
							: new t.Set(
									Object.keys(this.elements).concat(Object.keys(e.elements)),
								);
				}),
				(t.idf = function (e, r) {
					var n = 0;
					for (var i in e) i != "_index" && (n += Object.keys(e[i]).length);
					var s = (r - n + 0.5) / (n + 0.5);
					return Math.log(1 + Math.abs(s));
				}),
				(t.Token = function (e, r) {
					(this.str = e || ""), (this.metadata = r || {});
				}),
				(t.Token.prototype.toString = function () {
					return this.str;
				}),
				(t.Token.prototype.update = function (e) {
					return ((this.str = e(this.str, this.metadata)), this);
				}),
				(t.Token.prototype.clone = function (e) {
					return (
						(e =
							e ||
							function (r) {
								return r;
							}),
						new t.Token(e(this.str, this.metadata), this.metadata)
					);
				});
			(t.tokenizer = function (e, r) {
				if (e == null || e == null) return [];
				if (Array.isArray(e))
					return e.map(function (p) {
						return new t.Token(
							t.utils.asString(p).toLowerCase(),
							t.utils.clone(r),
						);
					});
				for (
					var n = e.toString().toLowerCase(),
						i = n.length,
						s = [],
						o = 0,
						a = 0;
					o <= i;
					o++
				) {
					var u = n.charAt(o),
						c = o - a;
					if (u.match(t.tokenizer.separator) || o == i) {
						if (c > 0) {
							var l = t.utils.clone(r) || {};
							(l.position = [a, c]),
								(l.index = s.length),
								s.push(new t.Token(n.slice(a, o), l));
						}
						a = o + 1;
					}
				}
				return s;
			}),
				(t.tokenizer.separator = /[\s\-]+/);
			(t.Pipeline = function () {
				this._stack = [];
			}),
				(t.Pipeline.registeredFunctions = Object.create(null)),
				(t.Pipeline.registerFunction = function (e, r) {
					r in this.registeredFunctions &&
						t.utils.warn("Overwriting existing registered function: " + r),
						(e.label = r),
						(t.Pipeline.registeredFunctions[e.label] = e);
				}),
				(t.Pipeline.warnIfFunctionNotRegistered = function (e) {
					var r = e.label && e.label in this.registeredFunctions;
					r ||
						t.utils.warn(
							`Function is not registered with pipeline. This may cause problems when serialising the index.
`,
							e,
						);
				}),
				(t.Pipeline.load = function (e) {
					var r = new t.Pipeline();
					return (
						e.forEach(function (n) {
							var i = t.Pipeline.registeredFunctions[n];
							if (i) r.add(i);
							else throw new Error("Cannot load unregistered function: " + n);
						}),
						r
					);
				}),
				(t.Pipeline.prototype.add = function () {
					var e = Array.prototype.slice.call(arguments);
					e.forEach(function (r) {
						t.Pipeline.warnIfFunctionNotRegistered(r), this._stack.push(r);
					}, this);
				}),
				(t.Pipeline.prototype.after = function (e, r) {
					t.Pipeline.warnIfFunctionNotRegistered(r);
					var n = this._stack.indexOf(e);
					if (n == -1) throw new Error("Cannot find existingFn");
					(n = n + 1), this._stack.splice(n, 0, r);
				}),
				(t.Pipeline.prototype.before = function (e, r) {
					t.Pipeline.warnIfFunctionNotRegistered(r);
					var n = this._stack.indexOf(e);
					if (n == -1) throw new Error("Cannot find existingFn");
					this._stack.splice(n, 0, r);
				}),
				(t.Pipeline.prototype.remove = function (e) {
					var r = this._stack.indexOf(e);
					r != -1 && this._stack.splice(r, 1);
				}),
				(t.Pipeline.prototype.run = function (e) {
					for (var r = this._stack.length, n = 0; n < r; n++) {
						for (var i = this._stack[n], s = [], o = 0; o < e.length; o++) {
							var a = i(e[o], o, e);
							if (!(a == null || a === ""))
								if (Array.isArray(a))
									for (var u = 0; u < a.length; u++) s.push(a[u]);
								else s.push(a);
						}
						e = s;
					}
					return e;
				}),
				(t.Pipeline.prototype.runString = function (e, r) {
					var n = new t.Token(e, r);
					return this.run([n]).map(function (i) {
						return i.toString();
					});
				}),
				(t.Pipeline.prototype.reset = function () {
					this._stack = [];
				}),
				(t.Pipeline.prototype.toJSON = function () {
					return this._stack.map(function (e) {
						return (t.Pipeline.warnIfFunctionNotRegistered(e), e.label);
					});
				});
			(t.Vector = function (e) {
				(this._magnitude = 0), (this.elements = e || []);
			}),
				(t.Vector.prototype.positionForIndex = function (e) {
					if (this.elements.length == 0) return 0;
					for (
						var r = 0,
							n = this.elements.length / 2,
							i = n - r,
							s = Math.floor(i / 2),
							o = this.elements[s * 2];
						i > 1 && (o < e && (r = s), o > e && (n = s), o != e);
					)
						(i = n - r),
							(s = r + Math.floor(i / 2)),
							(o = this.elements[s * 2]);
					if (o == e || o > e) return s * 2;
					if (o < e) return (s + 1) * 2;
				}),
				(t.Vector.prototype.insert = function (e, r) {
					this.upsert(e, r, function () {
						throw "duplicate index";
					});
				}),
				(t.Vector.prototype.upsert = function (e, r, n) {
					this._magnitude = 0;
					var i = this.positionForIndex(e);
					this.elements[i] == e
						? (this.elements[i + 1] = n(this.elements[i + 1], r))
						: this.elements.splice(i, 0, e, r);
				}),
				(t.Vector.prototype.magnitude = function () {
					if (this._magnitude) return this._magnitude;
					for (var e = 0, r = this.elements.length, n = 1; n < r; n += 2) {
						var i = this.elements[n];
						e += i * i;
					}
					return (this._magnitude = Math.sqrt(e));
				}),
				(t.Vector.prototype.dot = function (e) {
					for (
						var r = 0,
							n = this.elements,
							i = e.elements,
							s = n.length,
							o = i.length,
							a = 0,
							u = 0,
							c = 0,
							l = 0;
						c < s && l < o;
					)
						(a = n[c]),
							(u = i[l]),
							a < u
								? (c += 2)
								: a > u
									? (l += 2)
									: a == u && ((r += n[c + 1] * i[l + 1]), (c += 2), (l += 2));
					return r;
				}),
				(t.Vector.prototype.similarity = function (e) {
					return this.dot(e) / this.magnitude() || 0;
				}),
				(t.Vector.prototype.toArray = function () {
					for (
						var e = new Array(this.elements.length / 2), r = 1, n = 0;
						r < this.elements.length;
						r += 2, n++
					)
						e[n] = this.elements[r];
					return e;
				}),
				(t.Vector.prototype.toJSON = function () {
					return this.elements;
				});
			(t.stemmer = (function () {
				var e = {
						ational: "ate",
						tional: "tion",
						enci: "ence",
						anci: "ance",
						izer: "ize",
						bli: "ble",
						alli: "al",
						entli: "ent",
						eli: "e",
						ousli: "ous",
						ization: "ize",
						ation: "ate",
						ator: "ate",
						alism: "al",
						iveness: "ive",
						fulness: "ful",
						ousness: "ous",
						aliti: "al",
						iviti: "ive",
						biliti: "ble",
						logi: "log",
					},
					r = {
						icate: "ic",
						ative: "",
						alize: "al",
						iciti: "ic",
						ical: "ic",
						ful: "",
						ness: "",
					},
					n = "[^aeiou]",
					i = "[aeiouy]",
					s = n + "[^aeiouy]*",
					o = i + "[aeiou]*",
					a = "^(" + s + ")?" + o + s,
					u = "^(" + s + ")?" + o + s + "(" + o + ")?$",
					c = "^(" + s + ")?" + o + s + o + s,
					l = "^(" + s + ")?" + i,
					p = new RegExp(a),
					f = new RegExp(c),
					v = new RegExp(u),
					m = new RegExp(l),
					x = /^(.+?)(ss|i)es$/,
					d = /^(.+?)([^s])s$/,
					y = /^(.+?)eed$/,
					T = /^(.+?)(ed|ing)$/,
					b = /.$/,
					L = /(at|bl|iz)$/,
					R = new RegExp("([^aeiouylsz])\\1$"),
					j = new RegExp("^" + s + i + "[^aeiouwxy]$"),
					F = /^(.+?[^aeiou])y$/,
					A =
						/^(.+?)(ational|tional|enci|anci|izer|bli|alli|entli|eli|ousli|ization|ation|ator|alism|iveness|fulness|ousness|aliti|iviti|biliti|logi)$/,
					N = /^(.+?)(icate|ative|alize|iciti|ical|ful|ness)$/,
					C =
						/^(.+?)(al|ance|ence|er|ic|able|ible|ant|ement|ment|ent|ou|ism|ate|iti|ous|ive|ize)$/,
					D = /^(.+?)(s|t)(ion)$/,
					P = /^(.+?)e$/,
					V = /ll$/,
					z = new RegExp("^" + s + i + "[^aeiouwxy]$"),
					M = function (h) {
						var S, k, w, g, Q, O, _;
						if (h.length < 3) return h;
						if (
							((w = h.substr(0, 1)),
							w == "y" && (h = w.toUpperCase() + h.substr(1)),
							(g = x),
							(Q = d),
							g.test(h)
								? (h = h.replace(g, "$1$2"))
								: Q.test(h) && (h = h.replace(Q, "$1$2")),
							(g = y),
							(Q = T),
							g.test(h))
						) {
							var E = g.exec(h);
							(g = p), g.test(E[1]) && ((g = b), (h = h.replace(g, "")));
						} else if (Q.test(h)) {
							var E = Q.exec(h);
							(S = E[1]),
								(Q = m),
								Q.test(S) &&
									((h = S),
									(Q = L),
									(O = R),
									(_ = j),
									Q.test(h)
										? (h = h + "e")
										: O.test(h)
											? ((g = b), (h = h.replace(g, "")))
											: _.test(h) && (h = h + "e"));
						}
						if (((g = F), g.test(h))) {
							var E = g.exec(h);
							(S = E[1]), (h = S + "i");
						}
						if (((g = A), g.test(h))) {
							var E = g.exec(h);
							(S = E[1]), (k = E[2]), (g = p), g.test(S) && (h = S + e[k]);
						}
						if (((g = N), g.test(h))) {
							var E = g.exec(h);
							(S = E[1]), (k = E[2]), (g = p), g.test(S) && (h = S + r[k]);
						}
						if (((g = C), (Q = D), g.test(h))) {
							var E = g.exec(h);
							(S = E[1]), (g = f), g.test(S) && (h = S);
						} else if (Q.test(h)) {
							var E = Q.exec(h);
							(S = E[1] + E[2]), (Q = f), Q.test(S) && (h = S);
						}
						if (((g = P), g.test(h))) {
							var E = g.exec(h);
							(S = E[1]),
								(g = f),
								(Q = v),
								(O = z),
								(g.test(S) || (Q.test(S) && !O.test(S))) && (h = S);
						}
						return (
							(g = V),
							(Q = f),
							g.test(h) && Q.test(h) && ((g = b), (h = h.replace(g, ""))),
							w == "y" && (h = w.toLowerCase() + h.substr(1)),
							h
						);
					};
				return function (I) {
					return I.update(M);
				};
			})()),
				t.Pipeline.registerFunction(t.stemmer, "stemmer");
			(t.generateStopWordFilter = function (e) {
				var r = e.reduce(function (n, i) {
					return ((n[i] = i), n);
				}, {});
				return function (n) {
					if (n && r[n.toString()] !== n.toString()) return n;
				};
			}),
				(t.stopWordFilter = t.generateStopWordFilter([
					"a",
					"able",
					"about",
					"across",
					"after",
					"all",
					"almost",
					"also",
					"am",
					"among",
					"an",
					"and",
					"any",
					"are",
					"as",
					"at",
					"be",
					"because",
					"been",
					"but",
					"by",
					"can",
					"cannot",
					"could",
					"dear",
					"did",
					"do",
					"does",
					"either",
					"else",
					"ever",
					"every",
					"for",
					"from",
					"get",
					"got",
					"had",
					"has",
					"have",
					"he",
					"her",
					"hers",
					"him",
					"his",
					"how",
					"however",
					"i",
					"if",
					"in",
					"into",
					"is",
					"it",
					"its",
					"just",
					"least",
					"let",
					"like",
					"likely",
					"may",
					"me",
					"might",
					"most",
					"must",
					"my",
					"neither",
					"no",
					"nor",
					"not",
					"of",
					"off",
					"often",
					"on",
					"only",
					"or",
					"other",
					"our",
					"own",
					"rather",
					"said",
					"say",
					"says",
					"she",
					"should",
					"since",
					"so",
					"some",
					"than",
					"that",
					"the",
					"their",
					"them",
					"then",
					"there",
					"these",
					"they",
					"this",
					"tis",
					"to",
					"too",
					"twas",
					"us",
					"wants",
					"was",
					"we",
					"were",
					"what",
					"when",
					"where",
					"which",
					"while",
					"who",
					"whom",
					"why",
					"will",
					"with",
					"would",
					"yet",
					"you",
					"your",
				])),
				t.Pipeline.registerFunction(t.stopWordFilter, "stopWordFilter");
			(t.trimmer = function (e) {
				return e.update(function (r) {
					return r.replace(/^\W+/, "").replace(/\W+$/, "");
				});
			}),
				t.Pipeline.registerFunction(t.trimmer, "trimmer");
			(t.TokenSet = function () {
				(this.final = !1),
					(this.edges = {}),
					(this.id = t.TokenSet._nextId),
					(t.TokenSet._nextId += 1);
			}),
				(t.TokenSet._nextId = 1),
				(t.TokenSet.fromArray = function (e) {
					for (
						var r = new t.TokenSet.Builder(), n = 0, i = e.length;
						n < i;
						n++
					)
						r.insert(e[n]);
					return (r.finish(), r.root);
				}),
				(t.TokenSet.fromClause = function (e) {
					return "editDistance" in e
						? t.TokenSet.fromFuzzyString(e.term, e.editDistance)
						: t.TokenSet.fromString(e.term);
				}),
				(t.TokenSet.fromFuzzyString = function (e, r) {
					for (
						var n = new t.TokenSet(),
							i = [{ node: n, editsRemaining: r, str: e }];
						i.length;
					) {
						var s = i.pop();
						if (s.str.length > 0) {
							var o = s.str.charAt(0),
								a;
							o in s.node.edges
								? (a = s.node.edges[o])
								: ((a = new t.TokenSet()), (s.node.edges[o] = a)),
								s.str.length == 1 && (a.final = !0),
								i.push({
									node: a,
									editsRemaining: s.editsRemaining,
									str: s.str.slice(1),
								});
						}
						if (s.editsRemaining != 0) {
							if ("*" in s.node.edges) var u = s.node.edges["*"];
							else {
								var u = new t.TokenSet();
								s.node.edges["*"] = u;
							}
							if (
								(s.str.length == 0 && (u.final = !0),
								i.push({
									node: u,
									editsRemaining: s.editsRemaining - 1,
									str: s.str,
								}),
								s.str.length > 1 &&
									i.push({
										node: s.node,
										editsRemaining: s.editsRemaining - 1,
										str: s.str.slice(1),
									}),
								s.str.length == 1 && (s.node.final = !0),
								s.str.length >= 1)
							) {
								if ("*" in s.node.edges) var c = s.node.edges["*"];
								else {
									var c = new t.TokenSet();
									s.node.edges["*"] = c;
								}
								s.str.length == 1 && (c.final = !0),
									i.push({
										node: c,
										editsRemaining: s.editsRemaining - 1,
										str: s.str.slice(1),
									});
							}
							if (s.str.length > 1) {
								var l = s.str.charAt(0),
									p = s.str.charAt(1),
									f;
								p in s.node.edges
									? (f = s.node.edges[p])
									: ((f = new t.TokenSet()), (s.node.edges[p] = f)),
									s.str.length == 1 && (f.final = !0),
									i.push({
										node: f,
										editsRemaining: s.editsRemaining - 1,
										str: l + s.str.slice(2),
									});
							}
						}
					}
					return n;
				}),
				(t.TokenSet.fromString = function (e) {
					for (
						var r = new t.TokenSet(), n = r, i = 0, s = e.length;
						i < s;
						i++
					) {
						var o = e[i],
							a = i == s - 1;
						if (o == "*") (r.edges[o] = r), (r.final = a);
						else {
							var u = new t.TokenSet();
							(u.final = a), (r.edges[o] = u), (r = u);
						}
					}
					return n;
				}),
				(t.TokenSet.prototype.toArray = function () {
					for (var e = [], r = [{ prefix: "", node: this }]; r.length; ) {
						var n = r.pop(),
							i = Object.keys(n.node.edges),
							s = i.length;
						n.node.final && (n.prefix.charAt(0), e.push(n.prefix));
						for (var o = 0; o < s; o++) {
							var a = i[o];
							r.push({ prefix: n.prefix.concat(a), node: n.node.edges[a] });
						}
					}
					return e;
				}),
				(t.TokenSet.prototype.toString = function () {
					if (this._str) return this._str;
					for (
						var e = this.final ? "1" : "0",
							r = Object.keys(this.edges).sort(),
							n = r.length,
							i = 0;
						i < n;
						i++
					) {
						var s = r[i],
							o = this.edges[s];
						e = e + s + o.id;
					}
					return e;
				}),
				(t.TokenSet.prototype.intersect = function (e) {
					for (
						var r = new t.TokenSet(),
							n = void 0,
							i = [{ qNode: e, output: r, node: this }];
						i.length;
					) {
						n = i.pop();
						for (
							var s = Object.keys(n.qNode.edges),
								o = s.length,
								a = Object.keys(n.node.edges),
								u = a.length,
								c = 0;
							c < o;
							c++
						)
							for (var l = s[c], p = 0; p < u; p++) {
								var f = a[p];
								if (f == l || l == "*") {
									var v = n.node.edges[f],
										m = n.qNode.edges[l],
										x = v.final && m.final,
										d = void 0;
									f in n.output.edges
										? ((d = n.output.edges[f]), (d.final = d.final || x))
										: ((d = new t.TokenSet()),
											(d.final = x),
											(n.output.edges[f] = d)),
										i.push({ qNode: m, output: d, node: v });
								}
							}
					}
					return r;
				}),
				(t.TokenSet.Builder = function () {
					(this.previousWord = ""),
						(this.root = new t.TokenSet()),
						(this.uncheckedNodes = []),
						(this.minimizedNodes = {});
				}),
				(t.TokenSet.Builder.prototype.insert = function (e) {
					var r,
						n = 0;
					if (e < this.previousWord)
						throw new Error("Out of order word insertion");
					for (
						var i = 0;
						i < e.length &&
						i < this.previousWord.length &&
						e[i] == this.previousWord[i];
						i++
					)
						n++;
					this.minimize(n),
						this.uncheckedNodes.length == 0
							? (r = this.root)
							: (r = this.uncheckedNodes[this.uncheckedNodes.length - 1].child);
					for (var i = n; i < e.length; i++) {
						var s = new t.TokenSet(),
							o = e[i];
						(r.edges[o] = s),
							this.uncheckedNodes.push({ parent: r, char: o, child: s }),
							(r = s);
					}
					(r.final = !0), (this.previousWord = e);
				}),
				(t.TokenSet.Builder.prototype.finish = function () {
					this.minimize(0);
				}),
				(t.TokenSet.Builder.prototype.minimize = function (e) {
					for (var r = this.uncheckedNodes.length - 1; r >= e; r--) {
						var n = this.uncheckedNodes[r],
							i = n.child.toString();
						i in this.minimizedNodes
							? (n.parent.edges[n.char] = this.minimizedNodes[i])
							: ((n.child._str = i), (this.minimizedNodes[i] = n.child)),
							this.uncheckedNodes.pop();
					}
				});
			(t.Index = function (e) {
				(this.invertedIndex = e.invertedIndex),
					(this.fieldVectors = e.fieldVectors),
					(this.tokenSet = e.tokenSet),
					(this.fields = e.fields),
					(this.pipeline = e.pipeline);
			}),
				(t.Index.prototype.search = function (e) {
					return this.query(function (r) {
						var n = new t.QueryParser(e, r);
						n.parse();
					});
				}),
				(t.Index.prototype.query = function (e) {
					for (
						var r = new t.Query(this.fields),
							n = Object.create(null),
							i = Object.create(null),
							s = Object.create(null),
							o = Object.create(null),
							a = Object.create(null),
							u = 0;
						u < this.fields.length;
						u++
					)
						i[this.fields[u]] = new t.Vector();
					e.call(r, r);
					for (var u = 0; u < r.clauses.length; u++) {
						var c = r.clauses[u],
							l = null,
							p = t.Set.empty;
						c.usePipeline
							? (l = this.pipeline.runString(c.term, { fields: c.fields }))
							: (l = [c.term]);
						for (var f = 0; f < l.length; f++) {
							var v = l[f];
							c.term = v;
							var m = t.TokenSet.fromClause(c),
								x = this.tokenSet.intersect(m).toArray();
							if (x.length === 0 && c.presence === t.Query.presence.REQUIRED) {
								for (var d = 0; d < c.fields.length; d++) {
									var y = c.fields[d];
									o[y] = t.Set.empty;
								}
								break;
							}
							for (var T = 0; T < x.length; T++)
								for (
									var b = x[T], L = this.invertedIndex[b], R = L._index, d = 0;
									d < c.fields.length;
									d++
								) {
									var y = c.fields[d],
										j = L[y],
										F = Object.keys(j),
										A = b + "/" + y,
										N = new t.Set(F);
									if (
										(c.presence == t.Query.presence.REQUIRED &&
											((p = p.union(N)),
											o[y] === void 0 && (o[y] = t.Set.complete)),
										c.presence == t.Query.presence.PROHIBITED)
									) {
										a[y] === void 0 && (a[y] = t.Set.empty),
											(a[y] = a[y].union(N));
										continue;
									}
									if (
										(i[y].upsert(R, c.boost, function (ge, me) {
											return ge + me;
										}),
										!s[A])
									) {
										for (var C = 0; C < F.length; C++) {
											var D = F[C],
												P = new t.FieldRef(D, y),
												V = j[D],
												z;
											(z = n[P]) === void 0
												? (n[P] = new t.MatchData(b, y, V))
												: z.add(b, y, V);
										}
										s[A] = !0;
									}
								}
						}
						if (c.presence === t.Query.presence.REQUIRED)
							for (var d = 0; d < c.fields.length; d++) {
								var y = c.fields[d];
								o[y] = o[y].intersect(p);
							}
					}
					for (
						var M = t.Set.complete, I = t.Set.empty, u = 0;
						u < this.fields.length;
						u++
					) {
						var y = this.fields[u];
						o[y] && (M = M.intersect(o[y])), a[y] && (I = I.union(a[y]));
					}
					var h = Object.keys(n),
						S = [],
						k = Object.create(null);
					if (r.isNegated()) {
						h = Object.keys(this.fieldVectors);
						for (var u = 0; u < h.length; u++) {
							var P = h[u],
								w = t.FieldRef.fromString(P);
							n[P] = new t.MatchData();
						}
					}
					for (var u = 0; u < h.length; u++) {
						var w = t.FieldRef.fromString(h[u]),
							g = w.docRef;
						if (M.contains(g) && !I.contains(g)) {
							var Q = this.fieldVectors[w],
								O = i[w.fieldName].similarity(Q),
								_;
							if ((_ = k[g]) !== void 0)
								(_.score += O), _.matchData.combine(n[w]);
							else {
								var E = { ref: g, score: O, matchData: n[w] };
								(k[g] = E), S.push(E);
							}
						}
					}
					return S.sort(function (pe, de) {
						return de.score - pe.score;
					});
				}),
				(t.Index.prototype.toJSON = function () {
					var e = Object.keys(this.invertedIndex)
							.sort()
							.map(function (n) {
								return [n, this.invertedIndex[n]];
							}, this),
						r = Object.keys(this.fieldVectors).map(function (n) {
							return [n, this.fieldVectors[n].toJSON()];
						}, this);
					return {
						version: t.version,
						fields: this.fields,
						fieldVectors: r,
						invertedIndex: e,
						pipeline: this.pipeline.toJSON(),
					};
				}),
				(t.Index.load = function (e) {
					var r = {},
						n = {},
						i = e.fieldVectors,
						s = Object.create(null),
						o = e.invertedIndex,
						a = new t.TokenSet.Builder(),
						u = t.Pipeline.load(e.pipeline);
					e.version != t.version &&
						t.utils.warn(
							"Version mismatch when loading serialised index. Current version of lunr '" +
								t.version +
								"' does not match serialized index '" +
								e.version +
								"'",
						);
					for (var c = 0; c < i.length; c++) {
						var l = i[c],
							p = l[0],
							f = l[1];
						n[p] = new t.Vector(f);
					}
					for (var c = 0; c < o.length; c++) {
						var l = o[c],
							v = l[0],
							m = l[1];
						a.insert(v), (s[v] = m);
					}
					return (
						a.finish(),
						(r.fields = e.fields),
						(r.fieldVectors = n),
						(r.invertedIndex = s),
						(r.tokenSet = a.root),
						(r.pipeline = u),
						new t.Index(r)
					);
				});
			(t.Builder = function () {
				(this._ref = "id"),
					(this._fields = Object.create(null)),
					(this._documents = Object.create(null)),
					(this.invertedIndex = Object.create(null)),
					(this.fieldTermFrequencies = {}),
					(this.fieldLengths = {}),
					(this.tokenizer = t.tokenizer),
					(this.pipeline = new t.Pipeline()),
					(this.searchPipeline = new t.Pipeline()),
					(this.documentCount = 0),
					(this._b = 0.75),
					(this._k1 = 1.2),
					(this.termIndex = 0),
					(this.metadataWhitelist = []);
			}),
				(t.Builder.prototype.ref = function (e) {
					this._ref = e;
				}),
				(t.Builder.prototype.field = function (e, r) {
					if (/\//.test(e))
						throw new RangeError(
							"Field '" + e + "' contains illegal character '/'",
						);
					this._fields[e] = r || {};
				}),
				(t.Builder.prototype.b = function (e) {
					e < 0 ? (this._b = 0) : e > 1 ? (this._b = 1) : (this._b = e);
				}),
				(t.Builder.prototype.k1 = function (e) {
					this._k1 = e;
				}),
				(t.Builder.prototype.add = function (e, r) {
					var n = e[this._ref],
						i = Object.keys(this._fields);
					(this._documents[n] = r || {}), (this.documentCount += 1);
					for (var s = 0; s < i.length; s++) {
						var o = i[s],
							a = this._fields[o].extractor,
							u = a ? a(e) : e[o],
							c = this.tokenizer(u, { fields: [o] }),
							l = this.pipeline.run(c),
							p = new t.FieldRef(n, o),
							f = Object.create(null);
						(this.fieldTermFrequencies[p] = f),
							(this.fieldLengths[p] = 0),
							(this.fieldLengths[p] += l.length);
						for (var v = 0; v < l.length; v++) {
							var m = l[v];
							if (
								(f[m] == null && (f[m] = 0),
								(f[m] += 1),
								this.invertedIndex[m] == null)
							) {
								var x = Object.create(null);
								(x._index = this.termIndex), (this.termIndex += 1);
								for (var d = 0; d < i.length; d++)
									x[i[d]] = Object.create(null);
								this.invertedIndex[m] = x;
							}
							this.invertedIndex[m][o][n] == null &&
								(this.invertedIndex[m][o][n] = Object.create(null));
							for (var y = 0; y < this.metadataWhitelist.length; y++) {
								var T = this.metadataWhitelist[y],
									b = m.metadata[T];
								this.invertedIndex[m][o][n][T] == null &&
									(this.invertedIndex[m][o][n][T] = []),
									this.invertedIndex[m][o][n][T].push(b);
							}
						}
					}
				}),
				(t.Builder.prototype.calculateAverageFieldLengths = function () {
					for (
						var e = Object.keys(this.fieldLengths),
							r = e.length,
							n = {},
							i = {},
							s = 0;
						s < r;
						s++
					) {
						var o = t.FieldRef.fromString(e[s]),
							a = o.fieldName;
						i[a] || (i[a] = 0),
							(i[a] += 1),
							n[a] || (n[a] = 0),
							(n[a] += this.fieldLengths[o]);
					}
					for (var u = Object.keys(this._fields), s = 0; s < u.length; s++) {
						var c = u[s];
						n[c] = n[c] / i[c];
					}
					this.averageFieldLength = n;
				}),
				(t.Builder.prototype.createFieldVectors = function () {
					for (
						var e = {},
							r = Object.keys(this.fieldTermFrequencies),
							n = r.length,
							i = Object.create(null),
							s = 0;
						s < n;
						s++
					) {
						for (
							var o = t.FieldRef.fromString(r[s]),
								a = o.fieldName,
								u = this.fieldLengths[o],
								c = new t.Vector(),
								l = this.fieldTermFrequencies[o],
								p = Object.keys(l),
								f = p.length,
								v = this._fields[a].boost || 1,
								m = this._documents[o.docRef].boost || 1,
								x = 0;
							x < f;
							x++
						) {
							var d = p[x],
								y = l[d],
								T = this.invertedIndex[d]._index,
								b,
								L,
								R;
							i[d] === void 0
								? ((b = t.idf(this.invertedIndex[d], this.documentCount)),
									(i[d] = b))
								: (b = i[d]),
								(L =
									(b * ((this._k1 + 1) * y)) /
									(this._k1 *
										(1 - this._b + this._b * (u / this.averageFieldLength[a])) +
										y)),
								(L *= v),
								(L *= m),
								(R = Math.round(L * 1e3) / 1e3),
								c.insert(T, R);
						}
						e[o] = c;
					}
					this.fieldVectors = e;
				}),
				(t.Builder.prototype.createTokenSet = function () {
					this.tokenSet = t.TokenSet.fromArray(
						Object.keys(this.invertedIndex).sort(),
					);
				}),
				(t.Builder.prototype.build = function () {
					return (
						this.calculateAverageFieldLengths(),
						this.createFieldVectors(),
						this.createTokenSet(),
						new t.Index({
							invertedIndex: this.invertedIndex,
							fieldVectors: this.fieldVectors,
							tokenSet: this.tokenSet,
							fields: Object.keys(this._fields),
							pipeline: this.searchPipeline,
						})
					);
				}),
				(t.Builder.prototype.use = function (e) {
					var r = Array.prototype.slice.call(arguments, 1);
					r.unshift(this), e.apply(this, r);
				}),
				(t.MatchData = function (e, r, n) {
					for (
						var i = Object.create(null), s = Object.keys(n || {}), o = 0;
						o < s.length;
						o++
					) {
						var a = s[o];
						i[a] = n[a].slice();
					}
					(this.metadata = Object.create(null)),
						e !== void 0 &&
							((this.metadata[e] = Object.create(null)),
							(this.metadata[e][r] = i));
				}),
				(t.MatchData.prototype.combine = function (e) {
					for (var r = Object.keys(e.metadata), n = 0; n < r.length; n++) {
						var i = r[n],
							s = Object.keys(e.metadata[i]);
						this.metadata[i] == null &&
							(this.metadata[i] = Object.create(null));
						for (var o = 0; o < s.length; o++) {
							var a = s[o],
								u = Object.keys(e.metadata[i][a]);
							this.metadata[i][a] == null &&
								(this.metadata[i][a] = Object.create(null));
							for (var c = 0; c < u.length; c++) {
								var l = u[c];
								this.metadata[i][a][l] == null
									? (this.metadata[i][a][l] = e.metadata[i][a][l])
									: (this.metadata[i][a][l] = this.metadata[i][a][l].concat(
											e.metadata[i][a][l],
										));
							}
						}
					}
				}),
				(t.MatchData.prototype.add = function (e, r, n) {
					if (!(e in this.metadata)) {
						(this.metadata[e] = Object.create(null)), (this.metadata[e][r] = n);
						return;
					}
					if (!(r in this.metadata[e])) {
						this.metadata[e][r] = n;
						return;
					}
					for (var i = Object.keys(n), s = 0; s < i.length; s++) {
						var o = i[s];
						o in this.metadata[e][r]
							? (this.metadata[e][r][o] = this.metadata[e][r][o].concat(n[o]))
							: (this.metadata[e][r][o] = n[o]);
					}
				}),
				(t.Query = function (e) {
					(this.clauses = []), (this.allFields = e);
				}),
				(t.Query.wildcard = new String("*")),
				(t.Query.wildcard.NONE = 0),
				(t.Query.wildcard.LEADING = 1),
				(t.Query.wildcard.TRAILING = 2),
				(t.Query.presence = { OPTIONAL: 1, REQUIRED: 2, PROHIBITED: 3 }),
				(t.Query.prototype.clause = function (e) {
					return (
						"fields" in e || (e.fields = this.allFields),
						"boost" in e || (e.boost = 1),
						"usePipeline" in e || (e.usePipeline = !0),
						"wildcard" in e || (e.wildcard = t.Query.wildcard.NONE),
						e.wildcard & t.Query.wildcard.LEADING &&
							e.term.charAt(0) != t.Query.wildcard &&
							(e.term = "*" + e.term),
						e.wildcard & t.Query.wildcard.TRAILING &&
							e.term.slice(-1) != t.Query.wildcard &&
							(e.term = "" + e.term + "*"),
						"presence" in e || (e.presence = t.Query.presence.OPTIONAL),
						this.clauses.push(e),
						this
					);
				}),
				(t.Query.prototype.isNegated = function () {
					for (var e = 0; e < this.clauses.length; e++)
						if (this.clauses[e].presence != t.Query.presence.PROHIBITED)
							return !1;
					return !0;
				}),
				(t.Query.prototype.term = function (e, r) {
					if (Array.isArray(e))
						return (
							e.forEach(function (i) {
								this.term(i, t.utils.clone(r));
							}, this),
							this
						);
					var n = r || {};
					return ((n.term = e.toString()), this.clause(n), this);
				}),
				(t.QueryParseError = function (e, r, n) {
					(this.name = "QueryParseError"),
						(this.message = e),
						(this.start = r),
						(this.end = n);
				}),
				(t.QueryParseError.prototype = new Error()),
				(t.QueryLexer = function (e) {
					(this.lexemes = []),
						(this.str = e),
						(this.length = e.length),
						(this.pos = 0),
						(this.start = 0),
						(this.escapeCharPositions = []);
				}),
				(t.QueryLexer.prototype.run = function () {
					for (var e = t.QueryLexer.lexText; e; ) e = e(this);
				}),
				(t.QueryLexer.prototype.sliceString = function () {
					for (
						var e = [], r = this.start, n = this.pos, i = 0;
						i < this.escapeCharPositions.length;
						i++
					)
						(n = this.escapeCharPositions[i]),
							e.push(this.str.slice(r, n)),
							(r = n + 1);
					return (
						e.push(this.str.slice(r, this.pos)),
						(this.escapeCharPositions.length = 0),
						e.join("")
					);
				}),
				(t.QueryLexer.prototype.emit = function (e) {
					this.lexemes.push({
						type: e,
						str: this.sliceString(),
						start: this.start,
						end: this.pos,
					}),
						(this.start = this.pos);
				}),
				(t.QueryLexer.prototype.escapeCharacter = function () {
					this.escapeCharPositions.push(this.pos - 1), (this.pos += 1);
				}),
				(t.QueryLexer.prototype.next = function () {
					if (this.pos >= this.length) return t.QueryLexer.EOS;
					var e = this.str.charAt(this.pos);
					return ((this.pos += 1), e);
				}),
				(t.QueryLexer.prototype.width = function () {
					return this.pos - this.start;
				}),
				(t.QueryLexer.prototype.ignore = function () {
					this.start == this.pos && (this.pos += 1), (this.start = this.pos);
				}),
				(t.QueryLexer.prototype.backup = function () {
					this.pos -= 1;
				}),
				(t.QueryLexer.prototype.acceptDigitRun = function () {
					var e, r;
					do (e = this.next()), (r = e.charCodeAt(0));
					while (r > 47 && r < 58);
					e != t.QueryLexer.EOS && this.backup();
				}),
				(t.QueryLexer.prototype.more = function () {
					return this.pos < this.length;
				}),
				(t.QueryLexer.EOS = "EOS"),
				(t.QueryLexer.FIELD = "FIELD"),
				(t.QueryLexer.TERM = "TERM"),
				(t.QueryLexer.EDIT_DISTANCE = "EDIT_DISTANCE"),
				(t.QueryLexer.BOOST = "BOOST"),
				(t.QueryLexer.PRESENCE = "PRESENCE"),
				(t.QueryLexer.lexField = function (e) {
					return (
						e.backup(),
						e.emit(t.QueryLexer.FIELD),
						e.ignore(),
						t.QueryLexer.lexText
					);
				}),
				(t.QueryLexer.lexTerm = function (e) {
					if (
						(e.width() > 1 && (e.backup(), e.emit(t.QueryLexer.TERM)),
						e.ignore(),
						e.more())
					)
						return t.QueryLexer.lexText;
				}),
				(t.QueryLexer.lexEditDistance = function (e) {
					return (
						e.ignore(),
						e.acceptDigitRun(),
						e.emit(t.QueryLexer.EDIT_DISTANCE),
						t.QueryLexer.lexText
					);
				}),
				(t.QueryLexer.lexBoost = function (e) {
					return (
						e.ignore(),
						e.acceptDigitRun(),
						e.emit(t.QueryLexer.BOOST),
						t.QueryLexer.lexText
					);
				}),
				(t.QueryLexer.lexEOS = function (e) {
					e.width() > 0 && e.emit(t.QueryLexer.TERM);
				}),
				(t.QueryLexer.termSeparator = t.tokenizer.separator),
				(t.QueryLexer.lexText = function (e) {
					for (;;) {
						var r = e.next();
						if (r == t.QueryLexer.EOS) return t.QueryLexer.lexEOS;
						if (r.charCodeAt(0) == 92) {
							e.escapeCharacter();
							continue;
						}
						if (r == ":") return t.QueryLexer.lexField;
						if (r == "~")
							return (
								e.backup(),
								e.width() > 0 && e.emit(t.QueryLexer.TERM),
								t.QueryLexer.lexEditDistance
							);
						if (r == "^")
							return (
								e.backup(),
								e.width() > 0 && e.emit(t.QueryLexer.TERM),
								t.QueryLexer.lexBoost
							);
						if ((r == "+" && e.width() === 1) || (r == "-" && e.width() === 1))
							return (e.emit(t.QueryLexer.PRESENCE), t.QueryLexer.lexText);
						if (r.match(t.QueryLexer.termSeparator))
							return t.QueryLexer.lexTerm;
					}
				}),
				(t.QueryParser = function (e, r) {
					(this.lexer = new t.QueryLexer(e)),
						(this.query = r),
						(this.currentClause = {}),
						(this.lexemeIdx = 0);
				}),
				(t.QueryParser.prototype.parse = function () {
					this.lexer.run(), (this.lexemes = this.lexer.lexemes);
					for (var e = t.QueryParser.parseClause; e; ) e = e(this);
					return this.query;
				}),
				(t.QueryParser.prototype.peekLexeme = function () {
					return this.lexemes[this.lexemeIdx];
				}),
				(t.QueryParser.prototype.consumeLexeme = function () {
					var e = this.peekLexeme();
					return ((this.lexemeIdx += 1), e);
				}),
				(t.QueryParser.prototype.nextClause = function () {
					var e = this.currentClause;
					this.query.clause(e), (this.currentClause = {});
				}),
				(t.QueryParser.parseClause = function (e) {
					var r = e.peekLexeme();
					if (r != null)
						switch (r.type) {
							case t.QueryLexer.PRESENCE:
								return t.QueryParser.parsePresence;
							case t.QueryLexer.FIELD:
								return t.QueryParser.parseField;
							case t.QueryLexer.TERM:
								return t.QueryParser.parseTerm;
							default:
								var n = "expected either a field or a term, found " + r.type;
								throw (
									r.str.length >= 1 && (n += " with value '" + r.str + "'"),
									new t.QueryParseError(n, r.start, r.end)
								);
						}
				}),
				(t.QueryParser.parsePresence = function (e) {
					var r = e.consumeLexeme();
					if (r != null) {
						switch (r.str) {
							case "-":
								e.currentClause.presence = t.Query.presence.PROHIBITED;
								break;
							case "+":
								e.currentClause.presence = t.Query.presence.REQUIRED;
								break;
							default:
								var n = "unrecognised presence operator'" + r.str + "'";
								throw new t.QueryParseError(n, r.start, r.end);
						}
						var i = e.peekLexeme();
						if (i == null) {
							var n = "expecting term or field, found nothing";
							throw new t.QueryParseError(n, r.start, r.end);
						}
						switch (i.type) {
							case t.QueryLexer.FIELD:
								return t.QueryParser.parseField;
							case t.QueryLexer.TERM:
								return t.QueryParser.parseTerm;
							default:
								var n = "expecting term or field, found '" + i.type + "'";
								throw new t.QueryParseError(n, i.start, i.end);
						}
					}
				}),
				(t.QueryParser.parseField = function (e) {
					var r = e.consumeLexeme();
					if (r != null) {
						if (e.query.allFields.indexOf(r.str) == -1) {
							var n = e.query.allFields
									.map(function (o) {
										return "'" + o + "'";
									})
									.join(", "),
								i = "unrecognised field '" + r.str + "', possible fields: " + n;
							throw new t.QueryParseError(i, r.start, r.end);
						}
						e.currentClause.fields = [r.str];
						var s = e.peekLexeme();
						if (s == null) {
							var i = "expecting term, found nothing";
							throw new t.QueryParseError(i, r.start, r.end);
						}
						switch (s.type) {
							case t.QueryLexer.TERM:
								return t.QueryParser.parseTerm;
							default:
								var i = "expecting term, found '" + s.type + "'";
								throw new t.QueryParseError(i, s.start, s.end);
						}
					}
				}),
				(t.QueryParser.parseTerm = function (e) {
					var r = e.consumeLexeme();
					if (r != null) {
						(e.currentClause.term = r.str.toLowerCase()),
							r.str.indexOf("*") != -1 && (e.currentClause.usePipeline = !1);
						var n = e.peekLexeme();
						if (n == null) {
							e.nextClause();
							return;
						}
						switch (n.type) {
							case t.QueryLexer.TERM:
								return (e.nextClause(), t.QueryParser.parseTerm);
							case t.QueryLexer.FIELD:
								return (e.nextClause(), t.QueryParser.parseField);
							case t.QueryLexer.EDIT_DISTANCE:
								return t.QueryParser.parseEditDistance;
							case t.QueryLexer.BOOST:
								return t.QueryParser.parseBoost;
							case t.QueryLexer.PRESENCE:
								return (e.nextClause(), t.QueryParser.parsePresence);
							default:
								var i = "Unexpected lexeme type '" + n.type + "'";
								throw new t.QueryParseError(i, n.start, n.end);
						}
					}
				}),
				(t.QueryParser.parseEditDistance = function (e) {
					var r = e.consumeLexeme();
					if (r != null) {
						var n = parseInt(r.str, 10);
						if (isNaN(n)) {
							var i = "edit distance must be numeric";
							throw new t.QueryParseError(i, r.start, r.end);
						}
						e.currentClause.editDistance = n;
						var s = e.peekLexeme();
						if (s == null) {
							e.nextClause();
							return;
						}
						switch (s.type) {
							case t.QueryLexer.TERM:
								return (e.nextClause(), t.QueryParser.parseTerm);
							case t.QueryLexer.FIELD:
								return (e.nextClause(), t.QueryParser.parseField);
							case t.QueryLexer.EDIT_DISTANCE:
								return t.QueryParser.parseEditDistance;
							case t.QueryLexer.BOOST:
								return t.QueryParser.parseBoost;
							case t.QueryLexer.PRESENCE:
								return (e.nextClause(), t.QueryParser.parsePresence);
							default:
								var i = "Unexpected lexeme type '" + s.type + "'";
								throw new t.QueryParseError(i, s.start, s.end);
						}
					}
				}),
				(t.QueryParser.parseBoost = function (e) {
					var r = e.consumeLexeme();
					if (r != null) {
						var n = parseInt(r.str, 10);
						if (isNaN(n)) {
							var i = "boost must be numeric";
							throw new t.QueryParseError(i, r.start, r.end);
						}
						e.currentClause.boost = n;
						var s = e.peekLexeme();
						if (s == null) {
							e.nextClause();
							return;
						}
						switch (s.type) {
							case t.QueryLexer.TERM:
								return (e.nextClause(), t.QueryParser.parseTerm);
							case t.QueryLexer.FIELD:
								return (e.nextClause(), t.QueryParser.parseField);
							case t.QueryLexer.EDIT_DISTANCE:
								return t.QueryParser.parseEditDistance;
							case t.QueryLexer.BOOST:
								return t.QueryParser.parseBoost;
							case t.QueryLexer.PRESENCE:
								return (e.nextClause(), t.QueryParser.parsePresence);
							default:
								var i = "Unexpected lexeme type '" + s.type + "'";
								throw new t.QueryParseError(i, s.start, s.end);
						}
					}
				}),
				(function (e, r) {
					typeof define == "function" && define.amd
						? define(r)
						: typeof q == "object"
							? (J.exports = r())
							: (e.lunr = r());
				})(this, function () {
					return t;
				});
		})();
	});
	var H = be(Y());
	function X(t, e = document) {
		let r = we(t, e);
		if (typeof r > "u")
			throw new ReferenceError(
				`Missing element: expected "${t}" to be present`,
			);
		return r;
	}
	function we(t, e = document) {
		return e.querySelector(t) || void 0;
	}
	Object.entries ||
		(Object.entries = function (t) {
			let e = [];
			for (let r of Object.keys(t)) e.push([r, t[r]]);
			return e;
		});
	Object.values ||
		(Object.values = function (t) {
			let e = [];
			for (let r of Object.keys(t)) e.push(t[r]);
			return e;
		});
	typeof Element < "u" &&
		(Element.prototype.scrollTo ||
			(Element.prototype.scrollTo = function (t, e) {
				typeof t == "object"
					? ((this.scrollLeft = t.left), (this.scrollTop = t.top))
					: ((this.scrollLeft = t), (this.scrollTop = e));
			}),
		Element.prototype.replaceWith ||
			(Element.prototype.replaceWith = function (...t) {
				let e = this.parentNode;
				if (e) {
					t.length === 0 && e.removeChild(this);
					for (let r = t.length - 1; r >= 0; r--) {
						let n = t[r];
						typeof n == "string"
							? (n = document.createTextNode(n))
							: n.parentNode && n.parentNode.removeChild(n),
							r
								? e.insertBefore(this.previousSibling, n)
								: e.replaceChild(n, this);
					}
				}
			}));
	var ee = (t) => `archive_literal_${t}`;
	function te(t, e) {
		let r = {
			indexing: "full",
			lang: ["en"],
			min_search_length: 3,
			prebuild_index: !1,
			separator: "[\\s\\-\\.]+",
			pipeline: ["stemmer", "stopWordFilter", "trimmer"],
			fields: {
				title: { boost: 1e3 },
				text: { boost: 1 },
				tags: { boost: 1e6 },
			},
		};
		if (lunr.version !== "2.3.9" || JSON.stringify(t) !== JSON.stringify(r))
			throw new Error("Unsupported archived search identity");
		if (e.some((n) => JSON.stringify(n).includes("\uE000")))
			throw new Error("Reserved literal namespace in corpus");
	}
	function Z(t) {
		return t.metadata.fields.some((e) => e.startsWith("archive_literal_"))
			? t
			: lunr.stemmer(t);
	}
	function K(t) {
		return t.metadata.fields.some((e) => e.startsWith("archive_literal_"))
			? t.update((e) => "\uE000" + e)
			: t;
	}
	function re(t, e, r, n) {
		lunr.Pipeline.registerFunction(Z, "archiveLiteralStemmer"),
			lunr.Pipeline.registerFunction(K, "archiveLiteralNamespace"),
			(t.tokenizer = (i, s) =>
				e(i).map((o) => ((o.metadata.fields = [...s.fields]), o))),
			t.pipeline.before(lunr.stemmer, Z),
			t.pipeline.remove(lunr.stemmer),
			t.pipeline.add(K);
		for (let [i, s] of Object.entries(n))
			t.field(ee(i), { ...s, extractor: r(i) });
	}
	function ne(t) {
		let e = Object.keys(t.invertedIndex).sort(),
			r = lunr.TokenSet.fromArray(e.filter((o) => !o.startsWith("\uE000"))),
			n = lunr.TokenSet.fromArray(e.filter((o) => o.startsWith("\uE000"))),
			i = t.tokenSet;
		if (
			typeof i.intersect != "function" ||
			!i.edges ||
			!lunr.TokenSet.fromString("\uE000x*").edges["\uE000"]
		)
			throw new Error("Unsupported locked TokenSet shape");
		let s = !1;
		return (
			(i.intersect = (o) => {
				let a = Object.keys(o.edges);
				return (s && a.length === 1 && a[0] === "\uE000" ? n : r).intersect(o);
			}),
			(o, a) => {
				let u = new lunr.Query(["title", "text", "tags"]);
				new lunr.QueryParser(o, u).parse(), (s = !o.includes("\uE000"));
				try {
					let c = t.query((l) => {
						for (let p of u.clauses) l.clause(p);
						if (s)
							for (let p of a) {
								let f = new lunr.Query(["title", "text", "tags"]);
								new lunr.QueryParser(p + "*", f).parse();
								for (let v of f.clauses)
									l.clause({
										...v,
										term: "\uE000" + v.term,
										fields: v.fields.map(ee),
										usePipeline: !1,
									});
							}
					});
					if (a.length && s) for (let l of c) Le(l.matchData.metadata);
					return c;
				} finally {
					s = !1;
				}
			}
		);
	}
	function Le(t) {
		var e;
		for (let r of Object.keys(t)) {
			if (!r.startsWith("\uE000")) continue;
			let n = r.slice(1);
			t[n] || (t[n] = Object.create(null));
			for (let [i, s] of Object.entries(t[r])) {
				let o = i.slice(16);
				(e = t[n])[o] || (e[o] = { position: [] }),
					(t[n][o].position = [
						...new Set([...t[n][o].position, ...s.position]),
					]);
			}
			delete t[r];
		}
	}
	function ie(t) {
		let e = new Map();
		for (let r of t) {
			let [n] = r.location.split("#"),
				i = e.get(n);
			typeof i > "u" ? e.set(n, r) : (e.set(r.location, r), (r.parent = i));
		}
		return e;
	}
	function $(t, e, r) {
		e = new RegExp(e, "g");
		let n,
			i = 0;
		do {
			n = e.exec(t);
			let s = n?.index ?? t.length;
			if ((i < s && r(i, s), n)) {
				let [o] = n;
				(i = n.index + o.length), o.length === 0 && (e.lastIndex = n.index + 1);
			}
		} while (n);
	}
	function se(t, e) {
		let r = 0,
			n = 0,
			i = 0;
		for (let s = 0; i < t.length; i++)
			t.charAt(i) === "<" && i > n
				? e(r, 1, n, (n = i))
				: t.charAt(i) === ">" &&
					(t.charAt(n + 1) === "/"
						? --s === 0 && e(r++, 2, n, i + 1)
						: t.charAt(i - 1) !== "/" && s++ === 0 && e(r, 0, n, i + 1),
					(n = i + 1));
		i > n && e(r, 1, n, i);
	}
	function oe(t, e, r, n = !1) {
		return W([t], e, r, n).pop();
	}
	function W(t, e, r, n = !1) {
		let i = [0];
		for (let s = 1; s < e.length; s++) {
			let o = e[s - 1],
				a = e[s],
				u = (o[o.length - 1] >>> 2) & 1023,
				c = a[0] >>> 12;
			i.push(+(u > c) + i[i.length - 1]);
		}
		return t.map((s, o) => {
			let a = 0,
				u = new Map();
			for (let l of r.sort((p, f) => p - f)) {
				let p = l & 1048575,
					f = l >>> 20;
				if (i[f] !== o) continue;
				let v = u.get(f);
				typeof v > "u" && u.set(f, (v = [])), v.push(p);
			}
			if (u.size === 0) return s;
			let c = [];
			for (let [l, p] of u) {
				let f = e[l],
					v = f[0] >>> 12,
					m = f[f.length - 1] >>> 12,
					x = (f[f.length - 1] >>> 2) & 1023;
				n && v > a && c.push(s.slice(a, v));
				let d = s.slice(v, m + x);
				for (let y of p.sort((T, b) => b - T)) {
					let T = (f[y] >>> 12) - v,
						b = ((f[y] >>> 2) & 1023) + T;
					d = [
						d.slice(0, T),
						"<mark>",
						d.slice(T, b),
						"</mark>",
						d.slice(b),
					].join("");
				}
				if (((a = m + x), c.push(d) === 2)) break;
			}
			return (n && a < s.length && c.push(s.slice(a)), c.join(""));
		});
	}
	function U(t) {
		let e = [];
		if (typeof t > "u") return e;
		let r = Array.isArray(t) ? t : [t];
		for (let n = 0; n < r.length; n++) {
			let i = lunr.tokenizer.table,
				s = i.length;
			se(r[n], (o, a, u, c) => {
				var l;
				switch ((i[(l = o += s)] || (i[l] = []), a)) {
					case 0:
					case 2:
						i[o].push((u << 12) | ((c - u) << 2) | a);
						break;
					case 1:
						let p = r[n].slice(u, c);
						$(p, lunr.tokenizer.separator, (f, v) => {
							if (typeof lunr.segmenter < "u") {
								let m = p.slice(f, v);
								if (/^[MHIK]$/.test(lunr.segmenter.ctype_(m))) {
									let x = lunr.segmenter.segment(m);
									for (let d = 0, y = 0; d < x.length; d++)
										i[o] || (i[o] = []),
											i[o].push(((u + f + y) << 12) | (x[d].length << 2) | a),
											e.push(
												new lunr.Token(x[d].toLowerCase(), {
													position: (o << 20) | (i[o].length - 1),
												}),
											),
											(y += x[d].length);
									return;
								}
							}
							i[o].push(((u + f) << 12) | ((v - f) << 2) | a),
								e.push(
									new lunr.Token(p.slice(f, v).toLowerCase(), {
										position: (o << 20) | (i[o].length - 1),
									}),
								);
						});
				}
			});
		}
		return e;
	}
	function ae(t, e = (n) => n, r) {
		let n = !1;
		return t
			.trim()
			.split(/"([^"]+)"/g)
			.map(
				(i, s) => (
					!(s & 1) && i.includes('"') && (n = !0),
					s & 1 ? i.replace(/^\b|^(?![^\x00-\x7F]|$)|\s+/g, " +") : i
				),
			)
			.join("")
			.replace(/"|(?:^|\s+)[*+\-:^~]+(?=\s+|$)/g, "")
			.split(/\s+/g)
			.reduce((i, s) => {
				let o = e(s);
				return [...i, ...(Array.isArray(o) ? o : [o])];
			}, [])
			.map((i) => (/([~^]$)/.test(i) ? `${i}1` : i))
			.map((i) => (/(^[+-]|[~^]\d+$)/.test(i) ? i : (n || r?.(i), `${i}*`)))
			.join(" ");
	}
	function ue(t, e = []) {
		let r = new Set();
		return ae(
			t,
			(n) => {
				let i = [],
					s = new lunr.QueryLexer(n);
				s.run();
				let o =
					!n.includes("\\") &&
					s.lexemes.every(
						({ type: a, str: u }) => a === "TERM" && !u.includes("*"),
					);
				for (let { type: a, str: u, start: c, end: l } of s.lexemes)
					switch (a) {
						case "FIELD":
							["title", "text", "tags"].includes(u) ||
								(n = [n.slice(0, l), " ", n.slice(l + 1)].join(""));
							break;
						case "TERM":
							$(u, lunr.tokenizer.separator, (...p) => {
								let f = [n.slice(0, c), u.slice(...p), n.slice(l)].join("");
								i.push(f), o && r.add(f);
							});
					}
				return i;
			},
			(n) => {
				r.has(n) && e.push(n);
			},
		);
	}
	function ce(t, e) {
		let r = new lunr.Query(["title", "text", "tags"]);
		new lunr.QueryParser(t, r).parse(), e && (e.negated = r.isNegated());
		for (let i of r.clauses)
			(i.usePipeline = !0),
				i.term.startsWith("*") &&
					((i.wildcard = lunr.Query.wildcard.LEADING),
					(i.term = i.term.slice(1))),
				i.term.endsWith("*") &&
					((i.wildcard = lunr.Query.wildcard.TRAILING),
					(i.term = i.term.slice(0, -1)));
		return r.clauses;
	}
	function le(t, e) {
		let r = new Set(t),
			n = {};
		for (let i = 0; i < e.length; i++)
			for (let s of r)
				e[i].startsWith(s.term) && ((n[s.term] = !0), r.delete(s));
		for (let i of r) lunr.stopWordFilter?.(i.term) && (n[i.term] = !1);
		return n;
	}
	function fe(t, e) {
		let r = new Set(),
			n = new Uint16Array(t.length);
		for (let s = 0; s < t.length; s++)
			for (let o = s + 1; o < t.length; o++)
				t.slice(s, o) in e && (n[s] = o - s);
		let i = [0];
		for (let s = i.length; s > 0; ) {
			let o = i[--s];
			for (let u = 1; u < n[o]; u++)
				n[o + u] > n[o] - u && (r.add(t.slice(o, o + u)), (i[s++] = o + u));
			let a = o + n[o];
			n[a] && a < t.length - 1 && (i[s++] = a), r.add(t.slice(o, a));
		}
		return r.has("") ? new Set([t]) : r;
	}
	function Pe(t) {
		return (e) => (r) => {
			if (typeof r[e] > "u") return;
			let n = [r.location, e].join(":");
			return (t.set(n, (lunr.tokenizer.table = [])), r[e]);
		};
	}
	function ke(t, e) {
		let [r, n] = [new Set(t), new Set(e)];
		return [...new Set([...r].filter((i) => !n.has(i)))];
	}
	var B = class {
		constructor({ config: e, docs: r, options: n }) {
			te(e, r);
			let i = Pe((this.table = new Map()));
			(this.map = ie(r)),
				(this.options = n),
				(this.index = lunr(function () {
					(this.metadataWhitelist = ["position"]),
						this.b(0),
						e.lang.length === 1 && e.lang[0] !== "en"
							? this.use(lunr[e.lang[0]])
							: e.lang.length > 1 && this.use(lunr.multiLanguage(...e.lang)),
						(this.tokenizer = U),
						(lunr.tokenizer.separator = new RegExp(e.separator)),
						(lunr.segmenter =
							"TinySegmenter" in lunr ? new lunr.TinySegmenter() : void 0);
					let s = ke(["trimmer", "stopWordFilter", "stemmer"], e.pipeline);
					for (let o of e.lang.map((a) => (a === "en" ? lunr : lunr[a])))
						for (let a of s)
							this.pipeline.remove(o[a]), this.searchPipeline.remove(o[a]);
					this.ref("location");
					for (let [o, a] of Object.entries(e.fields))
						this.field(o, { ...a, extractor: i(o) });
					re(this, U, i, e.fields);
					for (let o of r) this.add(o, { boost: o.boost });
				})),
				(this.literalSearch = ne(this.index));
		}
		search(e) {
			e = e.replace(/\p{sc=Han}+/gu, (a) =>
				[...fe(a, this.index.invertedIndex)].join("* "),
			);
			let r = [];
			if (((e = ue(e, r)), !e)) return { items: [] };
			let n = { negated: !1 },
				i = ce(e, n).filter(
					(a) => a.presence !== lunr.Query.presence.PROHIBITED,
				),
				s = this.literalSearch(e, r)
					.reduce((a, { ref: u, score: c, matchData: l }) => {
						let p = this.map.get(u);
						if (typeof p < "u") {
							(p = { ...p }), p.tags && (p.tags = [...p.tags]);
							let f = le(i, Object.keys(l.metadata));
							for (let m of this.index.fields) {
								if (typeof p[m] > "u") continue;
								let x = [];
								for (let T of Object.values(l.metadata))
									typeof T[m] < "u" && x.push(...T[m].position);
								if (!x.length) continue;
								let d = this.table.get([p.location, m].join(":")),
									y = Array.isArray(p[m]) ? W : oe;
								p[m] = y(p[m], d, r.length ? [...new Set(x)] : x, m !== "text");
							}
							let v =
								+!p.parent +
								(n.negated
									? 0
									: Object.values(f).filter((m) => m).length /
										Object.keys(f).length);
							a.push({ ...p, score: c * (1 + v ** 2), terms: f });
						}
						return a;
					}, [])
					.sort((a, u) => u.score - a.score)
					.reduce((a, u) => {
						let c = this.map.get(u.location);
						if (typeof c < "u") {
							let l = c.parent ? c.parent.location : c.location;
							a.set(l, [...(a.get(l) || []), u]);
						}
						return a;
					}, new Map());
			for (let [a, u] of s)
				if (!u.find((c) => c.location === a)) {
					let c = this.map.get(a);
					u.push({ ...c, score: 0, terms: {} });
				}
			let o;
			if (this.options.suggest) {
				let a = this.index.query((u) => {
					for (let c of i)
						u.term(c.term, {
							fields: ["title"],
							presence: lunr.Query.presence.REQUIRED,
							wildcard: lunr.Query.wildcard.TRAILING,
						});
				});
				o = a.length ? Object.keys(a[0].matchData.metadata) : [];
			}
			return { items: [...s.values()], ...(typeof o < "u" && { suggest: o }) };
		}
	};
	var he;
	async function Oe(t) {
		let e = "../lunr";
		if (typeof parent < "u" && "IFrameWorker" in parent) {
			let n = X("script[src]"),
				[i] = n.src.split("/worker");
			e = e.replace("..", i);
		}
		let r = [];
		for (let n of t.lang) {
			switch (n) {
				case "ja":
					r.push(`${e}/tinyseg.js`);
					break;
				case "hi":
				case "th":
					r.push(`${e}/wordcut.js`);
					break;
			}
			n !== "en" && r.push(`${e}/min/lunr.${n}.min.js`);
		}
		t.lang.length > 1 && r.push(`${e}/min/lunr.multi.min.js`),
			r.length &&
				(await importScripts(`${e}/min/lunr.stemmer.support.min.js`, ...r));
	}
	async function Re(t) {
		switch (t.type) {
			case 0:
				return (await Oe(t.data.config), (he = new B(t.data)), { type: 1 });
			case 2:
				let e = t.data;
				try {
					return { type: 3, data: he.search(e) };
				} catch (r) {
					return (
						console.warn(
							`Invalid query: ${e} \u2013 see https://bit.ly/2s3ChXG`,
						),
						console.warn(r),
						{ type: 3, data: { items: [] } }
					);
				}
			default:
				throw new TypeError("Invalid message type");
		}
	}
	self.lunr = H.default;
	H.default.utils.warn = console.warn;
	addEventListener("message", async (t) => {
		postMessage(await Re(t.data));
	});
})();
/*! Bundled license information:

lunr/lunr.js:
  (**
   * lunr - http://lunrjs.com - A bit like Solr, but much smaller and not as bright - 2.3.9
   * Copyright (C) 2020 Oliver Nightingale
   * @license MIT
   *)
  (*!
   * lunr.utils
   * Copyright (C) 2020 Oliver Nightingale
   *)
  (*!
   * lunr.Set
   * Copyright (C) 2020 Oliver Nightingale
   *)
  (*!
   * lunr.tokenizer
   * Copyright (C) 2020 Oliver Nightingale
   *)
  (*!
   * lunr.Pipeline
   * Copyright (C) 2020 Oliver Nightingale
   *)
  (*!
   * lunr.Vector
   * Copyright (C) 2020 Oliver Nightingale
   *)
  (*!
   * lunr.stemmer
   * Copyright (C) 2020 Oliver Nightingale
   * Includes code from - http://tartarus.org/~martin/PorterStemmer/js.txt
   *)
  (*!
   * lunr.stopWordFilter
   * Copyright (C) 2020 Oliver Nightingale
   *)
  (*!
   * lunr.trimmer
   * Copyright (C) 2020 Oliver Nightingale
   *)
  (*!
   * lunr.TokenSet
   * Copyright (C) 2020 Oliver Nightingale
   *)
  (*!
   * lunr.Index
   * Copyright (C) 2020 Oliver Nightingale
   *)
  (*!
   * lunr.Builder
   * Copyright (C) 2020 Oliver Nightingale
   *)
*/
//# sourceMappingURL=search.3c529898f269de32baa032d52f8274bebfecf996533cdda5a0940fef5f46a420.js.map
