goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16258 = (function (f,blockable,meta16259){
this.f = f;
this.blockable = blockable;
this.meta16259 = meta16259;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16258.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16260,meta16259__$1){
var self__ = this;
var _16260__$1 = this;
return (new cljs.core.async.t_cljs$core$async16258(self__.f,self__.blockable,meta16259__$1));
}));

(cljs.core.async.t_cljs$core$async16258.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16260){
var self__ = this;
var _16260__$1 = this;
return self__.meta16259;
}));

(cljs.core.async.t_cljs$core$async16258.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16258.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async16258.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async16258.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async16258.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta16259","meta16259",86714950,null)], null);
}));

(cljs.core.async.t_cljs$core$async16258.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16258.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16258");

(cljs.core.async.t_cljs$core$async16258.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async16258");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16258.
 */
cljs.core.async.__GT_t_cljs$core$async16258 = (function cljs$core$async$__GT_t_cljs$core$async16258(f,blockable,meta16259){
return (new cljs.core.async.t_cljs$core$async16258(f,blockable,meta16259));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__16238 = arguments.length;
switch (G__16238) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async16258(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__16301 = arguments.length;
switch (G__16301) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__16312 = arguments.length;
switch (G__16312) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__16320 = arguments.length;
switch (G__16320) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_19886 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_19886) : fn1.call(null, val_19886));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_19886) : fn1.call(null, val_19886));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__16342 = arguments.length;
switch (G__16342) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5802__auto__)){
var ret = temp__5802__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5802__auto__)){
var retb = temp__5802__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null, ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null, ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5593__auto___19890 = n;
var x_19891 = (0);
while(true){
if((x_19891 < n__5593__auto___19890)){
(a[x_19891] = x_19891);

var G__19892 = (x_19891 + (1));
x_19891 = G__19892;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16361 = (function (flag,meta16362){
this.flag = flag;
this.meta16362 = meta16362;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16361.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16363,meta16362__$1){
var self__ = this;
var _16363__$1 = this;
return (new cljs.core.async.t_cljs$core$async16361(self__.flag,meta16362__$1));
}));

(cljs.core.async.t_cljs$core$async16361.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16363){
var self__ = this;
var _16363__$1 = this;
return self__.meta16362;
}));

(cljs.core.async.t_cljs$core$async16361.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16361.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async16361.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async16361.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async16361.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta16362","meta16362",1209048284,null)], null);
}));

(cljs.core.async.t_cljs$core$async16361.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16361.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16361");

(cljs.core.async.t_cljs$core$async16361.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async16361");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16361.
 */
cljs.core.async.__GT_t_cljs$core$async16361 = (function cljs$core$async$__GT_t_cljs$core$async16361(flag,meta16362){
return (new cljs.core.async.t_cljs$core$async16361(flag,meta16362));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async16361(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async16371 = (function (flag,cb,meta16372){
this.flag = flag;
this.cb = cb;
this.meta16372 = meta16372;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async16371.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_16373,meta16372__$1){
var self__ = this;
var _16373__$1 = this;
return (new cljs.core.async.t_cljs$core$async16371(self__.flag,self__.cb,meta16372__$1));
}));

(cljs.core.async.t_cljs$core$async16371.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_16373){
var self__ = this;
var _16373__$1 = this;
return self__.meta16372;
}));

(cljs.core.async.t_cljs$core$async16371.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async16371.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async16371.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async16371.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async16371.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta16372","meta16372",451318123,null)], null);
}));

