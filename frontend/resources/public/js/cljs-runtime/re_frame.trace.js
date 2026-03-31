goog.provide('re_frame.trace');
re_frame.trace.id = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
re_frame.trace._STAR_current_trace_STAR_ = null;
re_frame.trace.reset_tracing_BANG_ = (function re_frame$trace$reset_tracing_BANG_(){
return cljs.core.reset_BANG_(re_frame.trace.id,(0));
});
/**
 * @define {boolean}
 */
re_frame.trace.trace_enabled_QMARK_ = goog.define("re_frame.trace.trace_enabled_QMARK_",false);
/**
 * See https://groups.google.com/d/msg/clojurescript/jk43kmYiMhA/IHglVr_TPdgJ for more details
 */
re_frame.trace.is_trace_enabled_QMARK_ = (function re_frame$trace$is_trace_enabled_QMARK_(){
return re_frame.trace.trace_enabled_QMARK_;
});
re_frame.trace.trace_cbs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
if((typeof re_frame !== 'undefined') && (typeof re_frame.trace !== 'undefined') && (typeof re_frame.trace.traces !== 'undefined')){
} else {
re_frame.trace.traces = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentVector.EMPTY);
}
if((typeof re_frame !== 'undefined') && (typeof re_frame.trace !== 'undefined') && (typeof re_frame.trace.next_delivery !== 'undefined')){
} else {
re_frame.trace.next_delivery = cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0));
}
/**
 * Registers a tracing callback function which will receive a collection of one or more traces.
 *   Will replace an existing callback function if it shares the same key.
 */
re_frame.trace.register_trace_cb = (function re_frame$trace$register_trace_cb(key,f){
if(re_frame.trace.trace_enabled_QMARK_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(re_frame.trace.trace_cbs,cljs.core.assoc,key,f);
} else {
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Tracing is not enabled. Please set {\"re_frame.trace.trace_enabled_QMARK_\" true} in :closure-defines. See: https://github.com/day8/re-frame-10x#installation."], 0));
}
});
re_frame.trace.remove_trace_cb = (function re_frame$trace$remove_trace_cb(key){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.trace_cbs,cljs.core.dissoc,key);

return null;
});
re_frame.trace.next_id = (function re_frame$trace$next_id(){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(re_frame.trace.id,cljs.core.inc);
});
re_frame.trace.start_trace = (function re_frame$trace$start_trace(p__21366){
var map__21367 = p__21366;
var map__21367__$1 = cljs.core.__destructure_map(map__21367);
var operation = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21367__$1,new cljs.core.Keyword(null,"operation","operation",-1267664310));
var op_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21367__$1,new cljs.core.Keyword(null,"op-type","op-type",-1636141668));
var tags = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21367__$1,new cljs.core.Keyword(null,"tags","tags",1771418977));
var child_of = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__21367__$1,new cljs.core.Keyword(null,"child-of","child-of",-903376662));
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),re_frame.trace.next_id(),new cljs.core.Keyword(null,"operation","operation",-1267664310),operation,new cljs.core.Keyword(null,"op-type","op-type",-1636141668),op_type,new cljs.core.Keyword(null,"tags","tags",1771418977),tags,new cljs.core.Keyword(null,"child-of","child-of",-903376662),(function (){var or__5002__auto__ = child_of;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_);
}
})(),new cljs.core.Keyword(null,"start","start",-355208981),re_frame.interop.now()], null);
});
re_frame.trace.debounce_time = (50);
re_frame.trace.debounce = (function re_frame$trace$debounce(f,interval){
return goog.functions.debounce(f,interval);
});
re_frame.trace.schedule_debounce = re_frame.trace.debounce((function re_frame$trace$tracing_cb_debounced(){
var seq__21385_21472 = cljs.core.seq(cljs.core.deref(re_frame.trace.trace_cbs));
var chunk__21386_21473 = null;
var count__21387_21474 = (0);
var i__21388_21475 = (0);
while(true){
if((i__21388_21475 < count__21387_21474)){
var vec__21416_21477 = chunk__21386_21473.cljs$core$IIndexed$_nth$arity$2(null, i__21388_21475);
var k_21478 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21416_21477,(0),null);
var cb_21479 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21416_21477,(1),null);
try{var G__21422_21481 = cljs.core.deref(re_frame.trace.traces);
(cb_21479.cljs$core$IFn$_invoke$arity$1 ? cb_21479.cljs$core$IFn$_invoke$arity$1(G__21422_21481) : cb_21479.call(null, G__21422_21481));
}catch (e21420){var e_21482 = e21420;
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Error thrown from trace cb",k_21478,"while storing",cljs.core.deref(re_frame.trace.traces),e_21482], 0));
}

var G__21483 = seq__21385_21472;
var G__21484 = chunk__21386_21473;
var G__21485 = count__21387_21474;
var G__21486 = (i__21388_21475 + (1));
seq__21385_21472 = G__21483;
chunk__21386_21473 = G__21484;
count__21387_21474 = G__21485;
i__21388_21475 = G__21486;
continue;
} else {
var temp__5804__auto___21487 = cljs.core.seq(seq__21385_21472);
if(temp__5804__auto___21487){
var seq__21385_21488__$1 = temp__5804__auto___21487;
if(cljs.core.chunked_seq_QMARK_(seq__21385_21488__$1)){
var c__5525__auto___21489 = cljs.core.chunk_first(seq__21385_21488__$1);
var G__21490 = cljs.core.chunk_rest(seq__21385_21488__$1);
var G__21491 = c__5525__auto___21489;
var G__21492 = cljs.core.count(c__5525__auto___21489);
var G__21493 = (0);
seq__21385_21472 = G__21490;
chunk__21386_21473 = G__21491;
count__21387_21474 = G__21492;
i__21388_21475 = G__21493;
continue;
} else {
var vec__21430_21494 = cljs.core.first(seq__21385_21488__$1);
var k_21495 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21430_21494,(0),null);
var cb_21496 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__21430_21494,(1),null);
try{var G__21437_21497 = cljs.core.deref(re_frame.trace.traces);
(cb_21496.cljs$core$IFn$_invoke$arity$1 ? cb_21496.cljs$core$IFn$_invoke$arity$1(G__21437_21497) : cb_21496.call(null, G__21437_21497));
}catch (e21433){var e_21498 = e21433;
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Error thrown from trace cb",k_21495,"while storing",cljs.core.deref(re_frame.trace.traces),e_21498], 0));
}

var G__21499 = cljs.core.next(seq__21385_21488__$1);
var G__21500 = null;
var G__21501 = (0);
var G__21502 = (0);
seq__21385_21472 = G__21499;
chunk__21386_21473 = G__21500;
count__21387_21474 = G__21501;
i__21388_21475 = G__21502;
continue;
}
} else {
}
}
break;
}

return cljs.core.reset_BANG_(re_frame.trace.traces,cljs.core.PersistentVector.EMPTY);
}),re_frame.trace.debounce_time);
re_frame.trace.run_tracing_callbacks_BANG_ = (function re_frame$trace$run_tracing_callbacks_BANG_(now){
if(((cljs.core.deref(re_frame.trace.next_delivery) - (25)) < now)){
(re_frame.trace.schedule_debounce.cljs$core$IFn$_invoke$arity$0 ? re_frame.trace.schedule_debounce.cljs$core$IFn$_invoke$arity$0() : re_frame.trace.schedule_debounce.call(null, ));

return cljs.core.reset_BANG_(re_frame.trace.next_delivery,(now + re_frame.trace.debounce_time));
} else {
return null;
}
});

//# sourceMappingURL=re_frame.trace.js.map
