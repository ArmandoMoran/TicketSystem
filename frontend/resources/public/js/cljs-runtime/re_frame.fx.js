goog.provide('re_frame.fx');
re_frame.fx.kind = new cljs.core.Keyword(null,"fx","fx",-1237829572);
if(cljs.core.truth_((re_frame.registrar.kinds.cljs$core$IFn$_invoke$arity$1 ? re_frame.registrar.kinds.cljs$core$IFn$_invoke$arity$1(re_frame.fx.kind) : re_frame.registrar.kinds.call(null, re_frame.fx.kind)))){
} else {
throw (new Error("Assert failed: (re-frame.registrar/kinds kind)"));
}
re_frame.fx.reg_fx = (function re_frame$fx$reg_fx(id,handler){
return re_frame.registrar.register_handler(re_frame.fx.kind,id,handler);
});
/**
 * An interceptor whose `:after` actions the contents of `:effects`. As a result,
 *   this interceptor is Domino 3.
 * 
 *   This interceptor is silently added (by reg-event-db etc) to the front of
 *   interceptor chains for all events.
 * 
 *   For each key in `:effects` (a map), it calls the registered `effects handler`
 *   (see `reg-fx` for registration of effect handlers).
 * 
 *   So, if `:effects` was:
 *    {:dispatch  [:hello 42]
 *     :db        {...}
 *     :undo      "set flag"}
 * 
 *   it will call the registered effect handlers for each of the map's keys:
 *   `:dispatch`, `:undo` and `:db`. When calling each handler, provides the map
 *   value for that key - so in the example above the effect handler for :dispatch
 *   will be given one arg `[:hello 42]`.
 * 
 *   You cannot rely on the ordering in which effects are executed, other than that
 *   `:db` is guaranteed to be executed first.
 */
re_frame.fx.do_fx = re_frame.interceptor.__GT_interceptor.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"id","id",-1388402092),new cljs.core.Keyword(null,"do-fx","do-fx",1194163050),new cljs.core.Keyword(null,"after","after",594996914),(function re_frame$fx$do_fx_after(context){
if(re_frame.trace.is_trace_enabled_QMARK_()){
var _STAR_current_trace_STAR__orig_val__22290 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__22291 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("event","do-fx","event/do-fx",1357330452)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__22291);

try{try{var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5804__auto___22525 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5804__auto___22525)){
var new_db_22526 = temp__5804__auto___22525;
var fexpr__22302_22527 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,new cljs.core.Keyword(null,"db","db",993250759),false);
(fexpr__22302_22527.cljs$core$IFn$_invoke$arity$1 ? fexpr__22302_22527.cljs$core$IFn$_invoke$arity$1(new_db_22526) : fexpr__22302_22527.call(null, new_db_22526));
} else {
}

var seq__22304 = cljs.core.seq(effects_without_db);
var chunk__22305 = null;
var count__22306 = (0);
var i__22307 = (0);
while(true){
if((i__22307 < count__22306)){
var vec__22320 = chunk__22305.cljs$core$IIndexed$_nth$arity$2(null, i__22307);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22320,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22320,(1),null);
var temp__5802__auto___22528 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___22528)){
var effect_fn_22529 = temp__5802__auto___22528;
(effect_fn_22529.cljs$core$IFn$_invoke$arity$1 ? effect_fn_22529.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_22529.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__22530 = seq__22304;
var G__22531 = chunk__22305;
var G__22532 = count__22306;
var G__22533 = (i__22307 + (1));
seq__22304 = G__22530;
chunk__22305 = G__22531;
count__22306 = G__22532;
i__22307 = G__22533;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22304);
if(temp__5804__auto__){
var seq__22304__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22304__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22304__$1);
var G__22534 = cljs.core.chunk_rest(seq__22304__$1);
var G__22535 = c__5525__auto__;
var G__22536 = cljs.core.count(c__5525__auto__);
var G__22537 = (0);
seq__22304 = G__22534;
chunk__22305 = G__22535;
count__22306 = G__22536;
i__22307 = G__22537;
continue;
} else {
var vec__22326 = cljs.core.first(seq__22304__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22326,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22326,(1),null);
var temp__5802__auto___22538 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___22538)){
var effect_fn_22539 = temp__5802__auto___22538;
(effect_fn_22539.cljs$core$IFn$_invoke$arity$1 ? effect_fn_22539.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_22539.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__22540 = cljs.core.next(seq__22304__$1);
var G__22541 = null;
var G__22542 = (0);
var G__22543 = (0);
seq__22304 = G__22540;
chunk__22305 = G__22541;
count__22306 = G__22542;
i__22307 = G__22543;
continue;
}
} else {
return null;
}
}
break;
}
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__21315__auto___22544 = re_frame.interop.now();
var duration__21316__auto___22545 = (end__21315__auto___22544 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__21316__auto___22545,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),re_frame.interop.now()], 0)));