(cljs.core.async.t_cljs$core$async16371.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async16371.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async16371");

(cljs.core.async.t_cljs$core$async16371.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async16371");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async16371.
 */
cljs.core.async.__GT_t_cljs$core$async16371 = (function cljs$core$async$__GT_t_cljs$core$async16371(flag,cb,meta16372){
return (new cljs.core.async.t_cljs$core$async16371(flag,cb,meta16372));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async16371(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var n = cljs.core.count(ports);
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null, (0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null, (1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,n,idxs,priority){
return (function (p1__16395_SHARP_){
var G__16408 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__16395_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__16408) : fret.call(null, G__16408));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__16396_SHARP_){
var G__16418 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__16396_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__16418) : fret.call(null, G__16418));
});})(i,idx,port,wport,flag,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5002__auto__ = wport;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return port;
}
})()], null));
} else {
var G__19912 = (i + (1));
i = G__19912;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5002__auto__ = ret;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5804__auto__ = (function (){var and__5000__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null, );
if(cljs.core.truth_(and__5000__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null, );
} else {
return and__5000__auto__;
}
})();
if(cljs.core.truth_(temp__5804__auto__)){
var got = temp__5804__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___19913 = arguments.length;
var i__5727__auto___19914 = (0);
while(true){
if((i__5727__auto___19914 < len__5726__auto___19913)){
args__5732__auto__.push((arguments[i__5727__auto___19914]));

var G__19915 = (i__5727__auto___19914 + (1));
i__5727__auto___19914 = G__19915;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__16432){
var map__16433 = p__16432;
var map__16433__$1 = cljs.core.__destructure_map(map__16433);
var opts = map__16433__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq16428){
var G__16429 = cljs.core.first(seq16428);
var seq16428__$1 = cljs.core.next(seq16428);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__16429,seq16428__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__16454 = arguments.length;
switch (G__16454) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__16078__auto___19928 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_16606){
var state_val_16607 = (state_16606[(1)]);
if((state_val_16607 === (7))){
var inst_16593 = (state_16606[(2)]);
var state_16606__$1 = state_16606;
var statearr_16655_19929 = state_16606__$1;
(statearr_16655_19929[(2)] = inst_16593);

(statearr_16655_19929[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16607 === (1))){
var state_16606__$1 = state_16606;
var statearr_16660_19930 = state_16606__$1;
(statearr_16660_19930[(2)] = null);

(statearr_16660_19930[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16607 === (4))){
var inst_16554 = (state_16606[(7)]);
var inst_16554__$1 = (state_16606[(2)]);
var inst_16569 = (inst_16554__$1 == null);
var state_16606__$1 = (function (){var statearr_16674 = state_16606;
(statearr_16674[(7)] = inst_16554__$1);

return statearr_16674;
})();
if(cljs.core.truth_(inst_16569)){
var statearr_16680_19932 = state_16606__$1;
(statearr_16680_19932[(1)] = (5));

} else {
var statearr_16682_19934 = state_16606__$1;
(statearr_16682_19934[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16607 === (13))){
var state_16606__$1 = state_16606;
var statearr_16685_19938 = state_16606__$1;
(statearr_16685_19938[(2)] = null);

(statearr_16685_19938[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16607 === (6))){
var inst_16554 = (state_16606[(7)]);
var state_16606__$1 = state_16606;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16606__$1,(11),to,inst_16554);
} else {
if((state_val_16607 === (3))){
var inst_16597 = (state_16606[(2)]);
var state_16606__$1 = state_16606;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16606__$1,inst_16597);
} else {
if((state_val_16607 === (12))){
var state_16606__$1 = state_16606;
var statearr_16695_19939 = state_16606__$1;
(statearr_16695_19939[(2)] = null);

(statearr_16695_19939[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16607 === (2))){
var state_16606__$1 = state_16606;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16606__$1,(4),from);
} else {
if((state_val_16607 === (11))){
var inst_16585 = (state_16606[(2)]);
var state_16606__$1 = state_16606;
if(cljs.core.truth_(inst_16585)){
var statearr_16697_19940 = state_16606__$1;
(statearr_16697_19940[(1)] = (12));

} else {
var statearr_16698_19941 = state_16606__$1;
(statearr_16698_19941[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16607 === (9))){
var state_16606__$1 = state_16606;
var statearr_16699_19942 = state_16606__$1;
(statearr_16699_19942[(2)] = null);

(statearr_16699_19942[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16607 === (5))){
var state_16606__$1 = state_16606;
if(cljs.core.truth_(close_QMARK_)){
var statearr_16700_19944 = state_16606__$1;
(statearr_16700_19944[(1)] = (8));

} else {
var statearr_16705_19949 = state_16606__$1;
(statearr_16705_19949[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16607 === (14))){
var inst_16591 = (state_16606[(2)]);
var state_16606__$1 = state_16606;
var statearr_16712_19951 = state_16606__$1;
(statearr_16712_19951[(2)] = inst_16591);

(statearr_16712_19951[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16607 === (10))){
var inst_16579 = (state_16606[(2)]);
var state_16606__$1 = state_16606;
var statearr_16739_19953 = state_16606__$1;
(statearr_16739_19953[(2)] = inst_16579);

(statearr_16739_19953[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16607 === (8))){
var inst_16575 = cljs.core.async.close_BANG_(to);
var state_16606__$1 = state_16606;
var statearr_16755_19954 = state_16606__$1;
(statearr_16755_19954[(2)] = inst_16575);

(statearr_16755_19954[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14533__auto__ = null;
var cljs$core$async$state_machine__14533__auto____0 = (function (){
var statearr_16779 = [null,null,null,null,null,null,null,null];
(statearr_16779[(0)] = cljs$core$async$state_machine__14533__auto__);

(statearr_16779[(1)] = (1));

return statearr_16779;
});
var cljs$core$async$state_machine__14533__auto____1 = (function (state_16606){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_16606);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e16794){var ex__14536__auto__ = e16794;
var statearr_16799_19955 = state_16606;
(statearr_16799_19955[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_16606[(4)]))){
var statearr_16800_19956 = state_16606;
(statearr_16800_19956[(1)] = cljs.core.first((state_16606[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19957 = state_16606;
state_16606 = G__19957;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$state_machine__14533__auto__ = function(state_16606){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14533__auto____1.call(this,state_16606);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14533__auto____0;
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14533__auto____1;
return cljs$core$async$state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_16801 = f__16079__auto__();
(statearr_16801[(6)] = c__16078__auto___19928);

return statearr_16801;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__16824){
var vec__16830 = p__16824;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16830,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16830,(1),null);
var job = vec__16830;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__16078__auto___19960 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_16838){
var state_val_16840 = (state_16838[(1)]);
if((state_val_16840 === (1))){
var state_16838__$1 = state_16838;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_16838__$1,(2),res,v);
} else {
if((state_val_16840 === (2))){
var inst_16835 = (state_16838[(2)]);
var inst_16836 = cljs.core.async.close_BANG_(res);
var state_16838__$1 = (function (){var statearr_16844 = state_16838;
(statearr_16844[(7)] = inst_16835);

return statearr_16844;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_16838__$1,inst_16836);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0 = (function (){
var statearr_16848 = [null,null,null,null,null,null,null,null];
(statearr_16848[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__);

(statearr_16848[(1)] = (1));

return statearr_16848;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1 = (function (state_16838){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_16838);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e16854){var ex__14536__auto__ = e16854;
var statearr_16860_19963 = state_16838;
(statearr_16860_19963[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_16838[(4)]))){
var statearr_16863_19968 = state_16838;
(statearr_16863_19968[(1)] = cljs.core.first((state_16838[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19969 = state_16838;
state_16838 = G__19969;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__ = function(state_16838){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1.call(this,state_16838);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_16878 = f__16079__auto__();
(statearr_16878[(6)] = c__16078__auto___19960);

return statearr_16878;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__16880){
var vec__16881 = p__16880;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16881,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16881,(1),null);
var job = vec__16881;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null, v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5593__auto___19975 = n;
var __19976 = (0);
while(true){
if((__19976 < n__5593__auto___19975)){
var G__16891_19977 = type;
var G__16891_19978__$1 = (((G__16891_19977 instanceof cljs.core.Keyword))?G__16891_19977.fqn:null);
switch (G__16891_19978__$1) {
case "compute":
var c__16078__auto___19980 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__19976,c__16078__auto___19980,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async){
return (function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = ((function (__19976,c__16078__auto___19980,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async){
return (function (state_16955){
var state_val_16956 = (state_16955[(1)]);
if((state_val_16956 === (1))){
var state_16955__$1 = state_16955;
var statearr_16958_19981 = state_16955__$1;
(statearr_16958_19981[(2)] = null);

(statearr_16958_19981[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16956 === (2))){
var state_16955__$1 = state_16955;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16955__$1,(4),jobs);
} else {
if((state_val_16956 === (3))){
var inst_16953 = (state_16955[(2)]);
var state_16955__$1 = state_16955;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16955__$1,inst_16953);
} else {
if((state_val_16956 === (4))){
var inst_16941 = (state_16955[(2)]);
var inst_16942 = process__$1(inst_16941);
var state_16955__$1 = state_16955;
if(cljs.core.truth_(inst_16942)){
var statearr_16959_19982 = state_16955__$1;
(statearr_16959_19982[(1)] = (5));

} else {
var statearr_16960_19983 = state_16955__$1;
(statearr_16960_19983[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16956 === (5))){
var state_16955__$1 = state_16955;
var statearr_16961_19984 = state_16955__$1;
(statearr_16961_19984[(2)] = null);

(statearr_16961_19984[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16956 === (6))){
var state_16955__$1 = state_16955;
var statearr_16962_19985 = state_16955__$1;
(statearr_16962_19985[(2)] = null);

(statearr_16962_19985[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16956 === (7))){
var inst_16951 = (state_16955[(2)]);
var state_16955__$1 = state_16955;
var statearr_16963_19986 = state_16955__$1;
(statearr_16963_19986[(2)] = inst_16951);

(statearr_16963_19986[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__19976,c__16078__auto___19980,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async))
;
return ((function (__19976,switch__14532__auto__,c__16078__auto___19980,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0 = (function (){
var statearr_16964 = [null,null,null,null,null,null,null];
(statearr_16964[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__);

(statearr_16964[(1)] = (1));

return statearr_16964;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1 = (function (state_16955){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_16955);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e16966){var ex__14536__auto__ = e16966;
var statearr_16967_19987 = state_16955;
(statearr_16967_19987[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_16955[(4)]))){
var statearr_16968_19988 = state_16955;
(statearr_16968_19988[(1)] = cljs.core.first((state_16955[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__19989 = state_16955;
state_16955 = G__19989;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__ = function(state_16955){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1.call(this,state_16955);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__;
})()
;})(__19976,switch__14532__auto__,c__16078__auto___19980,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async))
})();
var state__16080__auto__ = (function (){var statearr_16975 = f__16079__auto__();
(statearr_16975[(6)] = c__16078__auto___19980);

return statearr_16975;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
});})(__19976,c__16078__auto___19980,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async))
);


break;
case "async":
var c__16078__auto___19990 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__19976,c__16078__auto___19990,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async){
return (function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = ((function (__19976,c__16078__auto___19990,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async){
return (function (state_16990){
var state_val_16991 = (state_16990[(1)]);
if((state_val_16991 === (1))){
var state_16990__$1 = state_16990;
var statearr_16995_19991 = state_16990__$1;
(statearr_16995_19991[(2)] = null);

(statearr_16995_19991[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16991 === (2))){
var state_16990__$1 = state_16990;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_16990__$1,(4),jobs);
} else {
if((state_val_16991 === (3))){
var inst_16988 = (state_16990[(2)]);
var state_16990__$1 = state_16990;
return cljs.core.async.impl.ioc_helpers.return_chan(state_16990__$1,inst_16988);
} else {
if((state_val_16991 === (4))){
var inst_16980 = (state_16990[(2)]);
var inst_16981 = async(inst_16980);
var state_16990__$1 = state_16990;
if(cljs.core.truth_(inst_16981)){
var statearr_16999_19997 = state_16990__$1;
(statearr_16999_19997[(1)] = (5));

} else {
var statearr_17000_19998 = state_16990__$1;
(statearr_17000_19998[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16991 === (5))){
var state_16990__$1 = state_16990;
var statearr_17001_20000 = state_16990__$1;
(statearr_17001_20000[(2)] = null);

(statearr_17001_20000[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16991 === (6))){
var state_16990__$1 = state_16990;
var statearr_17002_20002 = state_16990__$1;
(statearr_17002_20002[(2)] = null);

(statearr_17002_20002[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_16991 === (7))){
var inst_16986 = (state_16990[(2)]);
var state_16990__$1 = state_16990;
var statearr_17004_20003 = state_16990__$1;
(statearr_17004_20003[(2)] = inst_16986);

(statearr_17004_20003[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__19976,c__16078__auto___19990,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async))
;
return ((function (__19976,switch__14532__auto__,c__16078__auto___19990,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0 = (function (){
var statearr_17005 = [null,null,null,null,null,null,null];
(statearr_17005[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__);

(statearr_17005[(1)] = (1));

return statearr_17005;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1 = (function (state_16990){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_16990);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e17006){var ex__14536__auto__ = e17006;
var statearr_17007_20009 = state_16990;
(statearr_17007_20009[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_16990[(4)]))){
var statearr_17008_20010 = state_16990;
(statearr_17008_20010[(1)] = cljs.core.first((state_16990[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20011 = state_16990;
state_16990 = G__20011;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__ = function(state_16990){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1.call(this,state_16990);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__;
})()
;})(__19976,switch__14532__auto__,c__16078__auto___19990,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async))
})();
var state__16080__auto__ = (function (){var statearr_17012 = f__16079__auto__();
(statearr_17012[(6)] = c__16078__auto___19990);

return statearr_17012;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
});})(__19976,c__16078__auto___19990,G__16891_19977,G__16891_19978__$1,n__5593__auto___19975,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__16891_19978__$1)].join('')));

}

var G__20012 = (__19976 + (1));
__19976 = G__20012;
continue;
} else {
}
break;
}

var c__16078__auto___20013 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_17041){
var state_val_17042 = (state_17041[(1)]);
if((state_val_17042 === (7))){
var inst_17036 = (state_17041[(2)]);
var state_17041__$1 = state_17041;
var statearr_17052_20014 = state_17041__$1;
(statearr_17052_20014[(2)] = inst_17036);

(statearr_17052_20014[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17042 === (1))){
var state_17041__$1 = state_17041;
var statearr_17057_20016 = state_17041__$1;
(statearr_17057_20016[(2)] = null);

(statearr_17057_20016[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17042 === (4))){
var inst_17021 = (state_17041[(7)]);
var inst_17021__$1 = (state_17041[(2)]);
var inst_17022 = (inst_17021__$1 == null);
var state_17041__$1 = (function (){var statearr_17061 = state_17041;
(statearr_17061[(7)] = inst_17021__$1);

return statearr_17061;
})();
if(cljs.core.truth_(inst_17022)){
var statearr_17062_20018 = state_17041__$1;
(statearr_17062_20018[(1)] = (5));

} else {
var statearr_17063_20019 = state_17041__$1;
(statearr_17063_20019[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17042 === (6))){
var inst_17021 = (state_17041[(7)]);
var inst_17026 = (state_17041[(8)]);
var inst_17026__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_17027 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_17028 = [inst_17021,inst_17026__$1];
var inst_17029 = (new cljs.core.PersistentVector(null,2,(5),inst_17027,inst_17028,null));
var state_17041__$1 = (function (){var statearr_17071 = state_17041;
(statearr_17071[(8)] = inst_17026__$1);

return statearr_17071;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17041__$1,(8),jobs,inst_17029);
} else {
if((state_val_17042 === (3))){
var inst_17038 = (state_17041[(2)]);
var state_17041__$1 = state_17041;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17041__$1,inst_17038);
} else {
if((state_val_17042 === (2))){
var state_17041__$1 = state_17041;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17041__$1,(4),from);
} else {
if((state_val_17042 === (9))){
var inst_17033 = (state_17041[(2)]);
var state_17041__$1 = (function (){var statearr_17090 = state_17041;
(statearr_17090[(9)] = inst_17033);

return statearr_17090;
})();
var statearr_17091_20020 = state_17041__$1;
(statearr_17091_20020[(2)] = null);

(statearr_17091_20020[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17042 === (5))){
var inst_17024 = cljs.core.async.close_BANG_(jobs);
var state_17041__$1 = state_17041;
var statearr_17099_20023 = state_17041__$1;
(statearr_17099_20023[(2)] = inst_17024);

(statearr_17099_20023[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17042 === (8))){
var inst_17026 = (state_17041[(8)]);
var inst_17031 = (state_17041[(2)]);
var state_17041__$1 = (function (){var statearr_17139 = state_17041;
(statearr_17139[(10)] = inst_17031);

return statearr_17139;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17041__$1,(9),results,inst_17026);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0 = (function (){
var statearr_17154 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_17154[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__);

(statearr_17154[(1)] = (1));

return statearr_17154;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1 = (function (state_17041){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_17041);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e17165){var ex__14536__auto__ = e17165;
var statearr_17168_20030 = state_17041;
(statearr_17168_20030[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_17041[(4)]))){
var statearr_17191_20031 = state_17041;
(statearr_17191_20031[(1)] = cljs.core.first((state_17041[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20032 = state_17041;
state_17041 = G__20032;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__ = function(state_17041){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1.call(this,state_17041);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_17196 = f__16079__auto__();
(statearr_17196[(6)] = c__16078__auto___20013);

return statearr_17196;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


var c__16078__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_17241){
var state_val_17242 = (state_17241[(1)]);
if((state_val_17242 === (7))){
var inst_17237 = (state_17241[(2)]);
var state_17241__$1 = state_17241;
var statearr_17243_20033 = state_17241__$1;
(statearr_17243_20033[(2)] = inst_17237);

(statearr_17243_20033[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (20))){
var state_17241__$1 = state_17241;
var statearr_17244_20034 = state_17241__$1;
(statearr_17244_20034[(2)] = null);

(statearr_17244_20034[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (1))){
var state_17241__$1 = state_17241;
var statearr_17245_20035 = state_17241__$1;
(statearr_17245_20035[(2)] = null);

(statearr_17245_20035[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (4))){
var inst_17206 = (state_17241[(7)]);
var inst_17206__$1 = (state_17241[(2)]);
var inst_17207 = (inst_17206__$1 == null);
var state_17241__$1 = (function (){var statearr_17246 = state_17241;
(statearr_17246[(7)] = inst_17206__$1);

return statearr_17246;
})();
if(cljs.core.truth_(inst_17207)){
var statearr_17249_20037 = state_17241__$1;
(statearr_17249_20037[(1)] = (5));

} else {
var statearr_17250_20038 = state_17241__$1;
(statearr_17250_20038[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (15))){
var inst_17219 = (state_17241[(8)]);
var state_17241__$1 = state_17241;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17241__$1,(18),to,inst_17219);
} else {
if((state_val_17242 === (21))){
var inst_17232 = (state_17241[(2)]);
var state_17241__$1 = state_17241;
var statearr_17253_20039 = state_17241__$1;
(statearr_17253_20039[(2)] = inst_17232);

(statearr_17253_20039[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (13))){
var inst_17234 = (state_17241[(2)]);
var state_17241__$1 = (function (){var statearr_17254 = state_17241;
(statearr_17254[(9)] = inst_17234);

return statearr_17254;
})();
var statearr_17255_20040 = state_17241__$1;
(statearr_17255_20040[(2)] = null);

(statearr_17255_20040[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (6))){
var inst_17206 = (state_17241[(7)]);
var state_17241__$1 = state_17241;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17241__$1,(11),inst_17206);
} else {
if((state_val_17242 === (17))){
var inst_17227 = (state_17241[(2)]);
var state_17241__$1 = state_17241;
if(cljs.core.truth_(inst_17227)){
var statearr_17280_20041 = state_17241__$1;
(statearr_17280_20041[(1)] = (19));

} else {
var statearr_17281_20046 = state_17241__$1;
(statearr_17281_20046[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (3))){
var inst_17239 = (state_17241[(2)]);
var state_17241__$1 = state_17241;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17241__$1,inst_17239);
} else {
if((state_val_17242 === (12))){
var inst_17216 = (state_17241[(10)]);
var state_17241__$1 = state_17241;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17241__$1,(14),inst_17216);
} else {
if((state_val_17242 === (2))){
var state_17241__$1 = state_17241;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17241__$1,(4),results);
} else {
if((state_val_17242 === (19))){
var state_17241__$1 = state_17241;
var statearr_17282_20047 = state_17241__$1;
(statearr_17282_20047[(2)] = null);

(statearr_17282_20047[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (11))){
var inst_17216 = (state_17241[(2)]);
var state_17241__$1 = (function (){var statearr_17283 = state_17241;
(statearr_17283[(10)] = inst_17216);

return statearr_17283;
})();
var statearr_17284_20049 = state_17241__$1;
(statearr_17284_20049[(2)] = null);

(statearr_17284_20049[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (9))){
var state_17241__$1 = state_17241;
var statearr_17285_20050 = state_17241__$1;
(statearr_17285_20050[(2)] = null);

(statearr_17285_20050[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (5))){
var state_17241__$1 = state_17241;
if(cljs.core.truth_(close_QMARK_)){
var statearr_17286_20051 = state_17241__$1;
(statearr_17286_20051[(1)] = (8));

} else {
var statearr_17287_20054 = state_17241__$1;
(statearr_17287_20054[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (14))){
var inst_17219 = (state_17241[(8)]);
var inst_17221 = (state_17241[(11)]);
var inst_17219__$1 = (state_17241[(2)]);
var inst_17220 = (inst_17219__$1 == null);
var inst_17221__$1 = cljs.core.not(inst_17220);
var state_17241__$1 = (function (){var statearr_17288 = state_17241;
(statearr_17288[(8)] = inst_17219__$1);

(statearr_17288[(11)] = inst_17221__$1);

return statearr_17288;
})();
if(inst_17221__$1){
var statearr_17291_20056 = state_17241__$1;
(statearr_17291_20056[(1)] = (15));

} else {
var statearr_17292_20057 = state_17241__$1;
(statearr_17292_20057[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (16))){
var inst_17221 = (state_17241[(11)]);
var state_17241__$1 = state_17241;
var statearr_17293_20058 = state_17241__$1;
(statearr_17293_20058[(2)] = inst_17221);

(statearr_17293_20058[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (10))){
var inst_17213 = (state_17241[(2)]);
var state_17241__$1 = state_17241;
var statearr_17296_20059 = state_17241__$1;
(statearr_17296_20059[(2)] = inst_17213);

(statearr_17296_20059[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (18))){
var inst_17224 = (state_17241[(2)]);
var state_17241__$1 = state_17241;
var statearr_17297_20061 = state_17241__$1;
(statearr_17297_20061[(2)] = inst_17224);

(statearr_17297_20061[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17242 === (8))){
var inst_17210 = cljs.core.async.close_BANG_(to);
var state_17241__$1 = state_17241;
var statearr_17298_20066 = state_17241__$1;
(statearr_17298_20066[(2)] = inst_17210);

(statearr_17298_20066[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0 = (function (){
var statearr_17301 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_17301[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__);

(statearr_17301[(1)] = (1));

return statearr_17301;
});
var cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1 = (function (state_17241){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_17241);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e17303){var ex__14536__auto__ = e17303;
var statearr_17305_20069 = state_17241;
(statearr_17305_20069[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_17241[(4)]))){
var statearr_17306_20070 = state_17241;
(statearr_17306_20070[(1)] = cljs.core.first((state_17241[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20072 = state_17241;
state_17241 = G__20072;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__ = function(state_17241){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1.call(this,state_17241);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__14533__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_17307 = f__16079__auto__();
(statearr_17307[(6)] = c__16078__auto__);

return statearr_17307;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));

return c__16078__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__17317 = arguments.length;
switch (G__17317) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__17325 = arguments.length;
switch (G__17325) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__17327 = arguments.length;
switch (G__17327) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__16078__auto___20082 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_17359){
var state_val_17360 = (state_17359[(1)]);
if((state_val_17360 === (7))){
var inst_17354 = (state_17359[(2)]);
var state_17359__$1 = state_17359;
var statearr_17366_20083 = state_17359__$1;
(statearr_17366_20083[(2)] = inst_17354);

(statearr_17366_20083[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17360 === (1))){
var state_17359__$1 = state_17359;
var statearr_17367_20088 = state_17359__$1;
(statearr_17367_20088[(2)] = null);

(statearr_17367_20088[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17360 === (4))){
var inst_17334 = (state_17359[(7)]);
var inst_17334__$1 = (state_17359[(2)]);
var inst_17335 = (inst_17334__$1 == null);
var state_17359__$1 = (function (){var statearr_17369 = state_17359;
(statearr_17369[(7)] = inst_17334__$1);

return statearr_17369;
})();
if(cljs.core.truth_(inst_17335)){
var statearr_17370_20092 = state_17359__$1;
(statearr_17370_20092[(1)] = (5));

} else {
var statearr_17371_20093 = state_17359__$1;
(statearr_17371_20093[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17360 === (13))){
var state_17359__$1 = state_17359;
var statearr_17376_20094 = state_17359__$1;
(statearr_17376_20094[(2)] = null);

(statearr_17376_20094[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17360 === (6))){
var inst_17334 = (state_17359[(7)]);
var inst_17340 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_17334) : p.call(null, inst_17334));
var state_17359__$1 = state_17359;
if(cljs.core.truth_(inst_17340)){
var statearr_17377_20095 = state_17359__$1;
(statearr_17377_20095[(1)] = (9));

} else {
var statearr_17378_20096 = state_17359__$1;
(statearr_17378_20096[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17360 === (3))){
var inst_17357 = (state_17359[(2)]);
var state_17359__$1 = state_17359;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17359__$1,inst_17357);
} else {
if((state_val_17360 === (12))){
var state_17359__$1 = state_17359;
var statearr_17379_20097 = state_17359__$1;
(statearr_17379_20097[(2)] = null);

(statearr_17379_20097[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17360 === (2))){
var state_17359__$1 = state_17359;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17359__$1,(4),ch);
} else {
if((state_val_17360 === (11))){
var inst_17334 = (state_17359[(7)]);
var inst_17344 = (state_17359[(2)]);
var state_17359__$1 = state_17359;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17359__$1,(8),inst_17344,inst_17334);
} else {
if((state_val_17360 === (9))){
var state_17359__$1 = state_17359;
var statearr_17384_20098 = state_17359__$1;
(statearr_17384_20098[(2)] = tc);

(statearr_17384_20098[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17360 === (5))){
var inst_17337 = cljs.core.async.close_BANG_(tc);
var inst_17338 = cljs.core.async.close_BANG_(fc);
var state_17359__$1 = (function (){var statearr_17385 = state_17359;
(statearr_17385[(8)] = inst_17337);

return statearr_17385;
})();
var statearr_17386_20099 = state_17359__$1;
(statearr_17386_20099[(2)] = inst_17338);

(statearr_17386_20099[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17360 === (14))){
var inst_17352 = (state_17359[(2)]);
var state_17359__$1 = state_17359;
var statearr_17387_20100 = state_17359__$1;
(statearr_17387_20100[(2)] = inst_17352);

(statearr_17387_20100[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17360 === (10))){
var state_17359__$1 = state_17359;
var statearr_17388_20101 = state_17359__$1;
(statearr_17388_20101[(2)] = fc);

(statearr_17388_20101[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17360 === (8))){
var inst_17346 = (state_17359[(2)]);
var state_17359__$1 = state_17359;
if(cljs.core.truth_(inst_17346)){
var statearr_17389_20102 = state_17359__$1;
(statearr_17389_20102[(1)] = (12));

} else {
var statearr_17392_20103 = state_17359__$1;
(statearr_17392_20103[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14533__auto__ = null;
var cljs$core$async$state_machine__14533__auto____0 = (function (){
var statearr_17396 = [null,null,null,null,null,null,null,null,null];
(statearr_17396[(0)] = cljs$core$async$state_machine__14533__auto__);

(statearr_17396[(1)] = (1));

return statearr_17396;
});
var cljs$core$async$state_machine__14533__auto____1 = (function (state_17359){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_17359);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e17397){var ex__14536__auto__ = e17397;
var statearr_17398_20107 = state_17359;
(statearr_17398_20107[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_17359[(4)]))){
var statearr_17399_20108 = state_17359;
(statearr_17399_20108[(1)] = cljs.core.first((state_17359[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20109 = state_17359;
state_17359 = G__20109;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$state_machine__14533__auto__ = function(state_17359){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14533__auto____1.call(this,state_17359);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14533__auto____0;
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14533__auto____1;
return cljs$core$async$state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_17403 = f__16079__auto__();
(statearr_17403[(6)] = c__16078__auto___20082);

return statearr_17403;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__16078__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_17428){
var state_val_17429 = (state_17428[(1)]);
if((state_val_17429 === (7))){
var inst_17424 = (state_17428[(2)]);
var state_17428__$1 = state_17428;
var statearr_17431_20110 = state_17428__$1;
(statearr_17431_20110[(2)] = inst_17424);

(statearr_17431_20110[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17429 === (1))){
var inst_17407 = init;
var inst_17408 = inst_17407;
var state_17428__$1 = (function (){var statearr_17432 = state_17428;
(statearr_17432[(7)] = inst_17408);

return statearr_17432;
})();
var statearr_17433_20111 = state_17428__$1;
(statearr_17433_20111[(2)] = null);

(statearr_17433_20111[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17429 === (4))){
var inst_17411 = (state_17428[(8)]);
var inst_17411__$1 = (state_17428[(2)]);
var inst_17412 = (inst_17411__$1 == null);
var state_17428__$1 = (function (){var statearr_17434 = state_17428;
(statearr_17434[(8)] = inst_17411__$1);

return statearr_17434;
})();
if(cljs.core.truth_(inst_17412)){
var statearr_17435_20115 = state_17428__$1;
(statearr_17435_20115[(1)] = (5));

} else {
var statearr_17436_20116 = state_17428__$1;
(statearr_17436_20116[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17429 === (6))){
var inst_17415 = (state_17428[(9)]);
var inst_17408 = (state_17428[(7)]);
var inst_17411 = (state_17428[(8)]);
var inst_17415__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_17408,inst_17411) : f.call(null, inst_17408,inst_17411));
var inst_17416 = cljs.core.reduced_QMARK_(inst_17415__$1);
var state_17428__$1 = (function (){var statearr_17438 = state_17428;
(statearr_17438[(9)] = inst_17415__$1);

return statearr_17438;
})();
if(inst_17416){
var statearr_17442_20117 = state_17428__$1;
(statearr_17442_20117[(1)] = (8));

} else {
var statearr_17443_20118 = state_17428__$1;
(statearr_17443_20118[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17429 === (3))){
var inst_17426 = (state_17428[(2)]);
var state_17428__$1 = state_17428;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17428__$1,inst_17426);
} else {
if((state_val_17429 === (2))){
var state_17428__$1 = state_17428;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17428__$1,(4),ch);
} else {
if((state_val_17429 === (9))){
var inst_17415 = (state_17428[(9)]);
var inst_17408 = inst_17415;
var state_17428__$1 = (function (){var statearr_17450 = state_17428;
(statearr_17450[(7)] = inst_17408);

return statearr_17450;
})();
var statearr_17453_20119 = state_17428__$1;
(statearr_17453_20119[(2)] = null);

(statearr_17453_20119[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17429 === (5))){
var inst_17408 = (state_17428[(7)]);
var state_17428__$1 = state_17428;
var statearr_17454_20120 = state_17428__$1;
(statearr_17454_20120[(2)] = inst_17408);

(statearr_17454_20120[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17429 === (10))){
var inst_17422 = (state_17428[(2)]);
var state_17428__$1 = state_17428;
var statearr_17457_20121 = state_17428__$1;
(statearr_17457_20121[(2)] = inst_17422);

(statearr_17457_20121[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17429 === (8))){
var inst_17415 = (state_17428[(9)]);
var inst_17418 = cljs.core.deref(inst_17415);
var state_17428__$1 = state_17428;
var statearr_17458_20122 = state_17428__$1;
(statearr_17458_20122[(2)] = inst_17418);

(statearr_17458_20122[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__14533__auto__ = null;
var cljs$core$async$reduce_$_state_machine__14533__auto____0 = (function (){
var statearr_17461 = [null,null,null,null,null,null,null,null,null,null];
(statearr_17461[(0)] = cljs$core$async$reduce_$_state_machine__14533__auto__);

(statearr_17461[(1)] = (1));

return statearr_17461;
});
var cljs$core$async$reduce_$_state_machine__14533__auto____1 = (function (state_17428){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_17428);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e17467){var ex__14536__auto__ = e17467;
var statearr_17469_20125 = state_17428;
(statearr_17469_20125[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_17428[(4)]))){
var statearr_17470_20127 = state_17428;
(statearr_17470_20127[(1)] = cljs.core.first((state_17428[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20131 = state_17428;
state_17428 = G__20131;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__14533__auto__ = function(state_17428){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__14533__auto____1.call(this,state_17428);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__14533__auto____0;
cljs$core$async$reduce_$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__14533__auto____1;
return cljs$core$async$reduce_$_state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_17472 = f__16079__auto__();
(statearr_17472[(6)] = c__16078__auto__);

return statearr_17472;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));

return c__16078__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null, f));
var c__16078__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_17482){
var state_val_17483 = (state_17482[(1)]);
if((state_val_17483 === (1))){
var inst_17477 = cljs.core.async.reduce(f__$1,init,ch);
var state_17482__$1 = state_17482;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17482__$1,(2),inst_17477);
} else {
if((state_val_17483 === (2))){
var inst_17479 = (state_17482[(2)]);
var inst_17480 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_17479) : f__$1.call(null, inst_17479));
var state_17482__$1 = state_17482;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17482__$1,inst_17480);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__14533__auto__ = null;
var cljs$core$async$transduce_$_state_machine__14533__auto____0 = (function (){
var statearr_17489 = [null,null,null,null,null,null,null];
(statearr_17489[(0)] = cljs$core$async$transduce_$_state_machine__14533__auto__);

(statearr_17489[(1)] = (1));

return statearr_17489;
});
var cljs$core$async$transduce_$_state_machine__14533__auto____1 = (function (state_17482){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_17482);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e17490){var ex__14536__auto__ = e17490;
var statearr_17491_20139 = state_17482;
(statearr_17491_20139[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_17482[(4)]))){
var statearr_17492_20140 = state_17482;
(statearr_17492_20140[(1)] = cljs.core.first((state_17482[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20143 = state_17482;
state_17482 = G__20143;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__14533__auto__ = function(state_17482){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__14533__auto____1.call(this,state_17482);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__14533__auto____0;
cljs$core$async$transduce_$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__14533__auto____1;
return cljs$core$async$transduce_$_state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_17493 = f__16079__auto__();
(statearr_17493[(6)] = c__16078__auto__);

return statearr_17493;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));

return c__16078__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__17495 = arguments.length;
switch (G__17495) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__16078__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_17524){
var state_val_17525 = (state_17524[(1)]);
if((state_val_17525 === (7))){
var inst_17503 = (state_17524[(2)]);
var state_17524__$1 = state_17524;
var statearr_17526_20148 = state_17524__$1;
(statearr_17526_20148[(2)] = inst_17503);

(statearr_17526_20148[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17525 === (1))){
var inst_17497 = cljs.core.seq(coll);
var inst_17498 = inst_17497;
var state_17524__$1 = (function (){var statearr_17527 = state_17524;
(statearr_17527[(7)] = inst_17498);

return statearr_17527;
})();
var statearr_17528_20151 = state_17524__$1;
(statearr_17528_20151[(2)] = null);

(statearr_17528_20151[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17525 === (4))){
var inst_17498 = (state_17524[(7)]);
var inst_17501 = cljs.core.first(inst_17498);
var state_17524__$1 = state_17524;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_17524__$1,(7),ch,inst_17501);
} else {
if((state_val_17525 === (13))){
var inst_17518 = (state_17524[(2)]);
var state_17524__$1 = state_17524;
var statearr_17529_20152 = state_17524__$1;
(statearr_17529_20152[(2)] = inst_17518);

(statearr_17529_20152[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17525 === (6))){
var inst_17506 = (state_17524[(2)]);
var state_17524__$1 = state_17524;
if(cljs.core.truth_(inst_17506)){
var statearr_17531_20153 = state_17524__$1;
(statearr_17531_20153[(1)] = (8));

} else {
var statearr_17533_20159 = state_17524__$1;
(statearr_17533_20159[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17525 === (3))){
var inst_17522 = (state_17524[(2)]);
var state_17524__$1 = state_17524;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17524__$1,inst_17522);
} else {
if((state_val_17525 === (12))){
var state_17524__$1 = state_17524;
var statearr_17535_20166 = state_17524__$1;
(statearr_17535_20166[(2)] = null);

(statearr_17535_20166[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17525 === (2))){
var inst_17498 = (state_17524[(7)]);
var state_17524__$1 = state_17524;
if(cljs.core.truth_(inst_17498)){
var statearr_17536_20167 = state_17524__$1;
(statearr_17536_20167[(1)] = (4));

} else {
var statearr_17538_20168 = state_17524__$1;
(statearr_17538_20168[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17525 === (11))){
var inst_17515 = cljs.core.async.close_BANG_(ch);
var state_17524__$1 = state_17524;
var statearr_17539_20169 = state_17524__$1;
(statearr_17539_20169[(2)] = inst_17515);

(statearr_17539_20169[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17525 === (9))){
var state_17524__$1 = state_17524;
if(cljs.core.truth_(close_QMARK_)){
var statearr_17540_20175 = state_17524__$1;
(statearr_17540_20175[(1)] = (11));

} else {
var statearr_17541_20178 = state_17524__$1;
(statearr_17541_20178[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17525 === (5))){
var inst_17498 = (state_17524[(7)]);
var state_17524__$1 = state_17524;
var statearr_17542_20180 = state_17524__$1;
(statearr_17542_20180[(2)] = inst_17498);

(statearr_17542_20180[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17525 === (10))){
var inst_17520 = (state_17524[(2)]);
var state_17524__$1 = state_17524;
var statearr_17543_20184 = state_17524__$1;
(statearr_17543_20184[(2)] = inst_17520);

(statearr_17543_20184[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17525 === (8))){
var inst_17498 = (state_17524[(7)]);
var inst_17508 = cljs.core.next(inst_17498);
var inst_17498__$1 = inst_17508;
var state_17524__$1 = (function (){var statearr_17551 = state_17524;
(statearr_17551[(7)] = inst_17498__$1);

return statearr_17551;
})();
var statearr_17552_20189 = state_17524__$1;
(statearr_17552_20189[(2)] = null);

(statearr_17552_20189[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14533__auto__ = null;
var cljs$core$async$state_machine__14533__auto____0 = (function (){
var statearr_17556 = [null,null,null,null,null,null,null,null];
(statearr_17556[(0)] = cljs$core$async$state_machine__14533__auto__);

(statearr_17556[(1)] = (1));

return statearr_17556;
});
var cljs$core$async$state_machine__14533__auto____1 = (function (state_17524){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_17524);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e17557){var ex__14536__auto__ = e17557;
var statearr_17558_20194 = state_17524;
(statearr_17558_20194[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_17524[(4)]))){
var statearr_17559_20195 = state_17524;
(statearr_17559_20195[(1)] = cljs.core.first((state_17524[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20198 = state_17524;
state_17524 = G__20198;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$state_machine__14533__auto__ = function(state_17524){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14533__auto____1.call(this,state_17524);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14533__auto____0;
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14533__auto____1;
return cljs$core$async$state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_17563 = f__16079__auto__();
(statearr_17563[(6)] = c__16078__auto__);

return statearr_17563;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));

return c__16078__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__17566 = arguments.length;
switch (G__17566) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_20207 = (function (_){
var x__5350__auto__ = (((_ == null))?null:_);
var m__5351__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5351__auto__.call(null, _));
} else {
var m__5349__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5349__auto__.call(null, _));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_20207(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_20208 = (function (m,ch,close_QMARK_){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5351__auto__.call(null, m,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5349__auto__.call(null, m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_20208(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_20213 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_20213(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_20214 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null, m));
} else {
var m__5349__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null, m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_20214(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async17595 = (function (ch,cs,meta17596){
this.ch = ch;
this.cs = cs;
this.meta17596 = meta17596;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async17595.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_17597,meta17596__$1){
var self__ = this;
var _17597__$1 = this;
return (new cljs.core.async.t_cljs$core$async17595(self__.ch,self__.cs,meta17596__$1));
}));

(cljs.core.async.t_cljs$core$async17595.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_17597){
var self__ = this;
var _17597__$1 = this;
return self__.meta17596;
}));

(cljs.core.async.t_cljs$core$async17595.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17595.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async17595.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async17595.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async17595.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async17595.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async17595.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta17596","meta17596",-160712762,null)], null);
}));

(cljs.core.async.t_cljs$core$async17595.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async17595.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async17595");

(cljs.core.async.t_cljs$core$async17595.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async17595");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async17595.
 */
cljs.core.async.__GT_t_cljs$core$async17595 = (function cljs$core$async$__GT_t_cljs$core$async17595(ch,cs,meta17596){
return (new cljs.core.async.t_cljs$core$async17595(ch,cs,meta17596));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async17595(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__16078__auto___20218 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_17755){
var state_val_17756 = (state_17755[(1)]);
if((state_val_17756 === (7))){
var inst_17751 = (state_17755[(2)]);
var state_17755__$1 = state_17755;
var statearr_17757_20219 = state_17755__$1;
(statearr_17757_20219[(2)] = inst_17751);

(statearr_17757_20219[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (20))){
var inst_17649 = (state_17755[(7)]);
var inst_17662 = cljs.core.first(inst_17649);
var inst_17664 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17662,(0),null);
var inst_17665 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17662,(1),null);
var state_17755__$1 = (function (){var statearr_17758 = state_17755;
(statearr_17758[(8)] = inst_17664);

return statearr_17758;
})();
if(cljs.core.truth_(inst_17665)){
var statearr_17759_20220 = state_17755__$1;
(statearr_17759_20220[(1)] = (22));

} else {
var statearr_17760_20221 = state_17755__$1;
(statearr_17760_20221[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (27))){
var inst_17696 = (state_17755[(9)]);
var inst_17616 = (state_17755[(10)]);
var inst_17701 = (state_17755[(11)]);
var inst_17694 = (state_17755[(12)]);
var inst_17701__$1 = cljs.core._nth(inst_17694,inst_17696);
var inst_17702 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_17701__$1,inst_17616,done);
var state_17755__$1 = (function (){var statearr_17764 = state_17755;
(statearr_17764[(11)] = inst_17701__$1);

return statearr_17764;
})();
if(cljs.core.truth_(inst_17702)){
var statearr_17765_20222 = state_17755__$1;
(statearr_17765_20222[(1)] = (30));

} else {
var statearr_17766_20223 = state_17755__$1;
(statearr_17766_20223[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (1))){
var state_17755__$1 = state_17755;
var statearr_17767_20224 = state_17755__$1;
(statearr_17767_20224[(2)] = null);

(statearr_17767_20224[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (24))){
var inst_17649 = (state_17755[(7)]);
var inst_17670 = (state_17755[(2)]);
var inst_17671 = cljs.core.next(inst_17649);
var inst_17625 = inst_17671;
var inst_17626 = null;
var inst_17627 = (0);
var inst_17628 = (0);
var state_17755__$1 = (function (){var statearr_17768 = state_17755;
(statearr_17768[(13)] = inst_17626);

(statearr_17768[(14)] = inst_17670);

(statearr_17768[(15)] = inst_17628);

(statearr_17768[(16)] = inst_17625);

(statearr_17768[(17)] = inst_17627);

return statearr_17768;
})();
var statearr_17769_20227 = state_17755__$1;
(statearr_17769_20227[(2)] = null);

(statearr_17769_20227[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (39))){
var state_17755__$1 = state_17755;
var statearr_17787_20228 = state_17755__$1;
(statearr_17787_20228[(2)] = null);

(statearr_17787_20228[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (4))){
var inst_17616 = (state_17755[(10)]);
var inst_17616__$1 = (state_17755[(2)]);
var inst_17617 = (inst_17616__$1 == null);
var state_17755__$1 = (function (){var statearr_17792 = state_17755;
(statearr_17792[(10)] = inst_17616__$1);

return statearr_17792;
})();
if(cljs.core.truth_(inst_17617)){
var statearr_17794_20229 = state_17755__$1;
(statearr_17794_20229[(1)] = (5));

} else {
var statearr_17795_20230 = state_17755__$1;
(statearr_17795_20230[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (15))){
var inst_17626 = (state_17755[(13)]);
var inst_17628 = (state_17755[(15)]);
var inst_17625 = (state_17755[(16)]);
var inst_17627 = (state_17755[(17)]);
var inst_17644 = (state_17755[(2)]);
var inst_17645 = (inst_17628 + (1));
var tmp17772 = inst_17626;
var tmp17773 = inst_17625;
var tmp17774 = inst_17627;
var inst_17625__$1 = tmp17773;
var inst_17626__$1 = tmp17772;
var inst_17627__$1 = tmp17774;
var inst_17628__$1 = inst_17645;
var state_17755__$1 = (function (){var statearr_17805 = state_17755;
(statearr_17805[(13)] = inst_17626__$1);

(statearr_17805[(18)] = inst_17644);

(statearr_17805[(15)] = inst_17628__$1);

(statearr_17805[(16)] = inst_17625__$1);

(statearr_17805[(17)] = inst_17627__$1);

return statearr_17805;
})();
var statearr_17816_20238 = state_17755__$1;
(statearr_17816_20238[(2)] = null);

(statearr_17816_20238[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (21))){
var inst_17674 = (state_17755[(2)]);
var state_17755__$1 = state_17755;
var statearr_17829_20239 = state_17755__$1;
(statearr_17829_20239[(2)] = inst_17674);

(statearr_17829_20239[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (31))){
var inst_17701 = (state_17755[(11)]);
var inst_17705 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_17701);
var state_17755__$1 = state_17755;
var statearr_17838_20240 = state_17755__$1;
(statearr_17838_20240[(2)] = inst_17705);

(statearr_17838_20240[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (32))){
var inst_17696 = (state_17755[(9)]);
var inst_17695 = (state_17755[(19)]);
var inst_17693 = (state_17755[(20)]);
var inst_17694 = (state_17755[(12)]);
var inst_17707 = (state_17755[(2)]);
var inst_17708 = (inst_17696 + (1));
var tmp17822 = inst_17695;
var tmp17823 = inst_17693;
var tmp17824 = inst_17694;
var inst_17693__$1 = tmp17823;
var inst_17694__$1 = tmp17824;
var inst_17695__$1 = tmp17822;
var inst_17696__$1 = inst_17708;
var state_17755__$1 = (function (){var statearr_17847 = state_17755;
(statearr_17847[(9)] = inst_17696__$1);

(statearr_17847[(19)] = inst_17695__$1);

(statearr_17847[(21)] = inst_17707);

(statearr_17847[(20)] = inst_17693__$1);

(statearr_17847[(12)] = inst_17694__$1);

return statearr_17847;
})();
var statearr_17852_20241 = state_17755__$1;
(statearr_17852_20241[(2)] = null);

(statearr_17852_20241[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (40))){
var inst_17724 = (state_17755[(22)]);
var inst_17728 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null, inst_17724);
var state_17755__$1 = state_17755;
var statearr_17853_20242 = state_17755__$1;
(statearr_17853_20242[(2)] = inst_17728);

(statearr_17853_20242[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (33))){
var inst_17711 = (state_17755[(23)]);
var inst_17713 = cljs.core.chunked_seq_QMARK_(inst_17711);
var state_17755__$1 = state_17755;
if(inst_17713){
var statearr_17860_20243 = state_17755__$1;
(statearr_17860_20243[(1)] = (36));

} else {
var statearr_17870_20245 = state_17755__$1;
(statearr_17870_20245[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (13))){
var inst_17637 = (state_17755[(24)]);
var inst_17641 = cljs.core.async.close_BANG_(inst_17637);
var state_17755__$1 = state_17755;
var statearr_17873_20247 = state_17755__$1;
(statearr_17873_20247[(2)] = inst_17641);

(statearr_17873_20247[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (22))){
var inst_17664 = (state_17755[(8)]);
var inst_17667 = cljs.core.async.close_BANG_(inst_17664);
var state_17755__$1 = state_17755;
var statearr_17882_20248 = state_17755__$1;
(statearr_17882_20248[(2)] = inst_17667);

(statearr_17882_20248[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (36))){
var inst_17711 = (state_17755[(23)]);
var inst_17717 = cljs.core.chunk_first(inst_17711);
var inst_17720 = cljs.core.chunk_rest(inst_17711);
var inst_17721 = cljs.core.count(inst_17717);
var inst_17693 = inst_17720;
var inst_17694 = inst_17717;
var inst_17695 = inst_17721;
var inst_17696 = (0);
var state_17755__$1 = (function (){var statearr_17903 = state_17755;
(statearr_17903[(9)] = inst_17696);

(statearr_17903[(19)] = inst_17695);

(statearr_17903[(20)] = inst_17693);

(statearr_17903[(12)] = inst_17694);

return statearr_17903;
})();
var statearr_17904_20249 = state_17755__$1;
(statearr_17904_20249[(2)] = null);

(statearr_17904_20249[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (41))){
var inst_17711 = (state_17755[(23)]);
var inst_17730 = (state_17755[(2)]);
var inst_17731 = cljs.core.next(inst_17711);
var inst_17693 = inst_17731;
var inst_17694 = null;
var inst_17695 = (0);
var inst_17696 = (0);
var state_17755__$1 = (function (){var statearr_17921 = state_17755;
(statearr_17921[(9)] = inst_17696);

(statearr_17921[(25)] = inst_17730);

(statearr_17921[(19)] = inst_17695);

(statearr_17921[(20)] = inst_17693);

(statearr_17921[(12)] = inst_17694);

return statearr_17921;
})();
var statearr_17922_20252 = state_17755__$1;
(statearr_17922_20252[(2)] = null);

(statearr_17922_20252[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (43))){
var state_17755__$1 = state_17755;
var statearr_17938_20253 = state_17755__$1;
(statearr_17938_20253[(2)] = null);

(statearr_17938_20253[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (29))){
var inst_17739 = (state_17755[(2)]);
var state_17755__$1 = state_17755;
var statearr_17951_20254 = state_17755__$1;
(statearr_17951_20254[(2)] = inst_17739);

(statearr_17951_20254[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (44))){
var inst_17748 = (state_17755[(2)]);
var state_17755__$1 = (function (){var statearr_17962 = state_17755;
(statearr_17962[(26)] = inst_17748);

return statearr_17962;
})();
var statearr_17964_20255 = state_17755__$1;
(statearr_17964_20255[(2)] = null);

(statearr_17964_20255[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (6))){
var inst_17685 = (state_17755[(27)]);
var inst_17684 = cljs.core.deref(cs);
var inst_17685__$1 = cljs.core.keys(inst_17684);
var inst_17686 = cljs.core.count(inst_17685__$1);
var inst_17687 = cljs.core.reset_BANG_(dctr,inst_17686);
var inst_17692 = cljs.core.seq(inst_17685__$1);
var inst_17693 = inst_17692;
var inst_17694 = null;
var inst_17695 = (0);
var inst_17696 = (0);
var state_17755__$1 = (function (){var statearr_17988 = state_17755;
(statearr_17988[(27)] = inst_17685__$1);

(statearr_17988[(9)] = inst_17696);

(statearr_17988[(28)] = inst_17687);

(statearr_17988[(19)] = inst_17695);

(statearr_17988[(20)] = inst_17693);

(statearr_17988[(12)] = inst_17694);

return statearr_17988;
})();
var statearr_17993_20257 = state_17755__$1;
(statearr_17993_20257[(2)] = null);

(statearr_17993_20257[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (28))){
var inst_17711 = (state_17755[(23)]);
var inst_17693 = (state_17755[(20)]);
var inst_17711__$1 = cljs.core.seq(inst_17693);
var state_17755__$1 = (function (){var statearr_18004 = state_17755;
(statearr_18004[(23)] = inst_17711__$1);

return statearr_18004;
})();
if(inst_17711__$1){
var statearr_18005_20263 = state_17755__$1;
(statearr_18005_20263[(1)] = (33));

} else {
var statearr_18007_20264 = state_17755__$1;
(statearr_18007_20264[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (25))){
var inst_17696 = (state_17755[(9)]);
var inst_17695 = (state_17755[(19)]);
var inst_17698 = (inst_17696 < inst_17695);
var inst_17699 = inst_17698;
var state_17755__$1 = state_17755;
if(cljs.core.truth_(inst_17699)){
var statearr_18010_20265 = state_17755__$1;
(statearr_18010_20265[(1)] = (27));

} else {
var statearr_18014_20266 = state_17755__$1;
(statearr_18014_20266[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (34))){
var state_17755__$1 = state_17755;
var statearr_18021_20267 = state_17755__$1;
(statearr_18021_20267[(2)] = null);

(statearr_18021_20267[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (17))){
var state_17755__$1 = state_17755;
var statearr_18025_20271 = state_17755__$1;
(statearr_18025_20271[(2)] = null);

(statearr_18025_20271[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (3))){
var inst_17753 = (state_17755[(2)]);
var state_17755__$1 = state_17755;
return cljs.core.async.impl.ioc_helpers.return_chan(state_17755__$1,inst_17753);
} else {
if((state_val_17756 === (12))){
var inst_17679 = (state_17755[(2)]);
var state_17755__$1 = state_17755;
var statearr_18030_20275 = state_17755__$1;
(statearr_18030_20275[(2)] = inst_17679);

(statearr_18030_20275[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (2))){
var state_17755__$1 = state_17755;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17755__$1,(4),ch);
} else {
if((state_val_17756 === (23))){
var state_17755__$1 = state_17755;
var statearr_18033_20276 = state_17755__$1;
(statearr_18033_20276[(2)] = null);

(statearr_18033_20276[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (35))){
var inst_17737 = (state_17755[(2)]);
var state_17755__$1 = state_17755;
var statearr_18035_20277 = state_17755__$1;
(statearr_18035_20277[(2)] = inst_17737);

(statearr_18035_20277[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (19))){
var inst_17649 = (state_17755[(7)]);
var inst_17654 = cljs.core.chunk_first(inst_17649);
var inst_17655 = cljs.core.chunk_rest(inst_17649);
var inst_17656 = cljs.core.count(inst_17654);
var inst_17625 = inst_17655;
var inst_17626 = inst_17654;
var inst_17627 = inst_17656;
var inst_17628 = (0);
var state_17755__$1 = (function (){var statearr_18037 = state_17755;
(statearr_18037[(13)] = inst_17626);

(statearr_18037[(15)] = inst_17628);

(statearr_18037[(16)] = inst_17625);

(statearr_18037[(17)] = inst_17627);

return statearr_18037;
})();
var statearr_18038_20278 = state_17755__$1;
(statearr_18038_20278[(2)] = null);

(statearr_18038_20278[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (11))){
var inst_17625 = (state_17755[(16)]);
var inst_17649 = (state_17755[(7)]);
var inst_17649__$1 = cljs.core.seq(inst_17625);
var state_17755__$1 = (function (){var statearr_18040 = state_17755;
(statearr_18040[(7)] = inst_17649__$1);

return statearr_18040;
})();
if(inst_17649__$1){
var statearr_18041_20281 = state_17755__$1;
(statearr_18041_20281[(1)] = (16));

} else {
var statearr_18043_20282 = state_17755__$1;
(statearr_18043_20282[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (9))){
var inst_17681 = (state_17755[(2)]);
var state_17755__$1 = state_17755;
var statearr_18045_20283 = state_17755__$1;
(statearr_18045_20283[(2)] = inst_17681);

(statearr_18045_20283[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (5))){
var inst_17623 = cljs.core.deref(cs);
var inst_17624 = cljs.core.seq(inst_17623);
var inst_17625 = inst_17624;
var inst_17626 = null;
var inst_17627 = (0);
var inst_17628 = (0);
var state_17755__$1 = (function (){var statearr_18048 = state_17755;
(statearr_18048[(13)] = inst_17626);

(statearr_18048[(15)] = inst_17628);

(statearr_18048[(16)] = inst_17625);

(statearr_18048[(17)] = inst_17627);

return statearr_18048;
})();
var statearr_18049_20284 = state_17755__$1;
(statearr_18049_20284[(2)] = null);

(statearr_18049_20284[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (14))){
var state_17755__$1 = state_17755;
var statearr_18050_20285 = state_17755__$1;
(statearr_18050_20285[(2)] = null);

(statearr_18050_20285[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (45))){
var inst_17745 = (state_17755[(2)]);
var state_17755__$1 = state_17755;
var statearr_18051_20286 = state_17755__$1;
(statearr_18051_20286[(2)] = inst_17745);

(statearr_18051_20286[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (26))){
var inst_17685 = (state_17755[(27)]);
var inst_17741 = (state_17755[(2)]);
var inst_17742 = cljs.core.seq(inst_17685);
var state_17755__$1 = (function (){var statearr_18055 = state_17755;
(statearr_18055[(29)] = inst_17741);

return statearr_18055;
})();
if(inst_17742){
var statearr_18056_20291 = state_17755__$1;
(statearr_18056_20291[(1)] = (42));

} else {
var statearr_18057_20292 = state_17755__$1;
(statearr_18057_20292[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (16))){
var inst_17649 = (state_17755[(7)]);
var inst_17652 = cljs.core.chunked_seq_QMARK_(inst_17649);
var state_17755__$1 = state_17755;
if(inst_17652){
var statearr_18063_20293 = state_17755__$1;
(statearr_18063_20293[(1)] = (19));

} else {
var statearr_18064_20294 = state_17755__$1;
(statearr_18064_20294[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (38))){
var inst_17734 = (state_17755[(2)]);
var state_17755__$1 = state_17755;
var statearr_18066_20295 = state_17755__$1;
(statearr_18066_20295[(2)] = inst_17734);

(statearr_18066_20295[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (30))){
var state_17755__$1 = state_17755;
var statearr_18071_20297 = state_17755__$1;
(statearr_18071_20297[(2)] = null);

(statearr_18071_20297[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (10))){
var inst_17626 = (state_17755[(13)]);
var inst_17628 = (state_17755[(15)]);
var inst_17636 = cljs.core._nth(inst_17626,inst_17628);
var inst_17637 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17636,(0),null);
var inst_17638 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_17636,(1),null);
var state_17755__$1 = (function (){var statearr_18079 = state_17755;
(statearr_18079[(24)] = inst_17637);

return statearr_18079;
})();
if(cljs.core.truth_(inst_17638)){
var statearr_18080_20302 = state_17755__$1;
(statearr_18080_20302[(1)] = (13));

} else {
var statearr_18081_20305 = state_17755__$1;
(statearr_18081_20305[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (18))){
var inst_17677 = (state_17755[(2)]);
var state_17755__$1 = state_17755;
var statearr_18082_20307 = state_17755__$1;
(statearr_18082_20307[(2)] = inst_17677);

(statearr_18082_20307[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (42))){
var state_17755__$1 = state_17755;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_17755__$1,(45),dchan);
} else {
if((state_val_17756 === (37))){
var inst_17616 = (state_17755[(10)]);
var inst_17711 = (state_17755[(23)]);
var inst_17724 = (state_17755[(22)]);
var inst_17724__$1 = cljs.core.first(inst_17711);
var inst_17725 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_17724__$1,inst_17616,done);
var state_17755__$1 = (function (){var statearr_18083 = state_17755;
(statearr_18083[(22)] = inst_17724__$1);

return statearr_18083;
})();
if(cljs.core.truth_(inst_17725)){
var statearr_18084_20309 = state_17755__$1;
(statearr_18084_20309[(1)] = (39));

} else {
var statearr_18085_20311 = state_17755__$1;
(statearr_18085_20311[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_17756 === (8))){
var inst_17628 = (state_17755[(15)]);
var inst_17627 = (state_17755[(17)]);
var inst_17630 = (inst_17628 < inst_17627);
var inst_17631 = inst_17630;
var state_17755__$1 = state_17755;
if(cljs.core.truth_(inst_17631)){
var statearr_18091_20313 = state_17755__$1;
(statearr_18091_20313[(1)] = (10));

} else {
var statearr_18097_20315 = state_17755__$1;
(statearr_18097_20315[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__14533__auto__ = null;
var cljs$core$async$mult_$_state_machine__14533__auto____0 = (function (){
var statearr_18107 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18107[(0)] = cljs$core$async$mult_$_state_machine__14533__auto__);

(statearr_18107[(1)] = (1));

return statearr_18107;
});
var cljs$core$async$mult_$_state_machine__14533__auto____1 = (function (state_17755){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_17755);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e18112){var ex__14536__auto__ = e18112;
var statearr_18113_20317 = state_17755;
(statearr_18113_20317[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_17755[(4)]))){
var statearr_18114_20319 = state_17755;
(statearr_18114_20319[(1)] = cljs.core.first((state_17755[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20320 = state_17755;
state_17755 = G__20320;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__14533__auto__ = function(state_17755){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__14533__auto____1.call(this,state_17755);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__14533__auto____0;
cljs$core$async$mult_$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__14533__auto____1;
return cljs$core$async$mult_$_state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_18115 = f__16079__auto__();
(statearr_18115[(6)] = c__16078__auto___20218);

return statearr_18115;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__18127 = arguments.length;
switch (G__18127) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_20325 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_20325(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_20329 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null, m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null, m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_20329(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_20330 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null, m));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null, m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_20330(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_20338 = (function (m,state_map){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5351__auto__.call(null, m,state_map));
} else {
var m__5349__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5349__auto__.call(null, m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_20338(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_20341 = (function (m,mode){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5351__auto__.call(null, m,mode));
} else {
var m__5349__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5349__auto__.call(null, m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_20341(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___20343 = arguments.length;
var i__5727__auto___20344 = (0);
while(true){
if((i__5727__auto___20344 < len__5726__auto___20343)){
args__5732__auto__.push((arguments[i__5727__auto___20344]));

var G__20345 = (i__5727__auto___20344 + (1));
i__5727__auto___20344 = G__20345;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__18255){
var map__18259 = p__18255;
var map__18259__$1 = cljs.core.__destructure_map(map__18259);
var opts = map__18259__$1;
var statearr_18260_20346 = state;
(statearr_18260_20346[(1)] = cont_block);


var temp__5804__auto__ = cljs.core.async.do_alts((function (val){
var statearr_18261_20347 = state;
(statearr_18261_20347[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5804__auto__)){
var cb = temp__5804__auto__;
var statearr_18262_20348 = state;
(statearr_18262_20348[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq18249){
var G__18250 = cljs.core.first(seq18249);
var seq18249__$1 = cljs.core.next(seq18249);
var G__18251 = cljs.core.first(seq18249__$1);
var seq18249__$2 = cljs.core.next(seq18249__$1);
var G__18252 = cljs.core.first(seq18249__$2);
var seq18249__$3 = cljs.core.next(seq18249__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__18250,G__18251,G__18252,seq18249__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18280 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta18281){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta18281 = meta18281;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18280.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18282,meta18281__$1){
var self__ = this;
var _18282__$1 = this;
return (new cljs.core.async.t_cljs$core$async18280(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta18281__$1));
}));

(cljs.core.async.t_cljs$core$async18280.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18282){
var self__ = this;
var _18282__$1 = this;
return self__.meta18281;
}));

(cljs.core.async.t_cljs$core$async18280.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18280.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async18280.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18280.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async18280.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async18280.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async18280.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async18280.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null, mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null, ));
}));

(cljs.core.async.t_cljs$core$async18280.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta18281","meta18281",1183070134,null)], null);
}));

(cljs.core.async.t_cljs$core$async18280.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18280.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18280");

(cljs.core.async.t_cljs$core$async18280.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async18280");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18280.
 */
cljs.core.async.__GT_t_cljs$core$async18280 = (function cljs$core$async$__GT_t_cljs$core$async18280(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta18281){
return (new cljs.core.async.t_cljs$core$async18280(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta18281));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null, v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && ((!(cljs.core.empty_QMARK_(solos))))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async18280(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__16078__auto___20359 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_18370){
var state_val_18371 = (state_18370[(1)]);
if((state_val_18371 === (7))){
var inst_18330 = (state_18370[(2)]);
var state_18370__$1 = state_18370;
if(cljs.core.truth_(inst_18330)){
var statearr_18372_20360 = state_18370__$1;
(statearr_18372_20360[(1)] = (8));

} else {
var statearr_18373_20362 = state_18370__$1;
(statearr_18373_20362[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (20))){
var inst_18322 = (state_18370[(7)]);
var state_18370__$1 = state_18370;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18370__$1,(23),out,inst_18322);
} else {
if((state_val_18371 === (1))){
var inst_18305 = calc_state();
var inst_18306 = cljs.core.__destructure_map(inst_18305);
var inst_18307 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_18306,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_18308 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_18306,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_18309 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_18306,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_18310 = inst_18305;
var state_18370__$1 = (function (){var statearr_18374 = state_18370;
(statearr_18374[(8)] = inst_18308);

(statearr_18374[(9)] = inst_18309);

(statearr_18374[(10)] = inst_18310);

(statearr_18374[(11)] = inst_18307);

return statearr_18374;
})();
var statearr_18375_20364 = state_18370__$1;
(statearr_18375_20364[(2)] = null);

(statearr_18375_20364[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (24))){
var inst_18313 = (state_18370[(12)]);
var inst_18310 = inst_18313;
var state_18370__$1 = (function (){var statearr_18376 = state_18370;
(statearr_18376[(10)] = inst_18310);

return statearr_18376;
})();
var statearr_18377_20365 = state_18370__$1;
(statearr_18377_20365[(2)] = null);

(statearr_18377_20365[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (4))){
var inst_18325 = (state_18370[(13)]);
var inst_18322 = (state_18370[(7)]);
var inst_18321 = (state_18370[(2)]);
var inst_18322__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18321,(0),null);
var inst_18323 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18321,(1),null);
var inst_18325__$1 = (inst_18322__$1 == null);
var state_18370__$1 = (function (){var statearr_18378 = state_18370;
(statearr_18378[(14)] = inst_18323);

(statearr_18378[(13)] = inst_18325__$1);

(statearr_18378[(7)] = inst_18322__$1);

return statearr_18378;
})();
if(cljs.core.truth_(inst_18325__$1)){
var statearr_18379_20367 = state_18370__$1;
(statearr_18379_20367[(1)] = (5));

} else {
var statearr_18380_20368 = state_18370__$1;
(statearr_18380_20368[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (15))){
var inst_18344 = (state_18370[(15)]);
var inst_18314 = (state_18370[(16)]);
var inst_18344__$1 = cljs.core.empty_QMARK_(inst_18314);
var state_18370__$1 = (function (){var statearr_18384 = state_18370;
(statearr_18384[(15)] = inst_18344__$1);

return statearr_18384;
})();
if(inst_18344__$1){
var statearr_18385_20369 = state_18370__$1;
(statearr_18385_20369[(1)] = (17));

} else {
var statearr_18386_20370 = state_18370__$1;
(statearr_18386_20370[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (21))){
var inst_18313 = (state_18370[(12)]);
var inst_18310 = inst_18313;
var state_18370__$1 = (function (){var statearr_18394 = state_18370;
(statearr_18394[(10)] = inst_18310);

return statearr_18394;
})();
var statearr_18395_20371 = state_18370__$1;
(statearr_18395_20371[(2)] = null);

(statearr_18395_20371[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (13))){
var inst_18337 = (state_18370[(2)]);
var inst_18338 = calc_state();
var inst_18310 = inst_18338;
var state_18370__$1 = (function (){var statearr_18396 = state_18370;
(statearr_18396[(17)] = inst_18337);

(statearr_18396[(10)] = inst_18310);

return statearr_18396;
})();
var statearr_18400_20372 = state_18370__$1;
(statearr_18400_20372[(2)] = null);

(statearr_18400_20372[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (22))){
var inst_18364 = (state_18370[(2)]);
var state_18370__$1 = state_18370;
var statearr_18401_20374 = state_18370__$1;
(statearr_18401_20374[(2)] = inst_18364);

(statearr_18401_20374[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (6))){
var inst_18323 = (state_18370[(14)]);
var inst_18328 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_18323,change);
var state_18370__$1 = state_18370;
var statearr_18405_20375 = state_18370__$1;
(statearr_18405_20375[(2)] = inst_18328);

(statearr_18405_20375[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (25))){
var state_18370__$1 = state_18370;
var statearr_18406_20377 = state_18370__$1;
(statearr_18406_20377[(2)] = null);

(statearr_18406_20377[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (17))){
var inst_18315 = (state_18370[(18)]);
var inst_18323 = (state_18370[(14)]);
var inst_18346 = (inst_18315.cljs$core$IFn$_invoke$arity$1 ? inst_18315.cljs$core$IFn$_invoke$arity$1(inst_18323) : inst_18315.call(null, inst_18323));
var inst_18347 = cljs.core.not(inst_18346);
var state_18370__$1 = state_18370;
var statearr_18407_20378 = state_18370__$1;
(statearr_18407_20378[(2)] = inst_18347);

(statearr_18407_20378[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (3))){
var inst_18368 = (state_18370[(2)]);
var state_18370__$1 = state_18370;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18370__$1,inst_18368);
} else {
if((state_val_18371 === (12))){
var state_18370__$1 = state_18370;
var statearr_18409_20379 = state_18370__$1;
(statearr_18409_20379[(2)] = null);

(statearr_18409_20379[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (2))){
var inst_18310 = (state_18370[(10)]);
var inst_18313 = (state_18370[(12)]);
var inst_18313__$1 = cljs.core.__destructure_map(inst_18310);
var inst_18314 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_18313__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_18315 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_18313__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_18316 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_18313__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_18370__$1 = (function (){var statearr_18410 = state_18370;
(statearr_18410[(18)] = inst_18315);

(statearr_18410[(12)] = inst_18313__$1);

(statearr_18410[(16)] = inst_18314);

return statearr_18410;
})();
return cljs.core.async.ioc_alts_BANG_(state_18370__$1,(4),inst_18316);
} else {
if((state_val_18371 === (23))){
var inst_18355 = (state_18370[(2)]);
var state_18370__$1 = state_18370;
if(cljs.core.truth_(inst_18355)){
var statearr_18414_20380 = state_18370__$1;
(statearr_18414_20380[(1)] = (24));

} else {
var statearr_18415_20381 = state_18370__$1;
(statearr_18415_20381[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (19))){
var inst_18350 = (state_18370[(2)]);
var state_18370__$1 = state_18370;
var statearr_18416_20382 = state_18370__$1;
(statearr_18416_20382[(2)] = inst_18350);

(statearr_18416_20382[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (11))){
var inst_18323 = (state_18370[(14)]);
var inst_18334 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_18323);
var state_18370__$1 = state_18370;
var statearr_18418_20383 = state_18370__$1;
(statearr_18418_20383[(2)] = inst_18334);

(statearr_18418_20383[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (9))){
var inst_18323 = (state_18370[(14)]);
var inst_18314 = (state_18370[(16)]);
var inst_18341 = (state_18370[(19)]);
var inst_18341__$1 = (inst_18314.cljs$core$IFn$_invoke$arity$1 ? inst_18314.cljs$core$IFn$_invoke$arity$1(inst_18323) : inst_18314.call(null, inst_18323));
var state_18370__$1 = (function (){var statearr_18419 = state_18370;
(statearr_18419[(19)] = inst_18341__$1);

return statearr_18419;
})();
if(cljs.core.truth_(inst_18341__$1)){
var statearr_18420_20391 = state_18370__$1;
(statearr_18420_20391[(1)] = (14));

} else {
var statearr_18421_20392 = state_18370__$1;
(statearr_18421_20392[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (5))){
var inst_18325 = (state_18370[(13)]);
var state_18370__$1 = state_18370;
var statearr_18422_20393 = state_18370__$1;
(statearr_18422_20393[(2)] = inst_18325);

(statearr_18422_20393[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (14))){
var inst_18341 = (state_18370[(19)]);
var state_18370__$1 = state_18370;
var statearr_18423_20394 = state_18370__$1;
(statearr_18423_20394[(2)] = inst_18341);

(statearr_18423_20394[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (26))){
var inst_18360 = (state_18370[(2)]);
var state_18370__$1 = state_18370;
var statearr_18426_20395 = state_18370__$1;
(statearr_18426_20395[(2)] = inst_18360);

(statearr_18426_20395[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (16))){
var inst_18352 = (state_18370[(2)]);
var state_18370__$1 = state_18370;
if(cljs.core.truth_(inst_18352)){
var statearr_18427_20396 = state_18370__$1;
(statearr_18427_20396[(1)] = (20));

} else {
var statearr_18428_20397 = state_18370__$1;
(statearr_18428_20397[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (10))){
var inst_18366 = (state_18370[(2)]);
var state_18370__$1 = state_18370;
var statearr_18429_20398 = state_18370__$1;
(statearr_18429_20398[(2)] = inst_18366);

(statearr_18429_20398[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (18))){
var inst_18344 = (state_18370[(15)]);
var state_18370__$1 = state_18370;
var statearr_18430_20399 = state_18370__$1;
(statearr_18430_20399[(2)] = inst_18344);

(statearr_18430_20399[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18371 === (8))){
var inst_18322 = (state_18370[(7)]);
var inst_18332 = (inst_18322 == null);
var state_18370__$1 = state_18370;
if(cljs.core.truth_(inst_18332)){
var statearr_18431_20401 = state_18370__$1;
(statearr_18431_20401[(1)] = (11));

} else {
var statearr_18432_20402 = state_18370__$1;
(statearr_18432_20402[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__14533__auto__ = null;
var cljs$core$async$mix_$_state_machine__14533__auto____0 = (function (){
var statearr_18437 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18437[(0)] = cljs$core$async$mix_$_state_machine__14533__auto__);

(statearr_18437[(1)] = (1));

return statearr_18437;
});
var cljs$core$async$mix_$_state_machine__14533__auto____1 = (function (state_18370){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_18370);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e18438){var ex__14536__auto__ = e18438;
var statearr_18439_20404 = state_18370;
(statearr_18439_20404[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_18370[(4)]))){
var statearr_18440_20405 = state_18370;
(statearr_18440_20405[(1)] = cljs.core.first((state_18370[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20406 = state_18370;
state_18370 = G__20406;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__14533__auto__ = function(state_18370){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__14533__auto____1.call(this,state_18370);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__14533__auto____0;
cljs$core$async$mix_$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__14533__auto____1;
return cljs$core$async$mix_$_state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_18441 = f__16079__auto__();
(statearr_18441[(6)] = c__16078__auto___20359);

return statearr_18441;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_20407 = (function (p,v,ch,close_QMARK_){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5351__auto__.call(null, p,v,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5349__auto__.call(null, p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_20407(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_20408 = (function (p,v,ch){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5351__auto__.call(null, p,v,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5349__auto__.call(null, p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_20408(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_20409 = (function() {
var G__20410 = null;
var G__20410__1 = (function (p){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5351__auto__.call(null, p));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5349__auto__.call(null, p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__20410__2 = (function (p,v){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5351__auto__.call(null, p,v));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5349__auto__.call(null, p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__20410 = function(p,v){
switch(arguments.length){
case 1:
return G__20410__1.call(this,p);
case 2:
return G__20410__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__20410.cljs$core$IFn$_invoke$arity$1 = G__20410__1;
G__20410.cljs$core$IFn$_invoke$arity$2 = G__20410__2;
return G__20410;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__18466 = arguments.length;
switch (G__18466) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_20409(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_20409(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async18491 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta18492){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta18492 = meta18492;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async18491.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_18493,meta18492__$1){
var self__ = this;
var _18493__$1 = this;
return (new cljs.core.async.t_cljs$core$async18491(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta18492__$1));
}));

(cljs.core.async.t_cljs$core$async18491.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_18493){
var self__ = this;
var _18493__$1 = this;
return self__.meta18492;
}));

(cljs.core.async.t_cljs$core$async18491.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18491.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async18491.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async18491.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null, topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async18491.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5804__auto__)){
var m = temp__5804__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async18491.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async18491.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async18491.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta18492","meta18492",-697254771,null)], null);
}));

(cljs.core.async.t_cljs$core$async18491.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async18491.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async18491");

(cljs.core.async.t_cljs$core$async18491.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async18491");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async18491.
 */
cljs.core.async.__GT_t_cljs$core$async18491 = (function cljs$core$async$__GT_t_cljs$core$async18491(ch,topic_fn,buf_fn,mults,ensure_mult,meta18492){
return (new cljs.core.async.t_cljs$core$async18491(ch,topic_fn,buf_fn,mults,ensure_mult,meta18492));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__18487 = arguments.length;
switch (G__18487) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__18479_SHARP_){
if(cljs.core.truth_((p1__18479_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__18479_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__18479_SHARP_.call(null, topic)))){
return p1__18479_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__18479_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null, topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async18491(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__16078__auto___20423 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_18578){
var state_val_18579 = (state_18578[(1)]);
if((state_val_18579 === (7))){
var inst_18574 = (state_18578[(2)]);
var state_18578__$1 = state_18578;
var statearr_18583_20424 = state_18578__$1;
(statearr_18583_20424[(2)] = inst_18574);

(statearr_18583_20424[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (20))){
var state_18578__$1 = state_18578;
var statearr_18584_20425 = state_18578__$1;
(statearr_18584_20425[(2)] = null);

(statearr_18584_20425[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (1))){
var state_18578__$1 = state_18578;
var statearr_18591_20426 = state_18578__$1;
(statearr_18591_20426[(2)] = null);

(statearr_18591_20426[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (24))){
var inst_18554 = (state_18578[(7)]);
var inst_18563 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_18554);
var state_18578__$1 = state_18578;
var statearr_18592_20427 = state_18578__$1;
(statearr_18592_20427[(2)] = inst_18563);

(statearr_18592_20427[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (4))){
var inst_18505 = (state_18578[(8)]);
var inst_18505__$1 = (state_18578[(2)]);
var inst_18506 = (inst_18505__$1 == null);
var state_18578__$1 = (function (){var statearr_18593 = state_18578;
(statearr_18593[(8)] = inst_18505__$1);

return statearr_18593;
})();
if(cljs.core.truth_(inst_18506)){
var statearr_18594_20428 = state_18578__$1;
(statearr_18594_20428[(1)] = (5));

} else {
var statearr_18595_20429 = state_18578__$1;
(statearr_18595_20429[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (15))){
var inst_18547 = (state_18578[(2)]);
var state_18578__$1 = state_18578;
var statearr_18597_20430 = state_18578__$1;
(statearr_18597_20430[(2)] = inst_18547);

(statearr_18597_20430[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (21))){
var inst_18568 = (state_18578[(2)]);
var state_18578__$1 = (function (){var statearr_18603 = state_18578;
(statearr_18603[(9)] = inst_18568);

return statearr_18603;
})();
var statearr_18604_20431 = state_18578__$1;
(statearr_18604_20431[(2)] = null);

(statearr_18604_20431[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (13))){
var inst_18529 = (state_18578[(10)]);
var inst_18531 = cljs.core.chunked_seq_QMARK_(inst_18529);
var state_18578__$1 = state_18578;
if(inst_18531){
var statearr_18605_20432 = state_18578__$1;
(statearr_18605_20432[(1)] = (16));

} else {
var statearr_18609_20434 = state_18578__$1;
(statearr_18609_20434[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (22))){
var inst_18560 = (state_18578[(2)]);
var state_18578__$1 = state_18578;
if(cljs.core.truth_(inst_18560)){
var statearr_18612_20435 = state_18578__$1;
(statearr_18612_20435[(1)] = (23));

} else {
var statearr_18613_20436 = state_18578__$1;
(statearr_18613_20436[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (6))){
var inst_18554 = (state_18578[(7)]);
var inst_18556 = (state_18578[(11)]);
var inst_18505 = (state_18578[(8)]);
var inst_18554__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_18505) : topic_fn.call(null, inst_18505));
var inst_18555 = cljs.core.deref(mults);
var inst_18556__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_18555,inst_18554__$1);
var state_18578__$1 = (function (){var statearr_18615 = state_18578;
(statearr_18615[(7)] = inst_18554__$1);

(statearr_18615[(11)] = inst_18556__$1);

return statearr_18615;
})();
if(cljs.core.truth_(inst_18556__$1)){
var statearr_18616_20444 = state_18578__$1;
(statearr_18616_20444[(1)] = (19));

} else {
var statearr_18617_20445 = state_18578__$1;
(statearr_18617_20445[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (25))){
var inst_18565 = (state_18578[(2)]);
var state_18578__$1 = state_18578;
var statearr_18618_20446 = state_18578__$1;
(statearr_18618_20446[(2)] = inst_18565);

(statearr_18618_20446[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (17))){
var inst_18529 = (state_18578[(10)]);
var inst_18538 = cljs.core.first(inst_18529);
var inst_18539 = cljs.core.async.muxch_STAR_(inst_18538);
var inst_18540 = cljs.core.async.close_BANG_(inst_18539);
var inst_18541 = cljs.core.next(inst_18529);
var inst_18515 = inst_18541;
var inst_18516 = null;
var inst_18517 = (0);
var inst_18518 = (0);
var state_18578__$1 = (function (){var statearr_18632 = state_18578;
(statearr_18632[(12)] = inst_18540);

(statearr_18632[(13)] = inst_18516);

(statearr_18632[(14)] = inst_18517);

(statearr_18632[(15)] = inst_18515);

(statearr_18632[(16)] = inst_18518);

return statearr_18632;
})();
var statearr_18633_20447 = state_18578__$1;
(statearr_18633_20447[(2)] = null);

(statearr_18633_20447[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (3))){
var inst_18576 = (state_18578[(2)]);
var state_18578__$1 = state_18578;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18578__$1,inst_18576);
} else {
if((state_val_18579 === (12))){
var inst_18549 = (state_18578[(2)]);
var state_18578__$1 = state_18578;
var statearr_18634_20449 = state_18578__$1;
(statearr_18634_20449[(2)] = inst_18549);

(statearr_18634_20449[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (2))){
var state_18578__$1 = state_18578;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18578__$1,(4),ch);
} else {
if((state_val_18579 === (23))){
var state_18578__$1 = state_18578;
var statearr_18635_20450 = state_18578__$1;
(statearr_18635_20450[(2)] = null);

(statearr_18635_20450[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (19))){
var inst_18556 = (state_18578[(11)]);
var inst_18505 = (state_18578[(8)]);
var inst_18558 = cljs.core.async.muxch_STAR_(inst_18556);
var state_18578__$1 = state_18578;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18578__$1,(22),inst_18558,inst_18505);
} else {
if((state_val_18579 === (11))){
var inst_18529 = (state_18578[(10)]);
var inst_18515 = (state_18578[(15)]);
var inst_18529__$1 = cljs.core.seq(inst_18515);
var state_18578__$1 = (function (){var statearr_18639 = state_18578;
(statearr_18639[(10)] = inst_18529__$1);

return statearr_18639;
})();
if(inst_18529__$1){
var statearr_18640_20451 = state_18578__$1;
(statearr_18640_20451[(1)] = (13));

} else {
var statearr_18641_20452 = state_18578__$1;
(statearr_18641_20452[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (9))){
var inst_18552 = (state_18578[(2)]);
var state_18578__$1 = state_18578;
var statearr_18642_20453 = state_18578__$1;
(statearr_18642_20453[(2)] = inst_18552);

(statearr_18642_20453[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (5))){
var inst_18512 = cljs.core.deref(mults);
var inst_18513 = cljs.core.vals(inst_18512);
var inst_18514 = cljs.core.seq(inst_18513);
var inst_18515 = inst_18514;
var inst_18516 = null;
var inst_18517 = (0);
var inst_18518 = (0);
var state_18578__$1 = (function (){var statearr_18643 = state_18578;
(statearr_18643[(13)] = inst_18516);

(statearr_18643[(14)] = inst_18517);

(statearr_18643[(15)] = inst_18515);

(statearr_18643[(16)] = inst_18518);

return statearr_18643;
})();
var statearr_18644_20454 = state_18578__$1;
(statearr_18644_20454[(2)] = null);

(statearr_18644_20454[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (14))){
var state_18578__$1 = state_18578;
var statearr_18648_20455 = state_18578__$1;
(statearr_18648_20455[(2)] = null);

(statearr_18648_20455[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (16))){
var inst_18529 = (state_18578[(10)]);
var inst_18533 = cljs.core.chunk_first(inst_18529);
var inst_18534 = cljs.core.chunk_rest(inst_18529);
var inst_18535 = cljs.core.count(inst_18533);
var inst_18515 = inst_18534;
var inst_18516 = inst_18533;
var inst_18517 = inst_18535;
var inst_18518 = (0);
var state_18578__$1 = (function (){var statearr_18649 = state_18578;
(statearr_18649[(13)] = inst_18516);

(statearr_18649[(14)] = inst_18517);

(statearr_18649[(15)] = inst_18515);

(statearr_18649[(16)] = inst_18518);

return statearr_18649;
})();
var statearr_18650_20457 = state_18578__$1;
(statearr_18650_20457[(2)] = null);

(statearr_18650_20457[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (10))){
var inst_18516 = (state_18578[(13)]);
var inst_18517 = (state_18578[(14)]);
var inst_18515 = (state_18578[(15)]);
var inst_18518 = (state_18578[(16)]);
var inst_18523 = cljs.core._nth(inst_18516,inst_18518);
var inst_18524 = cljs.core.async.muxch_STAR_(inst_18523);
var inst_18525 = cljs.core.async.close_BANG_(inst_18524);
var inst_18526 = (inst_18518 + (1));
var tmp18645 = inst_18516;
var tmp18646 = inst_18517;
var tmp18647 = inst_18515;
var inst_18515__$1 = tmp18647;
var inst_18516__$1 = tmp18645;
var inst_18517__$1 = tmp18646;
var inst_18518__$1 = inst_18526;
var state_18578__$1 = (function (){var statearr_18651 = state_18578;
(statearr_18651[(17)] = inst_18525);

(statearr_18651[(13)] = inst_18516__$1);

(statearr_18651[(14)] = inst_18517__$1);

(statearr_18651[(15)] = inst_18515__$1);

(statearr_18651[(16)] = inst_18518__$1);

return statearr_18651;
})();
var statearr_18652_20458 = state_18578__$1;
(statearr_18652_20458[(2)] = null);

(statearr_18652_20458[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (18))){
var inst_18544 = (state_18578[(2)]);
var state_18578__$1 = state_18578;
var statearr_18653_20459 = state_18578__$1;
(statearr_18653_20459[(2)] = inst_18544);

(statearr_18653_20459[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18579 === (8))){
var inst_18517 = (state_18578[(14)]);
var inst_18518 = (state_18578[(16)]);
var inst_18520 = (inst_18518 < inst_18517);
var inst_18521 = inst_18520;
var state_18578__$1 = state_18578;
if(cljs.core.truth_(inst_18521)){
var statearr_18654_20460 = state_18578__$1;
(statearr_18654_20460[(1)] = (10));

} else {
var statearr_18655_20461 = state_18578__$1;
(statearr_18655_20461[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14533__auto__ = null;
var cljs$core$async$state_machine__14533__auto____0 = (function (){
var statearr_18656 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18656[(0)] = cljs$core$async$state_machine__14533__auto__);

(statearr_18656[(1)] = (1));

return statearr_18656;
});
var cljs$core$async$state_machine__14533__auto____1 = (function (state_18578){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_18578);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e18657){var ex__14536__auto__ = e18657;
var statearr_18658_20470 = state_18578;
(statearr_18658_20470[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_18578[(4)]))){
var statearr_18659_20471 = state_18578;
(statearr_18659_20471[(1)] = cljs.core.first((state_18578[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20472 = state_18578;
state_18578 = G__20472;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$state_machine__14533__auto__ = function(state_18578){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14533__auto____1.call(this,state_18578);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14533__auto____0;
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14533__auto____1;
return cljs$core$async$state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_18660 = f__16079__auto__();
(statearr_18660[(6)] = c__16078__auto___20423);

return statearr_18660;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__18665 = arguments.length;
switch (G__18665) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__18682 = arguments.length;
switch (G__18682) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__18698 = arguments.length;
switch (G__18698) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__16078__auto___20478 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_18770){
var state_val_18771 = (state_18770[(1)]);
if((state_val_18771 === (7))){
var state_18770__$1 = state_18770;
var statearr_18772_20479 = state_18770__$1;
(statearr_18772_20479[(2)] = null);

(statearr_18772_20479[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (1))){
var state_18770__$1 = state_18770;
var statearr_18774_20480 = state_18770__$1;
(statearr_18774_20480[(2)] = null);

(statearr_18774_20480[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (4))){
var inst_18718 = (state_18770[(7)]);
var inst_18717 = (state_18770[(8)]);
var inst_18720 = (inst_18718 < inst_18717);
var state_18770__$1 = state_18770;
if(cljs.core.truth_(inst_18720)){
var statearr_18775_20481 = state_18770__$1;
(statearr_18775_20481[(1)] = (6));

} else {
var statearr_18779_20482 = state_18770__$1;
(statearr_18779_20482[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (15))){
var inst_18756 = (state_18770[(9)]);
var inst_18761 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_18756);
var state_18770__$1 = state_18770;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18770__$1,(17),out,inst_18761);
} else {
if((state_val_18771 === (13))){
var inst_18756 = (state_18770[(9)]);
var inst_18756__$1 = (state_18770[(2)]);
var inst_18757 = cljs.core.some(cljs.core.nil_QMARK_,inst_18756__$1);
var state_18770__$1 = (function (){var statearr_18780 = state_18770;
(statearr_18780[(9)] = inst_18756__$1);

return statearr_18780;
})();
if(cljs.core.truth_(inst_18757)){
var statearr_18786_20483 = state_18770__$1;
(statearr_18786_20483[(1)] = (14));

} else {
var statearr_18787_20484 = state_18770__$1;
(statearr_18787_20484[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (6))){
var state_18770__$1 = state_18770;
var statearr_18790_20485 = state_18770__$1;
(statearr_18790_20485[(2)] = null);

(statearr_18790_20485[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (17))){
var inst_18763 = (state_18770[(2)]);
var state_18770__$1 = (function (){var statearr_18804 = state_18770;
(statearr_18804[(10)] = inst_18763);

return statearr_18804;
})();
var statearr_18805_20486 = state_18770__$1;
(statearr_18805_20486[(2)] = null);

(statearr_18805_20486[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (3))){
var inst_18768 = (state_18770[(2)]);
var state_18770__$1 = state_18770;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18770__$1,inst_18768);
} else {
if((state_val_18771 === (12))){
var _ = (function (){var statearr_18810 = state_18770;
(statearr_18810[(4)] = cljs.core.rest((state_18770[(4)])));

return statearr_18810;
})();
var state_18770__$1 = state_18770;
var ex18796 = (state_18770__$1[(2)]);
var statearr_18811_20495 = state_18770__$1;
(statearr_18811_20495[(5)] = ex18796);


if((ex18796 instanceof Object)){
var statearr_18824_20496 = state_18770__$1;
(statearr_18824_20496[(1)] = (11));

(statearr_18824_20496[(5)] = null);

} else {
throw ex18796;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (2))){
var inst_18716 = cljs.core.reset_BANG_(dctr,cnt);
var inst_18717 = cnt;
var inst_18718 = (0);
var state_18770__$1 = (function (){var statearr_18834 = state_18770;
(statearr_18834[(7)] = inst_18718);

(statearr_18834[(11)] = inst_18716);

(statearr_18834[(8)] = inst_18717);

return statearr_18834;
})();
var statearr_18838_20497 = state_18770__$1;
(statearr_18838_20497[(2)] = null);

(statearr_18838_20497[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (11))){
var inst_18732 = (state_18770[(2)]);
var inst_18733 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_18770__$1 = (function (){var statearr_18841 = state_18770;
(statearr_18841[(12)] = inst_18732);

return statearr_18841;
})();
var statearr_18845_20498 = state_18770__$1;
(statearr_18845_20498[(2)] = inst_18733);

(statearr_18845_20498[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (9))){
var inst_18718 = (state_18770[(7)]);
var _ = (function (){var statearr_18846 = state_18770;
(statearr_18846[(4)] = cljs.core.cons((12),(state_18770[(4)])));

return statearr_18846;
})();
var inst_18742 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_18718) : chs__$1.call(null, inst_18718));
var inst_18743 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_18718) : done.call(null, inst_18718));
var inst_18744 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_18742,inst_18743);
var ___$1 = (function (){var statearr_18848 = state_18770;
(statearr_18848[(4)] = cljs.core.rest((state_18770[(4)])));

return statearr_18848;
})();
var state_18770__$1 = state_18770;
var statearr_18852_20500 = state_18770__$1;
(statearr_18852_20500[(2)] = inst_18744);

(statearr_18852_20500[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (5))){
var inst_18754 = (state_18770[(2)]);
var state_18770__$1 = (function (){var statearr_18854 = state_18770;
(statearr_18854[(13)] = inst_18754);

return statearr_18854;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_18770__$1,(13),dchan);
} else {
if((state_val_18771 === (14))){
var inst_18759 = cljs.core.async.close_BANG_(out);
var state_18770__$1 = state_18770;
var statearr_18855_20501 = state_18770__$1;
(statearr_18855_20501[(2)] = inst_18759);

(statearr_18855_20501[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (16))){
var inst_18766 = (state_18770[(2)]);
var state_18770__$1 = state_18770;
var statearr_18857_20502 = state_18770__$1;
(statearr_18857_20502[(2)] = inst_18766);

(statearr_18857_20502[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (10))){
var inst_18718 = (state_18770[(7)]);
var inst_18747 = (state_18770[(2)]);
var inst_18748 = (inst_18718 + (1));
var inst_18718__$1 = inst_18748;
var state_18770__$1 = (function (){var statearr_18858 = state_18770;
(statearr_18858[(7)] = inst_18718__$1);

(statearr_18858[(14)] = inst_18747);

return statearr_18858;
})();
var statearr_18861_20503 = state_18770__$1;
(statearr_18861_20503[(2)] = null);

(statearr_18861_20503[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18771 === (8))){
var inst_18752 = (state_18770[(2)]);
var state_18770__$1 = state_18770;
var statearr_18862_20504 = state_18770__$1;
(statearr_18862_20504[(2)] = inst_18752);

(statearr_18862_20504[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14533__auto__ = null;
var cljs$core$async$state_machine__14533__auto____0 = (function (){
var statearr_18865 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_18865[(0)] = cljs$core$async$state_machine__14533__auto__);

(statearr_18865[(1)] = (1));

return statearr_18865;
});
var cljs$core$async$state_machine__14533__auto____1 = (function (state_18770){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_18770);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e18866){var ex__14536__auto__ = e18866;
var statearr_18870_20505 = state_18770;
(statearr_18870_20505[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_18770[(4)]))){
var statearr_18871_20506 = state_18770;
(statearr_18871_20506[(1)] = cljs.core.first((state_18770[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20507 = state_18770;
state_18770 = G__20507;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$state_machine__14533__auto__ = function(state_18770){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14533__auto____1.call(this,state_18770);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14533__auto____0;
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14533__auto____1;
return cljs$core$async$state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_18887 = f__16079__auto__();
(statearr_18887[(6)] = c__16078__auto___20478);

return statearr_18887;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__18909 = arguments.length;
switch (G__18909) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__16078__auto___20510 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_18976){
var state_val_18977 = (state_18976[(1)]);
if((state_val_18977 === (7))){
var inst_18922 = (state_18976[(7)]);
var inst_18921 = (state_18976[(8)]);
var inst_18921__$1 = (state_18976[(2)]);
var inst_18922__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18921__$1,(0),null);
var inst_18923 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_18921__$1,(1),null);
var inst_18924 = (inst_18922__$1 == null);
var state_18976__$1 = (function (){var statearr_18989 = state_18976;
(statearr_18989[(7)] = inst_18922__$1);

(statearr_18989[(9)] = inst_18923);

(statearr_18989[(8)] = inst_18921__$1);

return statearr_18989;
})();
if(cljs.core.truth_(inst_18924)){
var statearr_18990_20511 = state_18976__$1;
(statearr_18990_20511[(1)] = (8));

} else {
var statearr_18991_20512 = state_18976__$1;
(statearr_18991_20512[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18977 === (1))){
var inst_18910 = cljs.core.vec(chs);
var inst_18911 = inst_18910;
var state_18976__$1 = (function (){var statearr_18992 = state_18976;
(statearr_18992[(10)] = inst_18911);

return statearr_18992;
})();
var statearr_18993_20513 = state_18976__$1;
(statearr_18993_20513[(2)] = null);

(statearr_18993_20513[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18977 === (4))){
var inst_18911 = (state_18976[(10)]);
var state_18976__$1 = state_18976;
return cljs.core.async.ioc_alts_BANG_(state_18976__$1,(7),inst_18911);
} else {
if((state_val_18977 === (6))){
var inst_18972 = (state_18976[(2)]);
var state_18976__$1 = state_18976;
var statearr_18996_20514 = state_18976__$1;
(statearr_18996_20514[(2)] = inst_18972);

(statearr_18996_20514[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18977 === (3))){
var inst_18974 = (state_18976[(2)]);
var state_18976__$1 = state_18976;
return cljs.core.async.impl.ioc_helpers.return_chan(state_18976__$1,inst_18974);
} else {
if((state_val_18977 === (2))){
var inst_18911 = (state_18976[(10)]);
var inst_18913 = cljs.core.count(inst_18911);
var inst_18915 = (inst_18913 > (0));
var state_18976__$1 = state_18976;
if(cljs.core.truth_(inst_18915)){
var statearr_18998_20521 = state_18976__$1;
(statearr_18998_20521[(1)] = (4));

} else {
var statearr_18999_20522 = state_18976__$1;
(statearr_18999_20522[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18977 === (11))){
var inst_18911 = (state_18976[(10)]);
var inst_18964 = (state_18976[(2)]);
var tmp18997 = inst_18911;
var inst_18911__$1 = tmp18997;
var state_18976__$1 = (function (){var statearr_19000 = state_18976;
(statearr_19000[(11)] = inst_18964);

(statearr_19000[(10)] = inst_18911__$1);

return statearr_19000;
})();
var statearr_19001_20523 = state_18976__$1;
(statearr_19001_20523[(2)] = null);

(statearr_19001_20523[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18977 === (9))){
var inst_18922 = (state_18976[(7)]);
var state_18976__$1 = state_18976;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_18976__$1,(11),out,inst_18922);
} else {
if((state_val_18977 === (5))){
var inst_18969 = cljs.core.async.close_BANG_(out);
var state_18976__$1 = state_18976;
var statearr_19008_20524 = state_18976__$1;
(statearr_19008_20524[(2)] = inst_18969);

(statearr_19008_20524[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18977 === (10))){
var inst_18967 = (state_18976[(2)]);
var state_18976__$1 = state_18976;
var statearr_19009_20525 = state_18976__$1;
(statearr_19009_20525[(2)] = inst_18967);

(statearr_19009_20525[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_18977 === (8))){
var inst_18922 = (state_18976[(7)]);
var inst_18923 = (state_18976[(9)]);
var inst_18921 = (state_18976[(8)]);
var inst_18911 = (state_18976[(10)]);
var inst_18953 = (function (){var cs = inst_18911;
var vec__18917 = inst_18921;
var v = inst_18922;
var c = inst_18923;
return (function (p1__18905_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__18905_SHARP_);
});
})();
var inst_18958 = cljs.core.filterv(inst_18953,inst_18911);
var inst_18911__$1 = inst_18958;
var state_18976__$1 = (function (){var statearr_19010 = state_18976;
(statearr_19010[(10)] = inst_18911__$1);

return statearr_19010;
})();
var statearr_19011_20526 = state_18976__$1;
(statearr_19011_20526[(2)] = null);

(statearr_19011_20526[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14533__auto__ = null;
var cljs$core$async$state_machine__14533__auto____0 = (function (){
var statearr_19012 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19012[(0)] = cljs$core$async$state_machine__14533__auto__);

(statearr_19012[(1)] = (1));

return statearr_19012;
});
var cljs$core$async$state_machine__14533__auto____1 = (function (state_18976){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_18976);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e19013){var ex__14536__auto__ = e19013;
var statearr_19014_20527 = state_18976;
(statearr_19014_20527[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_18976[(4)]))){
var statearr_19015_20528 = state_18976;
(statearr_19015_20528[(1)] = cljs.core.first((state_18976[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20530 = state_18976;
state_18976 = G__20530;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$state_machine__14533__auto__ = function(state_18976){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14533__auto____1.call(this,state_18976);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14533__auto____0;
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14533__auto____1;
return cljs$core$async$state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_19016 = f__16079__auto__();
(statearr_19016[(6)] = c__16078__auto___20510);

return statearr_19016;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__19020 = arguments.length;
switch (G__19020) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__16078__auto___20535 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_19051){
var state_val_19052 = (state_19051[(1)]);
if((state_val_19052 === (7))){
var inst_19028 = (state_19051[(7)]);
var inst_19028__$1 = (state_19051[(2)]);
var inst_19033 = (inst_19028__$1 == null);
var inst_19034 = cljs.core.not(inst_19033);
var state_19051__$1 = (function (){var statearr_19057 = state_19051;
(statearr_19057[(7)] = inst_19028__$1);

return statearr_19057;
})();
if(inst_19034){
var statearr_19058_20536 = state_19051__$1;
(statearr_19058_20536[(1)] = (8));

} else {
var statearr_19059_20537 = state_19051__$1;
(statearr_19059_20537[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19052 === (1))){
var inst_19023 = (0);
var state_19051__$1 = (function (){var statearr_19060 = state_19051;
(statearr_19060[(8)] = inst_19023);

return statearr_19060;
})();
var statearr_19061_20538 = state_19051__$1;
(statearr_19061_20538[(2)] = null);

(statearr_19061_20538[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19052 === (4))){
var state_19051__$1 = state_19051;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19051__$1,(7),ch);
} else {
if((state_val_19052 === (6))){
var inst_19046 = (state_19051[(2)]);
var state_19051__$1 = state_19051;
var statearr_19063_20539 = state_19051__$1;
(statearr_19063_20539[(2)] = inst_19046);

(statearr_19063_20539[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19052 === (3))){
var inst_19048 = (state_19051[(2)]);
var inst_19049 = cljs.core.async.close_BANG_(out);
var state_19051__$1 = (function (){var statearr_19064 = state_19051;
(statearr_19064[(9)] = inst_19048);

return statearr_19064;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_19051__$1,inst_19049);
} else {
if((state_val_19052 === (2))){
var inst_19023 = (state_19051[(8)]);
var inst_19025 = (inst_19023 < n);
var state_19051__$1 = state_19051;
if(cljs.core.truth_(inst_19025)){
var statearr_19065_20541 = state_19051__$1;
(statearr_19065_20541[(1)] = (4));

} else {
var statearr_19066_20542 = state_19051__$1;
(statearr_19066_20542[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19052 === (11))){
var inst_19023 = (state_19051[(8)]);
var inst_19037 = (state_19051[(2)]);
var inst_19038 = (inst_19023 + (1));
var inst_19023__$1 = inst_19038;
var state_19051__$1 = (function (){var statearr_19067 = state_19051;
(statearr_19067[(10)] = inst_19037);

(statearr_19067[(8)] = inst_19023__$1);

return statearr_19067;
})();
var statearr_19068_20543 = state_19051__$1;
(statearr_19068_20543[(2)] = null);

(statearr_19068_20543[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19052 === (9))){
var state_19051__$1 = state_19051;
var statearr_19069_20544 = state_19051__$1;
(statearr_19069_20544[(2)] = null);

(statearr_19069_20544[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19052 === (5))){
var state_19051__$1 = state_19051;
var statearr_19070_20545 = state_19051__$1;
(statearr_19070_20545[(2)] = null);

(statearr_19070_20545[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19052 === (10))){
var inst_19042 = (state_19051[(2)]);
var state_19051__$1 = state_19051;
var statearr_19071_20546 = state_19051__$1;
(statearr_19071_20546[(2)] = inst_19042);

(statearr_19071_20546[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19052 === (8))){
var inst_19028 = (state_19051[(7)]);
var state_19051__$1 = state_19051;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19051__$1,(11),out,inst_19028);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14533__auto__ = null;
var cljs$core$async$state_machine__14533__auto____0 = (function (){
var statearr_19076 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_19076[(0)] = cljs$core$async$state_machine__14533__auto__);

(statearr_19076[(1)] = (1));

return statearr_19076;
});
var cljs$core$async$state_machine__14533__auto____1 = (function (state_19051){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_19051);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e19077){var ex__14536__auto__ = e19077;
var statearr_19078_20548 = state_19051;
(statearr_19078_20548[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_19051[(4)]))){
var statearr_19079_20549 = state_19051;
(statearr_19079_20549[(1)] = cljs.core.first((state_19051[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20550 = state_19051;
state_19051 = G__20550;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$state_machine__14533__auto__ = function(state_19051){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14533__auto____1.call(this,state_19051);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14533__auto____0;
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14533__auto____1;
return cljs$core$async$state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_19080 = f__16079__auto__();
(statearr_19080[(6)] = c__16078__auto___20535);

return statearr_19080;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19092 = (function (f,ch,meta19087,_,fn1,meta19093){
this.f = f;
this.ch = ch;
this.meta19087 = meta19087;
this._ = _;
this.fn1 = fn1;
this.meta19093 = meta19093;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19092.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19094,meta19093__$1){
var self__ = this;
var _19094__$1 = this;
return (new cljs.core.async.t_cljs$core$async19092(self__.f,self__.ch,self__.meta19087,self__._,self__.fn1,meta19093__$1));
}));

(cljs.core.async.t_cljs$core$async19092.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19094){
var self__ = this;
var _19094__$1 = this;
return self__.meta19093;
}));

(cljs.core.async.t_cljs$core$async19092.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19092.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async19092.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async19092.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__19085_SHARP_){
var G__19110 = (((p1__19085_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__19085_SHARP_) : self__.f.call(null, p1__19085_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__19110) : f1.call(null, G__19110));
});
}));

(cljs.core.async.t_cljs$core$async19092.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta19087","meta19087",1927336744,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async19086","cljs.core.async/t_cljs$core$async19086",-792520770,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta19093","meta19093",928102474,null)], null);
}));

(cljs.core.async.t_cljs$core$async19092.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19092.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19092");

(cljs.core.async.t_cljs$core$async19092.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async19092");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19092.
 */
cljs.core.async.__GT_t_cljs$core$async19092 = (function cljs$core$async$__GT_t_cljs$core$async19092(f,ch,meta19087,_,fn1,meta19093){
return (new cljs.core.async.t_cljs$core$async19092(f,ch,meta19087,_,fn1,meta19093));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19086 = (function (f,ch,meta19087){
this.f = f;
this.ch = ch;
this.meta19087 = meta19087;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19086.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19088,meta19087__$1){
var self__ = this;
var _19088__$1 = this;
return (new cljs.core.async.t_cljs$core$async19086(self__.f,self__.ch,meta19087__$1));
}));

(cljs.core.async.t_cljs$core$async19086.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19088){
var self__ = this;
var _19088__$1 = this;
return self__.meta19087;
}));

(cljs.core.async.t_cljs$core$async19086.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19086.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19086.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19086.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19086.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async19092(self__.f,self__.ch,self__.meta19087,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__19116 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__19116) : self__.f.call(null, G__19116));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async19086.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19086.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async19086.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta19087","meta19087",1927336744,null)], null);
}));

(cljs.core.async.t_cljs$core$async19086.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19086.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19086");

(cljs.core.async.t_cljs$core$async19086.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async19086");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19086.
 */
cljs.core.async.__GT_t_cljs$core$async19086 = (function cljs$core$async$__GT_t_cljs$core$async19086(f,ch,meta19087){
return (new cljs.core.async.t_cljs$core$async19086(f,ch,meta19087));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async19086(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19117 = (function (f,ch,meta19118){
this.f = f;
this.ch = ch;
this.meta19118 = meta19118;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19117.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19119,meta19118__$1){
var self__ = this;
var _19119__$1 = this;
return (new cljs.core.async.t_cljs$core$async19117(self__.f,self__.ch,meta19118__$1));
}));

(cljs.core.async.t_cljs$core$async19117.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19119){
var self__ = this;
var _19119__$1 = this;
return self__.meta19118;
}));

(cljs.core.async.t_cljs$core$async19117.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19117.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19117.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19117.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async19117.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19117.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null, val)),fn1);
}));

(cljs.core.async.t_cljs$core$async19117.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta19118","meta19118",350638499,null)], null);
}));

(cljs.core.async.t_cljs$core$async19117.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19117.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19117");

(cljs.core.async.t_cljs$core$async19117.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async19117");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19117.
 */
cljs.core.async.__GT_t_cljs$core$async19117 = (function cljs$core$async$__GT_t_cljs$core$async19117(f,ch,meta19118){
return (new cljs.core.async.t_cljs$core$async19117(f,ch,meta19118));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async19117(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async19134 = (function (p,ch,meta19135){
this.p = p;
this.ch = ch;
this.meta19135 = meta19135;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async19134.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_19136,meta19135__$1){
var self__ = this;
var _19136__$1 = this;
return (new cljs.core.async.t_cljs$core$async19134(self__.p,self__.ch,meta19135__$1));
}));

(cljs.core.async.t_cljs$core$async19134.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_19136){
var self__ = this;
var _19136__$1 = this;
return self__.meta19135;
}));

(cljs.core.async.t_cljs$core$async19134.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19134.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19134.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async19134.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19134.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async19134.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async19134.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null, val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async19134.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta19135","meta19135",-104163894,null)], null);
}));

(cljs.core.async.t_cljs$core$async19134.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async19134.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async19134");

(cljs.core.async.t_cljs$core$async19134.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async19134");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async19134.
 */
cljs.core.async.__GT_t_cljs$core$async19134 = (function cljs$core$async$__GT_t_cljs$core$async19134(p,ch,meta19135){
return (new cljs.core.async.t_cljs$core$async19134(p,ch,meta19135));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async19134(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__19152 = arguments.length;
switch (G__19152) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__16078__auto___20556 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_19180){
var state_val_19181 = (state_19180[(1)]);
if((state_val_19181 === (7))){
var inst_19176 = (state_19180[(2)]);
var state_19180__$1 = state_19180;
var statearr_19184_20558 = state_19180__$1;
(statearr_19184_20558[(2)] = inst_19176);

(statearr_19184_20558[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19181 === (1))){
var state_19180__$1 = state_19180;
var statearr_19188_20560 = state_19180__$1;
(statearr_19188_20560[(2)] = null);

(statearr_19188_20560[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19181 === (4))){
var inst_19162 = (state_19180[(7)]);
var inst_19162__$1 = (state_19180[(2)]);
var inst_19163 = (inst_19162__$1 == null);
var state_19180__$1 = (function (){var statearr_19190 = state_19180;
(statearr_19190[(7)] = inst_19162__$1);

return statearr_19190;
})();
if(cljs.core.truth_(inst_19163)){
var statearr_19191_20561 = state_19180__$1;
(statearr_19191_20561[(1)] = (5));

} else {
var statearr_19192_20562 = state_19180__$1;
(statearr_19192_20562[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19181 === (6))){
var inst_19162 = (state_19180[(7)]);
var inst_19167 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_19162) : p.call(null, inst_19162));
var state_19180__$1 = state_19180;
if(cljs.core.truth_(inst_19167)){
var statearr_19193_20563 = state_19180__$1;
(statearr_19193_20563[(1)] = (8));

} else {
var statearr_19194_20564 = state_19180__$1;
(statearr_19194_20564[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19181 === (3))){
var inst_19178 = (state_19180[(2)]);
var state_19180__$1 = state_19180;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19180__$1,inst_19178);
} else {
if((state_val_19181 === (2))){
var state_19180__$1 = state_19180;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19180__$1,(4),ch);
} else {
if((state_val_19181 === (11))){
var inst_19170 = (state_19180[(2)]);
var state_19180__$1 = state_19180;
var statearr_19195_20565 = state_19180__$1;
(statearr_19195_20565[(2)] = inst_19170);

(statearr_19195_20565[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19181 === (9))){
var state_19180__$1 = state_19180;
var statearr_19202_20566 = state_19180__$1;
(statearr_19202_20566[(2)] = null);

(statearr_19202_20566[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19181 === (5))){
var inst_19165 = cljs.core.async.close_BANG_(out);
var state_19180__$1 = state_19180;
var statearr_19203_20567 = state_19180__$1;
(statearr_19203_20567[(2)] = inst_19165);

(statearr_19203_20567[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19181 === (10))){
var inst_19173 = (state_19180[(2)]);
var state_19180__$1 = (function (){var statearr_19204 = state_19180;
(statearr_19204[(8)] = inst_19173);

return statearr_19204;
})();
var statearr_19207_20569 = state_19180__$1;
(statearr_19207_20569[(2)] = null);

(statearr_19207_20569[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19181 === (8))){
var inst_19162 = (state_19180[(7)]);
var state_19180__$1 = state_19180;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19180__$1,(11),out,inst_19162);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14533__auto__ = null;
var cljs$core$async$state_machine__14533__auto____0 = (function (){
var statearr_19214 = [null,null,null,null,null,null,null,null,null];
(statearr_19214[(0)] = cljs$core$async$state_machine__14533__auto__);

(statearr_19214[(1)] = (1));

return statearr_19214;
});
var cljs$core$async$state_machine__14533__auto____1 = (function (state_19180){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_19180);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e19215){var ex__14536__auto__ = e19215;
var statearr_19220_20571 = state_19180;
(statearr_19220_20571[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_19180[(4)]))){
var statearr_19221_20572 = state_19180;
(statearr_19221_20572[(1)] = cljs.core.first((state_19180[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20573 = state_19180;
state_19180 = G__20573;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$state_machine__14533__auto__ = function(state_19180){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14533__auto____1.call(this,state_19180);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14533__auto____0;
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14533__auto____1;
return cljs$core$async$state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_19224 = f__16079__auto__();
(statearr_19224[(6)] = c__16078__auto___20556);

return statearr_19224;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__19226 = arguments.length;
switch (G__19226) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__16078__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_19318){
var state_val_19319 = (state_19318[(1)]);
if((state_val_19319 === (7))){
var inst_19313 = (state_19318[(2)]);
var state_19318__$1 = state_19318;
var statearr_19332_20576 = state_19318__$1;
(statearr_19332_20576[(2)] = inst_19313);

(statearr_19332_20576[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (20))){
var inst_19282 = (state_19318[(7)]);
var inst_19294 = (state_19318[(2)]);
var inst_19295 = cljs.core.next(inst_19282);
var inst_19265 = inst_19295;
var inst_19266 = null;
var inst_19267 = (0);
var inst_19268 = (0);
var state_19318__$1 = (function (){var statearr_19333 = state_19318;
(statearr_19333[(8)] = inst_19268);

(statearr_19333[(9)] = inst_19267);

(statearr_19333[(10)] = inst_19266);

(statearr_19333[(11)] = inst_19294);

(statearr_19333[(12)] = inst_19265);

return statearr_19333;
})();
var statearr_19334_20577 = state_19318__$1;
(statearr_19334_20577[(2)] = null);

(statearr_19334_20577[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (1))){
var state_19318__$1 = state_19318;
var statearr_19336_20578 = state_19318__$1;
(statearr_19336_20578[(2)] = null);

(statearr_19336_20578[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (4))){
var inst_19246 = (state_19318[(13)]);
var inst_19246__$1 = (state_19318[(2)]);
var inst_19248 = (inst_19246__$1 == null);
var state_19318__$1 = (function (){var statearr_19337 = state_19318;
(statearr_19337[(13)] = inst_19246__$1);

return statearr_19337;
})();
if(cljs.core.truth_(inst_19248)){
var statearr_19338_20579 = state_19318__$1;
(statearr_19338_20579[(1)] = (5));

} else {
var statearr_19340_20580 = state_19318__$1;
(statearr_19340_20580[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (15))){
var state_19318__$1 = state_19318;
var statearr_19344_20581 = state_19318__$1;
(statearr_19344_20581[(2)] = null);

(statearr_19344_20581[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (21))){
var state_19318__$1 = state_19318;
var statearr_19346_20582 = state_19318__$1;
(statearr_19346_20582[(2)] = null);

(statearr_19346_20582[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (13))){
var inst_19268 = (state_19318[(8)]);
var inst_19267 = (state_19318[(9)]);
var inst_19266 = (state_19318[(10)]);
var inst_19265 = (state_19318[(12)]);
var inst_19276 = (state_19318[(2)]);
var inst_19278 = (inst_19268 + (1));
var tmp19341 = inst_19267;
var tmp19342 = inst_19266;
var tmp19343 = inst_19265;
var inst_19265__$1 = tmp19343;
var inst_19266__$1 = tmp19342;
var inst_19267__$1 = tmp19341;
var inst_19268__$1 = inst_19278;
var state_19318__$1 = (function (){var statearr_19350 = state_19318;
(statearr_19350[(14)] = inst_19276);

(statearr_19350[(8)] = inst_19268__$1);

(statearr_19350[(9)] = inst_19267__$1);

(statearr_19350[(10)] = inst_19266__$1);

(statearr_19350[(12)] = inst_19265__$1);

return statearr_19350;
})();
var statearr_19352_20587 = state_19318__$1;
(statearr_19352_20587[(2)] = null);

(statearr_19352_20587[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (22))){
var state_19318__$1 = state_19318;
var statearr_19353_20589 = state_19318__$1;
(statearr_19353_20589[(2)] = null);

(statearr_19353_20589[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (6))){
var inst_19246 = (state_19318[(13)]);
var inst_19257 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_19246) : f.call(null, inst_19246));
var inst_19258 = cljs.core.seq(inst_19257);
var inst_19265 = inst_19258;
var inst_19266 = null;
var inst_19267 = (0);
var inst_19268 = (0);
var state_19318__$1 = (function (){var statearr_19355 = state_19318;
(statearr_19355[(8)] = inst_19268);

(statearr_19355[(9)] = inst_19267);

(statearr_19355[(10)] = inst_19266);

(statearr_19355[(12)] = inst_19265);

return statearr_19355;
})();
var statearr_19358_20591 = state_19318__$1;
(statearr_19358_20591[(2)] = null);

(statearr_19358_20591[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (17))){
var inst_19282 = (state_19318[(7)]);
var inst_19287 = cljs.core.chunk_first(inst_19282);
var inst_19288 = cljs.core.chunk_rest(inst_19282);
var inst_19289 = cljs.core.count(inst_19287);
var inst_19265 = inst_19288;
var inst_19266 = inst_19287;
var inst_19267 = inst_19289;
var inst_19268 = (0);
var state_19318__$1 = (function (){var statearr_19366 = state_19318;
(statearr_19366[(8)] = inst_19268);

(statearr_19366[(9)] = inst_19267);

(statearr_19366[(10)] = inst_19266);

(statearr_19366[(12)] = inst_19265);

return statearr_19366;
})();
var statearr_19367_20594 = state_19318__$1;
(statearr_19367_20594[(2)] = null);

(statearr_19367_20594[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (3))){
var inst_19315 = (state_19318[(2)]);
var state_19318__$1 = state_19318;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19318__$1,inst_19315);
} else {
if((state_val_19319 === (12))){
var inst_19303 = (state_19318[(2)]);
var state_19318__$1 = state_19318;
var statearr_19369_20597 = state_19318__$1;
(statearr_19369_20597[(2)] = inst_19303);

(statearr_19369_20597[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (2))){
var state_19318__$1 = state_19318;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19318__$1,(4),in$);
} else {
if((state_val_19319 === (23))){
var inst_19311 = (state_19318[(2)]);
var state_19318__$1 = state_19318;
var statearr_19370_20598 = state_19318__$1;
(statearr_19370_20598[(2)] = inst_19311);

(statearr_19370_20598[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (19))){
var inst_19298 = (state_19318[(2)]);
var state_19318__$1 = state_19318;
var statearr_19371_20599 = state_19318__$1;
(statearr_19371_20599[(2)] = inst_19298);

(statearr_19371_20599[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (11))){
var inst_19282 = (state_19318[(7)]);
var inst_19265 = (state_19318[(12)]);
var inst_19282__$1 = cljs.core.seq(inst_19265);
var state_19318__$1 = (function (){var statearr_19373 = state_19318;
(statearr_19373[(7)] = inst_19282__$1);

return statearr_19373;
})();
if(inst_19282__$1){
var statearr_19374_20601 = state_19318__$1;
(statearr_19374_20601[(1)] = (14));

} else {
var statearr_19376_20602 = state_19318__$1;
(statearr_19376_20602[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (9))){
var inst_19305 = (state_19318[(2)]);
var inst_19306 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_19318__$1 = (function (){var statearr_19387 = state_19318;
(statearr_19387[(15)] = inst_19305);

return statearr_19387;
})();
if(cljs.core.truth_(inst_19306)){
var statearr_19388_20604 = state_19318__$1;
(statearr_19388_20604[(1)] = (21));

} else {
var statearr_19395_20607 = state_19318__$1;
(statearr_19395_20607[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (5))){
var inst_19251 = cljs.core.async.close_BANG_(out);
var state_19318__$1 = state_19318;
var statearr_19397_20608 = state_19318__$1;
(statearr_19397_20608[(2)] = inst_19251);

(statearr_19397_20608[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (14))){
var inst_19282 = (state_19318[(7)]);
var inst_19285 = cljs.core.chunked_seq_QMARK_(inst_19282);
var state_19318__$1 = state_19318;
if(inst_19285){
var statearr_19399_20611 = state_19318__$1;
(statearr_19399_20611[(1)] = (17));

} else {
var statearr_19402_20612 = state_19318__$1;
(statearr_19402_20612[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (16))){
var inst_19301 = (state_19318[(2)]);
var state_19318__$1 = state_19318;
var statearr_19404_20614 = state_19318__$1;
(statearr_19404_20614[(2)] = inst_19301);

(statearr_19404_20614[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19319 === (10))){
var inst_19268 = (state_19318[(8)]);
var inst_19266 = (state_19318[(10)]);
var inst_19274 = cljs.core._nth(inst_19266,inst_19268);
var state_19318__$1 = state_19318;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19318__$1,(13),out,inst_19274);
} else {
if((state_val_19319 === (18))){
var inst_19282 = (state_19318[(7)]);
var inst_19292 = cljs.core.first(inst_19282);
var state_19318__$1 = state_19318;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19318__$1,(20),out,inst_19292);
} else {
if((state_val_19319 === (8))){
var inst_19268 = (state_19318[(8)]);
var inst_19267 = (state_19318[(9)]);
var inst_19271 = (inst_19268 < inst_19267);
var inst_19272 = inst_19271;
var state_19318__$1 = state_19318;
if(cljs.core.truth_(inst_19272)){
var statearr_19408_20625 = state_19318__$1;
(statearr_19408_20625[(1)] = (10));

} else {
var statearr_19411_20626 = state_19318__$1;
(statearr_19411_20626[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__14533__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__14533__auto____0 = (function (){
var statearr_19413 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19413[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__14533__auto__);

(statearr_19413[(1)] = (1));

return statearr_19413;
});
var cljs$core$async$mapcat_STAR__$_state_machine__14533__auto____1 = (function (state_19318){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_19318);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e19420){var ex__14536__auto__ = e19420;
var statearr_19427_20630 = state_19318;
(statearr_19427_20630[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_19318[(4)]))){
var statearr_19430_20631 = state_19318;
(statearr_19430_20631[(1)] = cljs.core.first((state_19318[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20636 = state_19318;
state_19318 = G__20636;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__14533__auto__ = function(state_19318){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__14533__auto____1.call(this,state_19318);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__14533__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__14533__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_19434 = f__16079__auto__();
(statearr_19434[(6)] = c__16078__auto__);

return statearr_19434;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));

return c__16078__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__19445 = arguments.length;
switch (G__19445) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__19462 = arguments.length;
switch (G__19462) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__19481 = arguments.length;
switch (G__19481) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__16078__auto___20642 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_19522){
var state_val_19524 = (state_19522[(1)]);
if((state_val_19524 === (7))){
var inst_19515 = (state_19522[(2)]);
var state_19522__$1 = state_19522;
var statearr_19532_20645 = state_19522__$1;
(statearr_19532_20645[(2)] = inst_19515);

(statearr_19532_20645[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19524 === (1))){
var inst_19486 = null;
var state_19522__$1 = (function (){var statearr_19536 = state_19522;
(statearr_19536[(7)] = inst_19486);

return statearr_19536;
})();
var statearr_19539_20646 = state_19522__$1;
(statearr_19539_20646[(2)] = null);

(statearr_19539_20646[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19524 === (4))){
var inst_19493 = (state_19522[(8)]);
var inst_19493__$1 = (state_19522[(2)]);
var inst_19494 = (inst_19493__$1 == null);
var inst_19495 = cljs.core.not(inst_19494);
var state_19522__$1 = (function (){var statearr_19543 = state_19522;
(statearr_19543[(8)] = inst_19493__$1);

return statearr_19543;
})();
if(inst_19495){
var statearr_19548_20647 = state_19522__$1;
(statearr_19548_20647[(1)] = (5));

} else {
var statearr_19549_20648 = state_19522__$1;
(statearr_19549_20648[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19524 === (6))){
var state_19522__$1 = state_19522;
var statearr_19550_20649 = state_19522__$1;
(statearr_19550_20649[(2)] = null);

(statearr_19550_20649[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19524 === (3))){
var inst_19517 = (state_19522[(2)]);
var inst_19518 = cljs.core.async.close_BANG_(out);
var state_19522__$1 = (function (){var statearr_19555 = state_19522;
(statearr_19555[(9)] = inst_19517);

return statearr_19555;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_19522__$1,inst_19518);
} else {
if((state_val_19524 === (2))){
var state_19522__$1 = state_19522;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19522__$1,(4),ch);
} else {
if((state_val_19524 === (11))){
var inst_19493 = (state_19522[(8)]);
var inst_19509 = (state_19522[(2)]);
var inst_19486 = inst_19493;
var state_19522__$1 = (function (){var statearr_19558 = state_19522;
(statearr_19558[(10)] = inst_19509);

(statearr_19558[(7)] = inst_19486);

return statearr_19558;
})();
var statearr_19559_20652 = state_19522__$1;
(statearr_19559_20652[(2)] = null);

(statearr_19559_20652[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19524 === (9))){
var inst_19493 = (state_19522[(8)]);
var state_19522__$1 = state_19522;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19522__$1,(11),out,inst_19493);
} else {
if((state_val_19524 === (5))){
var inst_19486 = (state_19522[(7)]);
var inst_19493 = (state_19522[(8)]);
var inst_19504 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_19493,inst_19486);
var state_19522__$1 = state_19522;
if(inst_19504){
var statearr_19562_20654 = state_19522__$1;
(statearr_19562_20654[(1)] = (8));

} else {
var statearr_19563_20655 = state_19522__$1;
(statearr_19563_20655[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19524 === (10))){
var inst_19512 = (state_19522[(2)]);
var state_19522__$1 = state_19522;
var statearr_19568_20657 = state_19522__$1;
(statearr_19568_20657[(2)] = inst_19512);

(statearr_19568_20657[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19524 === (8))){
var inst_19486 = (state_19522[(7)]);
var tmp19560 = inst_19486;
var inst_19486__$1 = tmp19560;
var state_19522__$1 = (function (){var statearr_19569 = state_19522;
(statearr_19569[(7)] = inst_19486__$1);

return statearr_19569;
})();
var statearr_19570_20660 = state_19522__$1;
(statearr_19570_20660[(2)] = null);

(statearr_19570_20660[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14533__auto__ = null;
var cljs$core$async$state_machine__14533__auto____0 = (function (){
var statearr_19572 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_19572[(0)] = cljs$core$async$state_machine__14533__auto__);

(statearr_19572[(1)] = (1));

return statearr_19572;
});
var cljs$core$async$state_machine__14533__auto____1 = (function (state_19522){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_19522);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e19573){var ex__14536__auto__ = e19573;
var statearr_19574_20661 = state_19522;
(statearr_19574_20661[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_19522[(4)]))){
var statearr_19575_20662 = state_19522;
(statearr_19575_20662[(1)] = cljs.core.first((state_19522[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20663 = state_19522;
state_19522 = G__20663;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$state_machine__14533__auto__ = function(state_19522){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14533__auto____1.call(this,state_19522);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14533__auto____0;
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14533__auto____1;
return cljs$core$async$state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_19576 = f__16079__auto__();
(statearr_19576[(6)] = c__16078__auto___20642);

return statearr_19576;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__19585 = arguments.length;
switch (G__19585) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__16078__auto___20666 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_19633){
var state_val_19634 = (state_19633[(1)]);
if((state_val_19634 === (7))){
var inst_19629 = (state_19633[(2)]);
var state_19633__$1 = state_19633;
var statearr_19639_20667 = state_19633__$1;
(statearr_19639_20667[(2)] = inst_19629);

(statearr_19639_20667[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19634 === (1))){
var inst_19592 = (new Array(n));
var inst_19593 = inst_19592;
var inst_19594 = (0);
var state_19633__$1 = (function (){var statearr_19640 = state_19633;
(statearr_19640[(7)] = inst_19594);

(statearr_19640[(8)] = inst_19593);

return statearr_19640;
})();
var statearr_19641_20672 = state_19633__$1;
(statearr_19641_20672[(2)] = null);

(statearr_19641_20672[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19634 === (4))){
var inst_19597 = (state_19633[(9)]);
var inst_19597__$1 = (state_19633[(2)]);
var inst_19599 = (inst_19597__$1 == null);
var inst_19600 = cljs.core.not(inst_19599);
var state_19633__$1 = (function (){var statearr_19642 = state_19633;
(statearr_19642[(9)] = inst_19597__$1);

return statearr_19642;
})();
if(inst_19600){
var statearr_19645_20677 = state_19633__$1;
(statearr_19645_20677[(1)] = (5));

} else {
var statearr_19647_20679 = state_19633__$1;
(statearr_19647_20679[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19634 === (15))){
var inst_19620 = (state_19633[(2)]);
var state_19633__$1 = state_19633;
var statearr_19649_20680 = state_19633__$1;
(statearr_19649_20680[(2)] = inst_19620);

(statearr_19649_20680[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19634 === (13))){
var state_19633__$1 = state_19633;
var statearr_19652_20685 = state_19633__$1;
(statearr_19652_20685[(2)] = null);

(statearr_19652_20685[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19634 === (6))){
var inst_19594 = (state_19633[(7)]);
var inst_19616 = (inst_19594 > (0));
var state_19633__$1 = state_19633;
if(cljs.core.truth_(inst_19616)){
var statearr_19653_20695 = state_19633__$1;
(statearr_19653_20695[(1)] = (12));

} else {
var statearr_19656_20697 = state_19633__$1;
(statearr_19656_20697[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19634 === (3))){
var inst_19631 = (state_19633[(2)]);
var state_19633__$1 = state_19633;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19633__$1,inst_19631);
} else {
if((state_val_19634 === (12))){
var inst_19593 = (state_19633[(8)]);
var inst_19618 = cljs.core.vec(inst_19593);
var state_19633__$1 = state_19633;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19633__$1,(15),out,inst_19618);
} else {
if((state_val_19634 === (2))){
var state_19633__$1 = state_19633;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19633__$1,(4),ch);
} else {
if((state_val_19634 === (11))){
var inst_19610 = (state_19633[(2)]);
var inst_19611 = (new Array(n));
var inst_19593 = inst_19611;
var inst_19594 = (0);
var state_19633__$1 = (function (){var statearr_19664 = state_19633;
(statearr_19664[(10)] = inst_19610);

(statearr_19664[(7)] = inst_19594);

(statearr_19664[(8)] = inst_19593);

return statearr_19664;
})();
var statearr_19667_20702 = state_19633__$1;
(statearr_19667_20702[(2)] = null);

(statearr_19667_20702[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19634 === (9))){
var inst_19593 = (state_19633[(8)]);
var inst_19608 = cljs.core.vec(inst_19593);
var state_19633__$1 = state_19633;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19633__$1,(11),out,inst_19608);
} else {
if((state_val_19634 === (5))){
var inst_19603 = (state_19633[(11)]);
var inst_19597 = (state_19633[(9)]);
var inst_19594 = (state_19633[(7)]);
var inst_19593 = (state_19633[(8)]);
var inst_19602 = (inst_19593[inst_19594] = inst_19597);
var inst_19603__$1 = (inst_19594 + (1));
var inst_19604 = (inst_19603__$1 < n);
var state_19633__$1 = (function (){var statearr_19672 = state_19633;
(statearr_19672[(11)] = inst_19603__$1);

(statearr_19672[(12)] = inst_19602);

return statearr_19672;
})();
if(cljs.core.truth_(inst_19604)){
var statearr_19677_20703 = state_19633__$1;
(statearr_19677_20703[(1)] = (8));

} else {
var statearr_19678_20704 = state_19633__$1;
(statearr_19678_20704[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19634 === (14))){
var inst_19623 = (state_19633[(2)]);
var inst_19627 = cljs.core.async.close_BANG_(out);
var state_19633__$1 = (function (){var statearr_19687 = state_19633;
(statearr_19687[(13)] = inst_19623);

return statearr_19687;
})();
var statearr_19688_20706 = state_19633__$1;
(statearr_19688_20706[(2)] = inst_19627);

(statearr_19688_20706[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19634 === (10))){
var inst_19614 = (state_19633[(2)]);
var state_19633__$1 = state_19633;
var statearr_19692_20707 = state_19633__$1;
(statearr_19692_20707[(2)] = inst_19614);

(statearr_19692_20707[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19634 === (8))){
var inst_19603 = (state_19633[(11)]);
var inst_19593 = (state_19633[(8)]);
var tmp19681 = inst_19593;
var inst_19593__$1 = tmp19681;
var inst_19594 = inst_19603;
var state_19633__$1 = (function (){var statearr_19693 = state_19633;
(statearr_19693[(7)] = inst_19594);

(statearr_19693[(8)] = inst_19593__$1);

return statearr_19693;
})();
var statearr_19694_20708 = state_19633__$1;
(statearr_19694_20708[(2)] = null);

(statearr_19694_20708[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14533__auto__ = null;
var cljs$core$async$state_machine__14533__auto____0 = (function (){
var statearr_19695 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19695[(0)] = cljs$core$async$state_machine__14533__auto__);

(statearr_19695[(1)] = (1));

return statearr_19695;
});
var cljs$core$async$state_machine__14533__auto____1 = (function (state_19633){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_19633);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e19701){var ex__14536__auto__ = e19701;
var statearr_19702_20709 = state_19633;
(statearr_19702_20709[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_19633[(4)]))){
var statearr_19703_20710 = state_19633;
(statearr_19703_20710[(1)] = cljs.core.first((state_19633[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20711 = state_19633;
state_19633 = G__20711;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$state_machine__14533__auto__ = function(state_19633){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14533__auto____1.call(this,state_19633);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14533__auto____0;
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14533__auto____1;
return cljs$core$async$state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_19708 = f__16079__auto__();
(statearr_19708[(6)] = c__16078__auto___20666);

return statearr_19708;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__19714 = arguments.length;
switch (G__19714) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__16078__auto___20715 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__16079__auto__ = (function (){var switch__14532__auto__ = (function (state_19760){
var state_val_19762 = (state_19760[(1)]);
if((state_val_19762 === (7))){
var inst_19756 = (state_19760[(2)]);
var state_19760__$1 = state_19760;
var statearr_19768_20718 = state_19760__$1;
(statearr_19768_20718[(2)] = inst_19756);

(statearr_19768_20718[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (1))){
var inst_19715 = [];
var inst_19716 = inst_19715;
var inst_19717 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_19760__$1 = (function (){var statearr_19769 = state_19760;
(statearr_19769[(7)] = inst_19717);

(statearr_19769[(8)] = inst_19716);

return statearr_19769;
})();
var statearr_19770_20719 = state_19760__$1;
(statearr_19770_20719[(2)] = null);

(statearr_19770_20719[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (4))){
var inst_19720 = (state_19760[(9)]);
var inst_19720__$1 = (state_19760[(2)]);
var inst_19722 = (inst_19720__$1 == null);
var inst_19723 = cljs.core.not(inst_19722);
var state_19760__$1 = (function (){var statearr_19771 = state_19760;
(statearr_19771[(9)] = inst_19720__$1);

return statearr_19771;
})();
if(inst_19723){
var statearr_19772_20722 = state_19760__$1;
(statearr_19772_20722[(1)] = (5));

} else {
var statearr_19773_20723 = state_19760__$1;
(statearr_19773_20723[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (15))){
var inst_19716 = (state_19760[(8)]);
var inst_19748 = cljs.core.vec(inst_19716);
var state_19760__$1 = state_19760;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19760__$1,(18),out,inst_19748);
} else {
if((state_val_19762 === (13))){
var inst_19743 = (state_19760[(2)]);
var state_19760__$1 = state_19760;
var statearr_19775_20726 = state_19760__$1;
(statearr_19775_20726[(2)] = inst_19743);

(statearr_19775_20726[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (6))){
var inst_19716 = (state_19760[(8)]);
var inst_19745 = inst_19716.length;
var inst_19746 = (inst_19745 > (0));
var state_19760__$1 = state_19760;
if(cljs.core.truth_(inst_19746)){
var statearr_19776_20729 = state_19760__$1;
(statearr_19776_20729[(1)] = (15));

} else {
var statearr_19777_20730 = state_19760__$1;
(statearr_19777_20730[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (17))){
var inst_19753 = (state_19760[(2)]);
var inst_19754 = cljs.core.async.close_BANG_(out);
var state_19760__$1 = (function (){var statearr_19782 = state_19760;
(statearr_19782[(10)] = inst_19753);

return statearr_19782;
})();
var statearr_19783_20733 = state_19760__$1;
(statearr_19783_20733[(2)] = inst_19754);

(statearr_19783_20733[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (3))){
var inst_19758 = (state_19760[(2)]);
var state_19760__$1 = state_19760;
return cljs.core.async.impl.ioc_helpers.return_chan(state_19760__$1,inst_19758);
} else {
if((state_val_19762 === (12))){
var inst_19716 = (state_19760[(8)]);
var inst_19736 = cljs.core.vec(inst_19716);
var state_19760__$1 = state_19760;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_19760__$1,(14),out,inst_19736);
} else {
if((state_val_19762 === (2))){
var state_19760__$1 = state_19760;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_19760__$1,(4),ch);
} else {
if((state_val_19762 === (11))){
var inst_19720 = (state_19760[(9)]);
var inst_19716 = (state_19760[(8)]);
var inst_19725 = (state_19760[(11)]);
var inst_19733 = inst_19716.push(inst_19720);
var tmp19784 = inst_19716;
var inst_19716__$1 = tmp19784;
var inst_19717 = inst_19725;
var state_19760__$1 = (function (){var statearr_19787 = state_19760;
(statearr_19787[(12)] = inst_19733);

(statearr_19787[(7)] = inst_19717);

(statearr_19787[(8)] = inst_19716__$1);

return statearr_19787;
})();
var statearr_19788_20735 = state_19760__$1;
(statearr_19788_20735[(2)] = null);

(statearr_19788_20735[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (9))){
var inst_19717 = (state_19760[(7)]);
var inst_19729 = cljs.core.keyword_identical_QMARK_(inst_19717,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_19760__$1 = state_19760;
var statearr_19790_20736 = state_19760__$1;
(statearr_19790_20736[(2)] = inst_19729);

(statearr_19790_20736[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (5))){
var inst_19726 = (state_19760[(13)]);
var inst_19720 = (state_19760[(9)]);
var inst_19717 = (state_19760[(7)]);
var inst_19725 = (state_19760[(11)]);
var inst_19725__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_19720) : f.call(null, inst_19720));
var inst_19726__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_19725__$1,inst_19717);
var state_19760__$1 = (function (){var statearr_19792 = state_19760;
(statearr_19792[(13)] = inst_19726__$1);

(statearr_19792[(11)] = inst_19725__$1);

return statearr_19792;
})();
if(inst_19726__$1){
var statearr_19794_20737 = state_19760__$1;
(statearr_19794_20737[(1)] = (8));

} else {
var statearr_19795_20738 = state_19760__$1;
(statearr_19795_20738[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (14))){
var inst_19720 = (state_19760[(9)]);
var inst_19725 = (state_19760[(11)]);
var inst_19738 = (state_19760[(2)]);
var inst_19739 = [];
var inst_19740 = inst_19739.push(inst_19720);
var inst_19716 = inst_19739;
var inst_19717 = inst_19725;
var state_19760__$1 = (function (){var statearr_19796 = state_19760;
(statearr_19796[(14)] = inst_19740);

(statearr_19796[(7)] = inst_19717);

(statearr_19796[(8)] = inst_19716);

(statearr_19796[(15)] = inst_19738);

return statearr_19796;
})();
var statearr_19797_20739 = state_19760__$1;
(statearr_19797_20739[(2)] = null);

(statearr_19797_20739[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (16))){
var state_19760__$1 = state_19760;
var statearr_19800_20740 = state_19760__$1;
(statearr_19800_20740[(2)] = null);

(statearr_19800_20740[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (10))){
var inst_19731 = (state_19760[(2)]);
var state_19760__$1 = state_19760;
if(cljs.core.truth_(inst_19731)){
var statearr_19801_20741 = state_19760__$1;
(statearr_19801_20741[(1)] = (11));

} else {
var statearr_19802_20743 = state_19760__$1;
(statearr_19802_20743[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (18))){
var inst_19750 = (state_19760[(2)]);
var state_19760__$1 = state_19760;
var statearr_19804_20745 = state_19760__$1;
(statearr_19804_20745[(2)] = inst_19750);

(statearr_19804_20745[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_19762 === (8))){
var inst_19726 = (state_19760[(13)]);
var state_19760__$1 = state_19760;
var statearr_19805_20746 = state_19760__$1;
(statearr_19805_20746[(2)] = inst_19726);

(statearr_19805_20746[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__14533__auto__ = null;
var cljs$core$async$state_machine__14533__auto____0 = (function (){
var statearr_19816 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_19816[(0)] = cljs$core$async$state_machine__14533__auto__);

(statearr_19816[(1)] = (1));

return statearr_19816;
});
var cljs$core$async$state_machine__14533__auto____1 = (function (state_19760){
while(true){
var ret_value__14534__auto__ = (function (){try{while(true){
var result__14535__auto__ = switch__14532__auto__(state_19760);
if(cljs.core.keyword_identical_QMARK_(result__14535__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__14535__auto__;
}
break;
}
}catch (e19821){var ex__14536__auto__ = e19821;
var statearr_19822_20750 = state_19760;
(statearr_19822_20750[(2)] = ex__14536__auto__);


if(cljs.core.seq((state_19760[(4)]))){
var statearr_19824_20751 = state_19760;
(statearr_19824_20751[(1)] = cljs.core.first((state_19760[(4)])));

} else {
throw ex__14536__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__14534__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__20754 = state_19760;
state_19760 = G__20754;
continue;
} else {
return ret_value__14534__auto__;
}
break;
}
});
cljs$core$async$state_machine__14533__auto__ = function(state_19760){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__14533__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__14533__auto____1.call(this,state_19760);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__14533__auto____0;
cljs$core$async$state_machine__14533__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__14533__auto____1;
return cljs$core$async$state_machine__14533__auto__;
})()
})();
var state__16080__auto__ = (function (){var statearr_19825 = f__16079__auto__();
(statearr_19825[(6)] = c__16078__auto___20715);

return statearr_19825;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__16080__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