re_frame.trace.run_tracing_callbacks_BANG_(end__21315__auto___22544);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__22290);
}} else {
var effects = new cljs.core.Keyword(null,"effects","effects",-282369292).cljs$core$IFn$_invoke$arity$1(context);
var effects_without_db = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(effects,new cljs.core.Keyword(null,"db","db",993250759));
var temp__5804__auto___22546 = new cljs.core.Keyword(null,"db","db",993250759).cljs$core$IFn$_invoke$arity$1(effects);
if(cljs.core.truth_(temp__5804__auto___22546)){
var new_db_22547 = temp__5804__auto___22546;
var fexpr__22341_22548 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,new cljs.core.Keyword(null,"db","db",993250759),false);
(fexpr__22341_22548.cljs$core$IFn$_invoke$arity$1 ? fexpr__22341_22548.cljs$core$IFn$_invoke$arity$1(new_db_22547) : fexpr__22341_22548.call(null, new_db_22547));
} else {
}

var seq__22343 = cljs.core.seq(effects_without_db);
var chunk__22344 = null;
var count__22345 = (0);
var i__22346 = (0);
while(true){
if((i__22346 < count__22345)){
var vec__22362 = chunk__22344.cljs$core$IIndexed$_nth$arity$2(null, i__22346);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22362,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22362,(1),null);
var temp__5802__auto___22549 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___22549)){
var effect_fn_22550 = temp__5802__auto___22549;
(effect_fn_22550.cljs$core$IFn$_invoke$arity$1 ? effect_fn_22550.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_22550.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__22551 = seq__22343;
var G__22552 = chunk__22344;
var G__22553 = count__22345;
var G__22554 = (i__22346 + (1));
seq__22343 = G__22551;
chunk__22344 = G__22552;
count__22345 = G__22553;
i__22346 = G__22554;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22343);
if(temp__5804__auto__){
var seq__22343__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22343__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22343__$1);
var G__22555 = cljs.core.chunk_rest(seq__22343__$1);
var G__22556 = c__5525__auto__;
var G__22557 = cljs.core.count(c__5525__auto__);
var G__22558 = (0);
seq__22343 = G__22555;
chunk__22344 = G__22556;
count__22345 = G__22557;
i__22346 = G__22558;
continue;
} else {
var vec__22372 = cljs.core.first(seq__22343__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22372,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22372,(1),null);
var temp__5802__auto___22559 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___22559)){
var effect_fn_22561 = temp__5802__auto___22559;
(effect_fn_22561.cljs$core$IFn$_invoke$arity$1 ? effect_fn_22561.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_22561.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: no handler registered for effect:",effect_key,". Ignoring.",((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"event","event",301435442),effect_key))?["You may be trying to return a coeffect map from an event-fx handler. ","See https://day8.github.io/re-frame/use-cofx-as-fx/"].join(''):null)], 0));
}


var G__22564 = cljs.core.next(seq__22343__$1);
var G__22565 = null;
var G__22566 = (0);
var G__22567 = (0);
seq__22343 = G__22564;
chunk__22344 = G__22565;
count__22345 = G__22566;
i__22346 = G__22567;
continue;
}
} else {
return null;
}
}
break;
}
}
})], 0));
re_frame.fx.dispatch_later = (function re_frame$fx$dispatch_later(p__22384){
var map__22385 = p__22384;
var map__22385__$1 = cljs.core.__destructure_map(map__22385);
var effect = map__22385__$1;
var ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22385__$1,new cljs.core.Keyword(null,"ms","ms",-1152709733));
var dispatch = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__22385__$1,new cljs.core.Keyword(null,"dispatch","dispatch",1319337009));
if(((cljs.core.empty_QMARK_(dispatch)) || ((!(typeof ms === 'number'))))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch-later value:",effect], 0));
} else {
return re_frame.interop.set_timeout_BANG_((function (){
return re_frame.router.dispatch(dispatch);
}),ms);
}
});
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch-later","dispatch-later",291951390),(function (value){
if(cljs.core.map_QMARK_(value)){
return re_frame.fx.dispatch_later(value);
} else {
var seq__22406 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__22407 = null;
var count__22408 = (0);
var i__22409 = (0);
while(true){
if((i__22409 < count__22408)){
var effect = chunk__22407.cljs$core$IIndexed$_nth$arity$2(null, i__22409);
re_frame.fx.dispatch_later(effect);


var G__22576 = seq__22406;
var G__22577 = chunk__22407;
var G__22578 = count__22408;
var G__22579 = (i__22409 + (1));
seq__22406 = G__22576;
chunk__22407 = G__22577;
count__22408 = G__22578;
i__22409 = G__22579;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22406);
if(temp__5804__auto__){
var seq__22406__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22406__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22406__$1);
var G__22580 = cljs.core.chunk_rest(seq__22406__$1);
var G__22581 = c__5525__auto__;
var G__22582 = cljs.core.count(c__5525__auto__);
var G__22583 = (0);
seq__22406 = G__22580;
chunk__22407 = G__22581;
count__22408 = G__22582;
i__22409 = G__22583;
continue;
} else {
var effect = cljs.core.first(seq__22406__$1);
re_frame.fx.dispatch_later(effect);


var G__22584 = cljs.core.next(seq__22406__$1);
var G__22585 = null;
var G__22586 = (0);
var G__22587 = (0);
seq__22406 = G__22584;
chunk__22407 = G__22585;
count__22408 = G__22586;
i__22409 = G__22587;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"fx","fx",-1237829572),(function (seq_of_effects){
if((!(cljs.core.sequential_QMARK_(seq_of_effects)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect expects a seq, but was given ",cljs.core.type(seq_of_effects)], 0));
} else {
var seq__22424 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,seq_of_effects));
var chunk__22425 = null;
var count__22426 = (0);
var i__22427 = (0);
while(true){
if((i__22427 < count__22426)){
var vec__22447 = chunk__22425.cljs$core$IIndexed$_nth$arity$2(null, i__22427);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22447,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22447,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5802__auto___22590 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___22590)){
var effect_fn_22591 = temp__5802__auto___22590;
(effect_fn_22591.cljs$core$IFn$_invoke$arity$1 ? effect_fn_22591.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_22591.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__22594 = seq__22424;
var G__22595 = chunk__22425;
var G__22596 = count__22426;
var G__22597 = (i__22427 + (1));
seq__22424 = G__22594;
chunk__22425 = G__22595;
count__22426 = G__22596;
i__22427 = G__22597;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22424);
if(temp__5804__auto__){
var seq__22424__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22424__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22424__$1);
var G__22599 = cljs.core.chunk_rest(seq__22424__$1);
var G__22600 = c__5525__auto__;
var G__22601 = cljs.core.count(c__5525__auto__);
var G__22602 = (0);
seq__22424 = G__22599;
chunk__22425 = G__22600;
count__22426 = G__22601;
i__22427 = G__22602;
continue;
} else {
var vec__22452 = cljs.core.first(seq__22424__$1);
var effect_key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22452,(0),null);
var effect_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__22452,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"db","db",993250759),effect_key)){
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: \":fx\" effect should not contain a :db effect"], 0));
} else {
}

var temp__5802__auto___22604 = re_frame.registrar.get_handler.cljs$core$IFn$_invoke$arity$3(re_frame.fx.kind,effect_key,false);
if(cljs.core.truth_(temp__5802__auto___22604)){
var effect_fn_22605 = temp__5802__auto___22604;
(effect_fn_22605.cljs$core$IFn$_invoke$arity$1 ? effect_fn_22605.cljs$core$IFn$_invoke$arity$1(effect_value) : effect_fn_22605.call(null, effect_value));
} else {
re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"warn","warn",-436710552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: in \":fx\" effect found ",effect_key," which has no associated handler. Ignoring."], 0));
}


var G__22606 = cljs.core.next(seq__22424__$1);
var G__22607 = null;
var G__22608 = (0);
var G__22609 = (0);
seq__22424 = G__22606;
chunk__22425 = G__22607;
count__22426 = G__22608;
i__22427 = G__22609;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),(function (value){
if((!(cljs.core.vector_QMARK_(value)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch value. Expected a vector, but got:",value], 0));
} else {
return re_frame.router.dispatch(value);
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"dispatch-n","dispatch-n",-504469236),(function (value){
if((!(cljs.core.sequential_QMARK_(value)))){
return re_frame.loggers.console.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"error","error",-978969032),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["re-frame: ignoring bad :dispatch-n value. Expected a collection, but got:",value], 0));
} else {
var seq__22461 = cljs.core.seq(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,value));
var chunk__22462 = null;
var count__22463 = (0);
var i__22464 = (0);
while(true){
if((i__22464 < count__22463)){
var event = chunk__22462.cljs$core$IIndexed$_nth$arity$2(null, i__22464);
re_frame.router.dispatch(event);


var G__22611 = seq__22461;
var G__22612 = chunk__22462;
var G__22613 = count__22463;
var G__22614 = (i__22464 + (1));
seq__22461 = G__22611;
chunk__22462 = G__22612;
count__22463 = G__22613;
i__22464 = G__22614;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22461);
if(temp__5804__auto__){
var seq__22461__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22461__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22461__$1);
var G__22617 = cljs.core.chunk_rest(seq__22461__$1);
var G__22618 = c__5525__auto__;
var G__22619 = cljs.core.count(c__5525__auto__);
var G__22620 = (0);
seq__22461 = G__22617;
chunk__22462 = G__22618;
count__22463 = G__22619;
i__22464 = G__22620;
continue;
} else {
var event = cljs.core.first(seq__22461__$1);
re_frame.router.dispatch(event);


var G__22622 = cljs.core.next(seq__22461__$1);
var G__22623 = null;
var G__22624 = (0);
var G__22625 = (0);
seq__22461 = G__22622;
chunk__22462 = G__22623;
count__22463 = G__22624;
i__22464 = G__22625;
continue;
}
} else {
return null;
}
}
break;
}
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"deregister-event-handler","deregister-event-handler",-1096518994),(function (value){
var clear_event = cljs.core.partial.cljs$core$IFn$_invoke$arity$2(re_frame.registrar.clear_handlers,re_frame.events.kind);
if(cljs.core.sequential_QMARK_(value)){
var seq__22487 = cljs.core.seq(value);
var chunk__22488 = null;
var count__22489 = (0);
var i__22490 = (0);
while(true){
if((i__22490 < count__22489)){
var event = chunk__22488.cljs$core$IIndexed$_nth$arity$2(null, i__22490);
clear_event(event);


var G__22628 = seq__22487;
var G__22629 = chunk__22488;
var G__22630 = count__22489;
var G__22631 = (i__22490 + (1));
seq__22487 = G__22628;
chunk__22488 = G__22629;
count__22489 = G__22630;
i__22490 = G__22631;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__22487);
if(temp__5804__auto__){
var seq__22487__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__22487__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__22487__$1);
var G__22632 = cljs.core.chunk_rest(seq__22487__$1);
var G__22633 = c__5525__auto__;
var G__22634 = cljs.core.count(c__5525__auto__);
var G__22635 = (0);
seq__22487 = G__22632;
chunk__22488 = G__22633;
count__22489 = G__22634;
i__22490 = G__22635;
continue;
} else {
var event = cljs.core.first(seq__22487__$1);
clear_event(event);


var G__22636 = cljs.core.next(seq__22487__$1);
var G__22637 = null;
var G__22638 = (0);
var G__22639 = (0);
seq__22487 = G__22636;
chunk__22488 = G__22637;
count__22489 = G__22638;
i__22490 = G__22639;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return clear_event(value);
}
}));
re_frame.fx.reg_fx(new cljs.core.Keyword(null,"db","db",993250759),(function (value){
if((!((cljs.core.deref(re_frame.db.app_db) === value)))){
return cljs.core.reset_BANG_(re_frame.db.app_db,value);
} else {
if(re_frame.trace.is_trace_enabled_QMARK_()){
var _STAR_current_trace_STAR__orig_val__22518 = re_frame.trace._STAR_current_trace_STAR_;
var _STAR_current_trace_STAR__temp_val__22519 = re_frame.trace.start_trace(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op-type","op-type",-1636141668),new cljs.core.Keyword("reagent","quiescent","reagent/quiescent",-16138681)], null));
(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__temp_val__22519);

try{try{return null;
}finally {if(re_frame.trace.is_trace_enabled_QMARK_()){
var end__21315__auto___22644 = re_frame.interop.now();
var duration__21316__auto___22645 = (end__21315__auto___22644 - new cljs.core.Keyword(null,"start","start",-355208981).cljs$core$IFn$_invoke$arity$1(re_frame.trace._STAR_current_trace_STAR_));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(re_frame.trace.traces,cljs.core.conj,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(re_frame.trace._STAR_current_trace_STAR_,new cljs.core.Keyword(null,"duration","duration",1444101068),duration__21316__auto___22645,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"end","end",-268185958),re_frame.interop.now()], 0)));

re_frame.trace.run_tracing_callbacks_BANG_(end__21315__auto___22644);
} else {
}
}}finally {(re_frame.trace._STAR_current_trace_STAR_ = _STAR_current_trace_STAR__orig_val__22518);
}} else {
return null;
}
}
}));

//# sourceMappingURL=re_frame.fx.js.map
