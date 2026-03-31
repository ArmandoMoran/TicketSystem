goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_16572 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null, this$));
} else {
var m__5349__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null, this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_16572(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_16576 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null, this$));
} else {
var m__5349__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null, this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_16576(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__15247 = coll;
var G__15248 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__15247,G__15248) : shadow.dom.lazy_native_coll_seq.call(null, G__15247,G__15248));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5002__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null, );
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__15292 = arguments.length;
switch (G__15292) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__15295 = arguments.length;
switch (G__15295) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__15310 = arguments.length;
switch (G__15310) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__15322 = arguments.length;
switch (G__15322) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__15337 = arguments.length;
switch (G__15337) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__15358 = arguments.length;
switch (G__15358) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
}));
}catch (e15385){if((e15385 instanceof Object)){
var e = e15385;
return console.log("didnt support attachEvent",el,e);
} else {
throw e15385;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__15391 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__15393 = null;
var count__15395 = (0);
var i__15396 = (0);
while(true){
if((i__15396 < count__15395)){
var el = chunk__15393.cljs$core$IIndexed$_nth$arity$2(null, i__15396);
var handler_16610__$1 = ((function (seq__15391,chunk__15393,count__15395,i__15396,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});})(seq__15391,chunk__15393,count__15395,i__15396,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_16610__$1);


var G__16613 = seq__15391;
var G__16614 = chunk__15393;
var G__16615 = count__15395;
var G__16616 = (i__15396 + (1));
seq__15391 = G__16613;
chunk__15393 = G__16614;
count__15395 = G__16615;
i__15396 = G__16616;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15391);
if(temp__5804__auto__){
var seq__15391__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15391__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__15391__$1);
var G__16618 = cljs.core.chunk_rest(seq__15391__$1);
var G__16619 = c__5525__auto__;
var G__16620 = cljs.core.count(c__5525__auto__);
var G__16621 = (0);
seq__15391 = G__16618;
chunk__15393 = G__16619;
count__15395 = G__16620;
i__15396 = G__16621;
continue;
} else {
var el = cljs.core.first(seq__15391__$1);
var handler_16622__$1 = ((function (seq__15391,chunk__15393,count__15395,i__15396,el,seq__15391__$1,temp__5804__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});})(seq__15391,chunk__15393,count__15395,i__15396,el,seq__15391__$1,temp__5804__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_16622__$1);


var G__16629 = cljs.core.next(seq__15391__$1);
var G__16630 = null;
var G__16631 = (0);
var G__16632 = (0);
seq__15391 = G__16629;
chunk__15393 = G__16630;
count__15395 = G__16631;
i__15396 = G__16632;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__15440 = arguments.length;
switch (G__15440) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null, e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__15470 = cljs.core.seq(events);
var chunk__15471 = null;
var count__15472 = (0);
var i__15473 = (0);
while(true){
if((i__15473 < count__15472)){
var vec__15500 = chunk__15471.cljs$core$IIndexed$_nth$arity$2(null, i__15473);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15500,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15500,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__16639 = seq__15470;
var G__16640 = chunk__15471;
var G__16641 = count__15472;
var G__16642 = (i__15473 + (1));
seq__15470 = G__16639;
chunk__15471 = G__16640;
count__15472 = G__16641;
i__15473 = G__16642;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15470);
if(temp__5804__auto__){
var seq__15470__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15470__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__15470__$1);
var G__16644 = cljs.core.chunk_rest(seq__15470__$1);
var G__16645 = c__5525__auto__;
var G__16646 = cljs.core.count(c__5525__auto__);
var G__16647 = (0);
seq__15470 = G__16644;
chunk__15471 = G__16645;
count__15472 = G__16646;
i__15473 = G__16647;
continue;
} else {
var vec__15504 = cljs.core.first(seq__15470__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15504,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15504,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__16651 = cljs.core.next(seq__15470__$1);
var G__16652 = null;
var G__16653 = (0);
var G__16654 = (0);
seq__15470 = G__16651;
chunk__15471 = G__16652;
count__15472 = G__16653;
i__15473 = G__16654;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__15511 = cljs.core.seq(styles);
var chunk__15512 = null;
var count__15513 = (0);
var i__15514 = (0);
while(true){
if((i__15514 < count__15513)){
var vec__15527 = chunk__15512.cljs$core$IIndexed$_nth$arity$2(null, i__15514);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15527,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15527,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__16656 = seq__15511;
var G__16657 = chunk__15512;
var G__16658 = count__15513;
var G__16659 = (i__15514 + (1));
seq__15511 = G__16656;
chunk__15512 = G__16657;
count__15513 = G__16658;
i__15514 = G__16659;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15511);
if(temp__5804__auto__){
var seq__15511__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15511__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__15511__$1);
var G__16661 = cljs.core.chunk_rest(seq__15511__$1);
var G__16662 = c__5525__auto__;
var G__16663 = cljs.core.count(c__5525__auto__);
var G__16664 = (0);
seq__15511 = G__16661;
chunk__15512 = G__16662;
count__15513 = G__16663;
i__15514 = G__16664;
continue;
} else {
var vec__15544 = cljs.core.first(seq__15511__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15544,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15544,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__16667 = cljs.core.next(seq__15511__$1);
var G__16668 = null;
var G__16669 = (0);
var G__16670 = (0);
seq__15511 = G__16667;
chunk__15512 = G__16668;
count__15513 = G__16669;
i__15514 = G__16670;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__15552_16671 = key;
var G__15552_16672__$1 = (((G__15552_16671 instanceof cljs.core.Keyword))?G__15552_16671.fqn:null);
switch (G__15552_16672__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_16684 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5002__auto__ = goog.string.startsWith(ks_16684,"data-");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return goog.string.startsWith(ks_16684,"aria-");
}
})())){
el.setAttribute(ks_16684,value);
} else {
(el[ks_16684] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__15607){
var map__15612 = p__15607;
var map__15612__$1 = cljs.core.__destructure_map(map__15612);
var props = map__15612__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__15612__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__15622 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15622,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15622,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15622,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__15640 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__15640,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__15640;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__15649 = arguments.length;
switch (G__15649) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__15661){
var vec__15663 = p__15661;
var seq__15664 = cljs.core.seq(vec__15663);
var first__15665 = cljs.core.first(seq__15664);
var seq__15664__$1 = cljs.core.next(seq__15664);
var nn = first__15665;
var first__15665__$1 = cljs.core.first(seq__15664__$1);
var seq__15664__$2 = cljs.core.next(seq__15664__$1);
var np = first__15665__$1;
var nc = seq__15664__$2;
var node = vec__15663;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__15679 = nn;
var G__15680 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__15679,G__15680) : create_fn.call(null, G__15679,G__15680));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null, nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__15681 = nn;
var G__15682 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__15681,G__15682) : create_fn.call(null, G__15681,G__15682));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__15706 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15706,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__15706,(1),null);
var seq__15718_16701 = cljs.core.seq(node_children);
var chunk__15719_16702 = null;
var count__15720_16703 = (0);
var i__15721_16704 = (0);
while(true){
if((i__15721_16704 < count__15720_16703)){
var child_struct_16706 = chunk__15719_16702.cljs$core$IIndexed$_nth$arity$2(null, i__15721_16704);
var children_16707 = shadow.dom.dom_node(child_struct_16706);
if(cljs.core.seq_QMARK_(children_16707)){
var seq__15795_16708 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_16707));
var chunk__15797_16709 = null;
var count__15798_16710 = (0);
var i__15799_16711 = (0);
while(true){
if((i__15799_16711 < count__15798_16710)){
var child_16713 = chunk__15797_16709.cljs$core$IIndexed$_nth$arity$2(null, i__15799_16711);
if(cljs.core.truth_(child_16713)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_16713);


var G__16714 = seq__15795_16708;
var G__16715 = chunk__15797_16709;
var G__16716 = count__15798_16710;
var G__16717 = (i__15799_16711 + (1));
seq__15795_16708 = G__16714;
chunk__15797_16709 = G__16715;
count__15798_16710 = G__16716;
i__15799_16711 = G__16717;
continue;
} else {
var G__16718 = seq__15795_16708;
var G__16719 = chunk__15797_16709;
var G__16720 = count__15798_16710;
var G__16721 = (i__15799_16711 + (1));
seq__15795_16708 = G__16718;
chunk__15797_16709 = G__16719;
count__15798_16710 = G__16720;
i__15799_16711 = G__16721;
continue;
}
} else {
var temp__5804__auto___16722 = cljs.core.seq(seq__15795_16708);
if(temp__5804__auto___16722){
var seq__15795_16723__$1 = temp__5804__auto___16722;
if(cljs.core.chunked_seq_QMARK_(seq__15795_16723__$1)){
var c__5525__auto___16724 = cljs.core.chunk_first(seq__15795_16723__$1);
var G__16725 = cljs.core.chunk_rest(seq__15795_16723__$1);
var G__16726 = c__5525__auto___16724;
var G__16727 = cljs.core.count(c__5525__auto___16724);
var G__16728 = (0);
seq__15795_16708 = G__16725;
chunk__15797_16709 = G__16726;
count__15798_16710 = G__16727;
i__15799_16711 = G__16728;
continue;
} else {
var child_16729 = cljs.core.first(seq__15795_16723__$1);
if(cljs.core.truth_(child_16729)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_16729);


var G__16735 = cljs.core.next(seq__15795_16723__$1);
var G__16736 = null;
var G__16737 = (0);
var G__16738 = (0);
seq__15795_16708 = G__16735;
chunk__15797_16709 = G__16736;
count__15798_16710 = G__16737;
i__15799_16711 = G__16738;
continue;
} else {
var G__16740 = cljs.core.next(seq__15795_16723__$1);
var G__16741 = null;
var G__16742 = (0);
var G__16743 = (0);
seq__15795_16708 = G__16740;
chunk__15797_16709 = G__16741;
count__15798_16710 = G__16742;
i__15799_16711 = G__16743;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_16707);
}


var G__16744 = seq__15718_16701;
var G__16745 = chunk__15719_16702;
var G__16746 = count__15720_16703;
var G__16747 = (i__15721_16704 + (1));
seq__15718_16701 = G__16744;
chunk__15719_16702 = G__16745;
count__15720_16703 = G__16746;
i__15721_16704 = G__16747;
continue;
} else {
var temp__5804__auto___16748 = cljs.core.seq(seq__15718_16701);
if(temp__5804__auto___16748){
var seq__15718_16749__$1 = temp__5804__auto___16748;
if(cljs.core.chunked_seq_QMARK_(seq__15718_16749__$1)){
var c__5525__auto___16750 = cljs.core.chunk_first(seq__15718_16749__$1);
var G__16751 = cljs.core.chunk_rest(seq__15718_16749__$1);
var G__16752 = c__5525__auto___16750;
var G__16753 = cljs.core.count(c__5525__auto___16750);
var G__16754 = (0);
seq__15718_16701 = G__16751;
chunk__15719_16702 = G__16752;
count__15720_16703 = G__16753;
i__15721_16704 = G__16754;
continue;
} else {
var child_struct_16756 = cljs.core.first(seq__15718_16749__$1);
var children_16757 = shadow.dom.dom_node(child_struct_16756);
if(cljs.core.seq_QMARK_(children_16757)){
var seq__15805_16758 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_16757));
var chunk__15807_16759 = null;
var count__15808_16760 = (0);
var i__15809_16761 = (0);
while(true){
if((i__15809_16761 < count__15808_16760)){
var child_16767 = chunk__15807_16759.cljs$core$IIndexed$_nth$arity$2(null, i__15809_16761);
if(cljs.core.truth_(child_16767)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_16767);


var G__16768 = seq__15805_16758;
var G__16769 = chunk__15807_16759;
var G__16770 = count__15808_16760;
var G__16771 = (i__15809_16761 + (1));
seq__15805_16758 = G__16768;
chunk__15807_16759 = G__16769;
count__15808_16760 = G__16770;
i__15809_16761 = G__16771;
continue;
} else {
var G__16773 = seq__15805_16758;
var G__16774 = chunk__15807_16759;
var G__16775 = count__15808_16760;
var G__16776 = (i__15809_16761 + (1));
seq__15805_16758 = G__16773;
chunk__15807_16759 = G__16774;
count__15808_16760 = G__16775;
i__15809_16761 = G__16776;
continue;
}
} else {
var temp__5804__auto___16777__$1 = cljs.core.seq(seq__15805_16758);
if(temp__5804__auto___16777__$1){
var seq__15805_16778__$1 = temp__5804__auto___16777__$1;
if(cljs.core.chunked_seq_QMARK_(seq__15805_16778__$1)){
var c__5525__auto___16780 = cljs.core.chunk_first(seq__15805_16778__$1);
var G__16781 = cljs.core.chunk_rest(seq__15805_16778__$1);
var G__16782 = c__5525__auto___16780;
var G__16783 = cljs.core.count(c__5525__auto___16780);
var G__16784 = (0);
seq__15805_16758 = G__16781;
chunk__15807_16759 = G__16782;
count__15808_16760 = G__16783;
i__15809_16761 = G__16784;
continue;
} else {
var child_16785 = cljs.core.first(seq__15805_16778__$1);
if(cljs.core.truth_(child_16785)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_16785);


var G__16786 = cljs.core.next(seq__15805_16778__$1);
var G__16787 = null;
var G__16788 = (0);
var G__16789 = (0);
seq__15805_16758 = G__16786;
chunk__15807_16759 = G__16787;
count__15808_16760 = G__16788;
i__15809_16761 = G__16789;
continue;
} else {
var G__16790 = cljs.core.next(seq__15805_16778__$1);
var G__16791 = null;
var G__16792 = (0);
var G__16793 = (0);
seq__15805_16758 = G__16790;
chunk__15807_16759 = G__16791;
count__15808_16760 = G__16792;
i__15809_16761 = G__16793;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_16757);
}


var G__16795 = cljs.core.next(seq__15718_16749__$1);
var G__16796 = null;
var G__16797 = (0);
var G__16798 = (0);
seq__15718_16701 = G__16795;
chunk__15719_16702 = G__16796;
count__15720_16703 = G__16797;
i__15721_16704 = G__16798;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__15836 = cljs.core.seq(node);
var chunk__15837 = null;
var count__15838 = (0);
var i__15839 = (0);
while(true){
if((i__15839 < count__15838)){
var n = chunk__15837.cljs$core$IIndexed$_nth$arity$2(null, i__15839);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null, n));


var G__16803 = seq__15836;
var G__16804 = chunk__15837;
var G__16805 = count__15838;
var G__16806 = (i__15839 + (1));
seq__15836 = G__16803;
chunk__15837 = G__16804;
count__15838 = G__16805;
i__15839 = G__16806;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__15836);
if(temp__5804__auto__){
var seq__15836__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__15836__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__15836__$1);
var G__16810 = cljs.core.chunk_rest(seq__15836__$1);
var G__16811 = c__5525__auto__;
var G__16812 = cljs.core.count(c__5525__auto__);
var G__16813 = (0);
seq__15836 = G__16810;
chunk__15837 = G__16811;
count__15838 = G__16812;
i__15839 = G__16813;
continue;
} else {
var n = cljs.core.first(seq__15836__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null, n));


var G__16817 = cljs.core.next(seq__15836__$1);
var G__16818 = null;
var G__16819 = (0);
var G__16820 = (0);
seq__15836 = G__16817;
chunk__15837 = G__16818;
count__15838 = G__16819;
i__15839 = G__16820;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__15848 = arguments.length;
switch (G__15848) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__15856 = arguments.length;
switch (G__15856) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__15898 = arguments.length;
switch (G__15898) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5002__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5732__auto__ = [];
var len__5726__auto___16845 = arguments.length;
var i__5727__auto___16846 = (0);
while(true){
if((i__5727__auto___16846 < len__5726__auto___16845)){
args__5732__auto__.push((arguments[i__5727__auto___16846]));

var G__16847 = (i__5727__auto___16846 + (1));
i__5727__auto___16846 = G__16847;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__15980_16849 = cljs.core.seq(nodes);
var chunk__15981_16850 = null;
var count__15982_16851 = (0);
var i__15983_16852 = (0);
while(true){
if((i__15983_16852 < count__15982_16851)){
var node_16853 = chunk__15981_16850.cljs$core$IIndexed$_nth$arity$2(null, i__15983_16852);
fragment.appendChild(shadow.dom._to_dom(node_16853));


var G__16855 = seq__15980_16849;
var G__16856 = chunk__15981_16850;
var G__16857 = count__15982_16851;
var G__16858 = (i__15983_16852 + (1));
seq__15980_16849 = G__16855;
chunk__15981_16850 = G__16856;
count__15982_16851 = G__16857;
i__15983_16852 = G__16858;
continue;
} else {
var temp__5804__auto___16859 = cljs.core.seq(seq__15980_16849);
if(temp__5804__auto___16859){
var seq__15980_16861__$1 = temp__5804__auto___16859;
if(cljs.core.chunked_seq_QMARK_(seq__15980_16861__$1)){
var c__5525__auto___16862 = cljs.core.chunk_first(seq__15980_16861__$1);
var G__16864 = cljs.core.chunk_rest(seq__15980_16861__$1);
var G__16865 = c__5525__auto___16862;
var G__16866 = cljs.core.count(c__5525__auto___16862);
var G__16867 = (0);
seq__15980_16849 = G__16864;
chunk__15981_16850 = G__16865;
count__15982_16851 = G__16866;
i__15983_16852 = G__16867;
continue;
} else {
var node_16868 = cljs.core.first(seq__15980_16861__$1);
fragment.appendChild(shadow.dom._to_dom(node_16868));


var G__16870 = cljs.core.next(seq__15980_16861__$1);
var G__16871 = null;
var G__16872 = (0);
var G__16873 = (0);
seq__15980_16849 = G__16870;
chunk__15981_16850 = G__16871;
count__15982_16851 = G__16872;
i__15983_16852 = G__16873;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq15959){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq15959));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__16056_16884 = cljs.core.seq(scripts);
var chunk__16057_16885 = null;
var count__16058_16886 = (0);
var i__16059_16887 = (0);
while(true){
if((i__16059_16887 < count__16058_16886)){
var vec__16075_16888 = chunk__16057_16885.cljs$core$IIndexed$_nth$arity$2(null, i__16059_16887);
var script_tag_16889 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16075_16888,(0),null);
var script_body_16890 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16075_16888,(1),null);
eval(script_body_16890);


var G__16892 = seq__16056_16884;
var G__16893 = chunk__16057_16885;
var G__16894 = count__16058_16886;
var G__16895 = (i__16059_16887 + (1));
seq__16056_16884 = G__16892;
chunk__16057_16885 = G__16893;
count__16058_16886 = G__16894;
i__16059_16887 = G__16895;
continue;
} else {
var temp__5804__auto___16899 = cljs.core.seq(seq__16056_16884);
if(temp__5804__auto___16899){
var seq__16056_16901__$1 = temp__5804__auto___16899;
if(cljs.core.chunked_seq_QMARK_(seq__16056_16901__$1)){
var c__5525__auto___16902 = cljs.core.chunk_first(seq__16056_16901__$1);
var G__16906 = cljs.core.chunk_rest(seq__16056_16901__$1);
var G__16907 = c__5525__auto___16902;
var G__16908 = cljs.core.count(c__5525__auto___16902);
var G__16909 = (0);
seq__16056_16884 = G__16906;
chunk__16057_16885 = G__16907;
count__16058_16886 = G__16908;
i__16059_16887 = G__16909;
continue;
} else {
var vec__16081_16910 = cljs.core.first(seq__16056_16901__$1);
var script_tag_16911 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16081_16910,(0),null);
var script_body_16912 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16081_16910,(1),null);
eval(script_body_16912);


var G__16913 = cljs.core.next(seq__16056_16901__$1);
var G__16914 = null;
var G__16915 = (0);
var G__16916 = (0);
seq__16056_16884 = G__16913;
chunk__16057_16885 = G__16914;
count__16058_16886 = G__16915;
i__16059_16887 = G__16916;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__16093){
var vec__16098 = p__16093;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16098,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16098,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__16108 = arguments.length;
switch (G__16108) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__16135 = cljs.core.seq(style_keys);
var chunk__16136 = null;
var count__16137 = (0);
var i__16138 = (0);
while(true){
if((i__16138 < count__16137)){
var it = chunk__16136.cljs$core$IIndexed$_nth$arity$2(null, i__16138);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__16928 = seq__16135;
var G__16929 = chunk__16136;
var G__16930 = count__16137;
var G__16931 = (i__16138 + (1));
seq__16135 = G__16928;
chunk__16136 = G__16929;
count__16137 = G__16930;
i__16138 = G__16931;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__16135);
if(temp__5804__auto__){
var seq__16135__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__16135__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__16135__$1);
var G__16936 = cljs.core.chunk_rest(seq__16135__$1);
var G__16937 = c__5525__auto__;
var G__16938 = cljs.core.count(c__5525__auto__);
var G__16939 = (0);
seq__16135 = G__16936;
chunk__16136 = G__16937;
count__16137 = G__16938;
i__16138 = G__16939;
continue;
} else {
var it = cljs.core.first(seq__16135__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__16944 = cljs.core.next(seq__16135__$1);
var G__16945 = null;
var G__16946 = (0);
var G__16947 = (0);
seq__16135 = G__16944;
chunk__16136 = G__16945;
count__16137 = G__16946;
i__16138 = G__16947;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null, k__5301__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k16155,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__16179 = k16155;
var G__16179__$1 = (((G__16179 instanceof cljs.core.Keyword))?G__16179.fqn:null);
switch (G__16179__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k16155,else__5303__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__16184){
var vec__16186 = p__16184;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16186,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16186,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null, ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__16154){
var self__ = this;
var G__16154__$1 = this;
return (new cljs.core.RecordIter((0),G__16154__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this16156,other16157){
var self__ = this;
var this16156__$1 = this;
return (((!((other16157 == null)))) && ((((this16156__$1.constructor === other16157.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this16156__$1.x,other16157.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this16156__$1.y,other16157.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this16156__$1.__extmap,other16157.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k16155){
var self__ = this;
var this__5307__auto____$1 = this;
var G__16195 = k16155;
var G__16195__$1 = (((G__16195 instanceof cljs.core.Keyword))?G__16195.fqn:null);
switch (G__16195__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k16155);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__16154){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__16200 = cljs.core.keyword_identical_QMARK_;
var expr__16201 = k__5309__auto__;
if(cljs.core.truth_((pred__16200.cljs$core$IFn$_invoke$arity$2 ? pred__16200.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__16201) : pred__16200.call(null, new cljs.core.Keyword(null,"x","x",2099068185),expr__16201)))){
return (new shadow.dom.Coordinate(G__16154,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__16200.cljs$core$IFn$_invoke$arity$2 ? pred__16200.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__16201) : pred__16200.call(null, new cljs.core.Keyword(null,"y","y",-1757859776),expr__16201)))){
return (new shadow.dom.Coordinate(self__.x,G__16154,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__16154),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__16154){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__16154,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null, cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__16166){
var extmap__5342__auto__ = (function (){var G__16212 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__16166,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__16166)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__16212);
} else {
return G__16212;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__16166),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__16166),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null, k__5301__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k16217,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__16231 = k16217;
var G__16231__$1 = (((G__16231 instanceof cljs.core.Keyword))?G__16231.fqn:null);
switch (G__16231__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k16217,else__5303__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__16234){
var vec__16235 = p__16234;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16235,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16235,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null, ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Size{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__16216){
var self__ = this;
var G__16216__$1 = this;
return (new cljs.core.RecordIter((0),G__16216__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this16218,other16219){
var self__ = this;
var this16218__$1 = this;
return (((!((other16219 == null)))) && ((((this16218__$1.constructor === other16219.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this16218__$1.w,other16219.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this16218__$1.h,other16219.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this16218__$1.__extmap,other16219.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k16217){
var self__ = this;
var this__5307__auto____$1 = this;
var G__16292 = k16217;
var G__16292__$1 = (((G__16292 instanceof cljs.core.Keyword))?G__16292.fqn:null);
switch (G__16292__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k16217);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__16216){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__16296 = cljs.core.keyword_identical_QMARK_;
var expr__16297 = k__5309__auto__;
if(cljs.core.truth_((pred__16296.cljs$core$IFn$_invoke$arity$2 ? pred__16296.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__16297) : pred__16296.call(null, new cljs.core.Keyword(null,"w","w",354169001),expr__16297)))){
return (new shadow.dom.Size(G__16216,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__16296.cljs$core$IFn$_invoke$arity$2 ? pred__16296.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__16297) : pred__16296.call(null, new cljs.core.Keyword(null,"h","h",1109658740),expr__16297)))){
return (new shadow.dom.Size(self__.w,G__16216,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__16216),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__16216){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__16216,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null, cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__16222){
var extmap__5342__auto__ = (function (){var G__16310 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__16222,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__16222)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__16310);
} else {
return G__16310;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__16222),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__16222),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5590__auto__ = opts;
var l__5591__auto__ = a__5590__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5591__auto__)){
var G__17043 = (i + (1));
var G__17044 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__17043;
ret = G__17044;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__16332){
var vec__16336 = p__16332;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16336,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16336,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__16344 = arguments.length;
switch (G__16344) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5802__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5802__auto__)){
var child = temp__5802__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__17058 = ps;
var G__17059 = (i + (1));
el__$1 = G__17058;
i = G__17059;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null, parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__16374 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16374,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16374,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16374,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__16380_17064 = cljs.core.seq(props);
var chunk__16382_17065 = null;
var count__16383_17066 = (0);
var i__16384_17067 = (0);
while(true){
if((i__16384_17067 < count__16383_17066)){
var vec__16403_17068 = chunk__16382_17065.cljs$core$IIndexed$_nth$arity$2(null, i__16384_17067);
var k_17069 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16403_17068,(0),null);
var v_17070 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16403_17068,(1),null);
el.setAttributeNS((function (){var temp__5804__auto__ = cljs.core.namespace(k_17069);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_17069),v_17070);


var G__17072 = seq__16380_17064;
var G__17073 = chunk__16382_17065;
var G__17074 = count__16383_17066;
var G__17075 = (i__16384_17067 + (1));
seq__16380_17064 = G__17072;
chunk__16382_17065 = G__17073;
count__16383_17066 = G__17074;
i__16384_17067 = G__17075;
continue;
} else {
var temp__5804__auto___17076 = cljs.core.seq(seq__16380_17064);
if(temp__5804__auto___17076){
var seq__16380_17077__$1 = temp__5804__auto___17076;
if(cljs.core.chunked_seq_QMARK_(seq__16380_17077__$1)){
var c__5525__auto___17078 = cljs.core.chunk_first(seq__16380_17077__$1);
var G__17079 = cljs.core.chunk_rest(seq__16380_17077__$1);
var G__17080 = c__5525__auto___17078;
var G__17081 = cljs.core.count(c__5525__auto___17078);
var G__17082 = (0);
seq__16380_17064 = G__17079;
chunk__16382_17065 = G__17080;
count__16383_17066 = G__17081;
i__16384_17067 = G__17082;
continue;
} else {
var vec__16420_17083 = cljs.core.first(seq__16380_17077__$1);
var k_17084 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16420_17083,(0),null);
var v_17085 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16420_17083,(1),null);
el.setAttributeNS((function (){var temp__5804__auto____$1 = cljs.core.namespace(k_17084);
if(cljs.core.truth_(temp__5804__auto____$1)){
var ns = temp__5804__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_17084),v_17085);


var G__17086 = cljs.core.next(seq__16380_17077__$1);
var G__17087 = null;
var G__17088 = (0);
var G__17089 = (0);
seq__16380_17064 = G__17086;
chunk__16382_17065 = G__17087;
count__16383_17066 = G__17088;
i__16384_17067 = G__17089;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null, );
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__16435 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16435,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__16435,(1),null);
var seq__16438_17093 = cljs.core.seq(node_children);
var chunk__16440_17094 = null;
var count__16441_17095 = (0);
var i__16442_17096 = (0);
while(true){
if((i__16442_17096 < count__16441_17095)){
var child_struct_17097 = chunk__16440_17094.cljs$core$IIndexed$_nth$arity$2(null, i__16442_17096);
if((!((child_struct_17097 == null)))){
if(typeof child_struct_17097 === 'string'){
var text_17098 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_17098),child_struct_17097].join(''));
} else {
var children_17100 = shadow.dom.svg_node(child_struct_17097);
if(cljs.core.seq_QMARK_(children_17100)){
var seq__16483_17101 = cljs.core.seq(children_17100);
var chunk__16485_17102 = null;
var count__16486_17103 = (0);
var i__16487_17104 = (0);
while(true){
if((i__16487_17104 < count__16486_17103)){
var child_17105 = chunk__16485_17102.cljs$core$IIndexed$_nth$arity$2(null, i__16487_17104);
if(cljs.core.truth_(child_17105)){
node.appendChild(child_17105);


var G__17106 = seq__16483_17101;
var G__17107 = chunk__16485_17102;
var G__17108 = count__16486_17103;
var G__17109 = (i__16487_17104 + (1));
seq__16483_17101 = G__17106;
chunk__16485_17102 = G__17107;
count__16486_17103 = G__17108;
i__16487_17104 = G__17109;
continue;
} else {
var G__17110 = seq__16483_17101;
var G__17111 = chunk__16485_17102;
var G__17112 = count__16486_17103;
var G__17113 = (i__16487_17104 + (1));
seq__16483_17101 = G__17110;
chunk__16485_17102 = G__17111;
count__16486_17103 = G__17112;
i__16487_17104 = G__17113;
continue;
}
} else {
var temp__5804__auto___17114 = cljs.core.seq(seq__16483_17101);
if(temp__5804__auto___17114){
var seq__16483_17115__$1 = temp__5804__auto___17114;
if(cljs.core.chunked_seq_QMARK_(seq__16483_17115__$1)){
var c__5525__auto___17116 = cljs.core.chunk_first(seq__16483_17115__$1);
var G__17117 = cljs.core.chunk_rest(seq__16483_17115__$1);
var G__17118 = c__5525__auto___17116;
var G__17119 = cljs.core.count(c__5525__auto___17116);
var G__17120 = (0);
seq__16483_17101 = G__17117;
chunk__16485_17102 = G__17118;
count__16486_17103 = G__17119;
i__16487_17104 = G__17120;
continue;
} else {
var child_17121 = cljs.core.first(seq__16483_17115__$1);
if(cljs.core.truth_(child_17121)){
node.appendChild(child_17121);


var G__17122 = cljs.core.next(seq__16483_17115__$1);
var G__17123 = null;
var G__17124 = (0);
var G__17125 = (0);
seq__16483_17101 = G__17122;
chunk__16485_17102 = G__17123;
count__16486_17103 = G__17124;
i__16487_17104 = G__17125;
continue;
} else {
var G__17126 = cljs.core.next(seq__16483_17115__$1);
var G__17127 = null;
var G__17128 = (0);
var G__17129 = (0);
seq__16483_17101 = G__17126;
chunk__16485_17102 = G__17127;
count__16486_17103 = G__17128;
i__16487_17104 = G__17129;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_17100);
}
}


var G__17130 = seq__16438_17093;
var G__17131 = chunk__16440_17094;
var G__17132 = count__16441_17095;
var G__17133 = (i__16442_17096 + (1));
seq__16438_17093 = G__17130;
chunk__16440_17094 = G__17131;
count__16441_17095 = G__17132;
i__16442_17096 = G__17133;
continue;
} else {
var G__17135 = seq__16438_17093;
var G__17136 = chunk__16440_17094;
var G__17137 = count__16441_17095;
var G__17138 = (i__16442_17096 + (1));
seq__16438_17093 = G__17135;
chunk__16440_17094 = G__17136;
count__16441_17095 = G__17137;
i__16442_17096 = G__17138;
continue;
}
} else {
var temp__5804__auto___17140 = cljs.core.seq(seq__16438_17093);
if(temp__5804__auto___17140){
var seq__16438_17141__$1 = temp__5804__auto___17140;
if(cljs.core.chunked_seq_QMARK_(seq__16438_17141__$1)){
var c__5525__auto___17142 = cljs.core.chunk_first(seq__16438_17141__$1);
var G__17143 = cljs.core.chunk_rest(seq__16438_17141__$1);
var G__17144 = c__5525__auto___17142;
var G__17145 = cljs.core.count(c__5525__auto___17142);
var G__17146 = (0);
seq__16438_17093 = G__17143;
chunk__16440_17094 = G__17144;
count__16441_17095 = G__17145;
i__16442_17096 = G__17146;
continue;
} else {
var child_struct_17147 = cljs.core.first(seq__16438_17141__$1);
if((!((child_struct_17147 == null)))){
if(typeof child_struct_17147 === 'string'){
var text_17148 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_17148),child_struct_17147].join(''));
} else {
var children_17149 = shadow.dom.svg_node(child_struct_17147);
if(cljs.core.seq_QMARK_(children_17149)){
var seq__16518_17150 = cljs.core.seq(children_17149);
var chunk__16520_17151 = null;
var count__16521_17152 = (0);
var i__16522_17153 = (0);
while(true){
if((i__16522_17153 < count__16521_17152)){
var child_17155 = chunk__16520_17151.cljs$core$IIndexed$_nth$arity$2(null, i__16522_17153);
if(cljs.core.truth_(child_17155)){
node.appendChild(child_17155);


var G__17156 = seq__16518_17150;
var G__17157 = chunk__16520_17151;
var G__17158 = count__16521_17152;
var G__17159 = (i__16522_17153 + (1));
seq__16518_17150 = G__17156;
chunk__16520_17151 = G__17157;
count__16521_17152 = G__17158;
i__16522_17153 = G__17159;
continue;
} else {
var G__17160 = seq__16518_17150;
var G__17161 = chunk__16520_17151;
var G__17162 = count__16521_17152;
var G__17163 = (i__16522_17153 + (1));
seq__16518_17150 = G__17160;
chunk__16520_17151 = G__17161;
count__16521_17152 = G__17162;
i__16522_17153 = G__17163;
continue;
}
} else {
var temp__5804__auto___17164__$1 = cljs.core.seq(seq__16518_17150);
if(temp__5804__auto___17164__$1){
var seq__16518_17167__$1 = temp__5804__auto___17164__$1;
if(cljs.core.chunked_seq_QMARK_(seq__16518_17167__$1)){
var c__5525__auto___17169 = cljs.core.chunk_first(seq__16518_17167__$1);
var G__17170 = cljs.core.chunk_rest(seq__16518_17167__$1);
var G__17171 = c__5525__auto___17169;
var G__17172 = cljs.core.count(c__5525__auto___17169);
var G__17173 = (0);
seq__16518_17150 = G__17170;
chunk__16520_17151 = G__17171;
count__16521_17152 = G__17172;
i__16522_17153 = G__17173;
continue;
} else {
var child_17174 = cljs.core.first(seq__16518_17167__$1);
if(cljs.core.truth_(child_17174)){
node.appendChild(child_17174);


var G__17175 = cljs.core.next(seq__16518_17167__$1);
var G__17176 = null;
var G__17177 = (0);
var G__17178 = (0);
seq__16518_17150 = G__17175;
chunk__16520_17151 = G__17176;
count__16521_17152 = G__17177;
i__16522_17153 = G__17178;
continue;
} else {
var G__17179 = cljs.core.next(seq__16518_17167__$1);
var G__17180 = null;
var G__17181 = (0);
var G__17182 = (0);
seq__16518_17150 = G__17179;
chunk__16520_17151 = G__17180;
count__16521_17152 = G__17181;
i__16522_17153 = G__17182;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_17149);
}
}


var G__17183 = cljs.core.next(seq__16438_17141__$1);
var G__17184 = null;
var G__17185 = (0);
var G__17186 = (0);
seq__16438_17093 = G__17183;
chunk__16440_17094 = G__17184;
count__16441_17095 = G__17185;
i__16442_17096 = G__17186;
continue;
} else {
var G__17187 = cljs.core.next(seq__16438_17141__$1);
var G__17188 = null;
var G__17189 = (0);
var G__17190 = (0);
seq__16438_17093 = G__17187;
chunk__16440_17094 = G__17188;
count__16441_17095 = G__17189;
i__16442_17096 = G__17190;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___17197 = arguments.length;
var i__5727__auto___17199 = (0);
while(true){
if((i__5727__auto___17199 < len__5726__auto___17197)){
args__5732__auto__.push((arguments[i__5727__auto___17199]));

var G__17200 = (i__5727__auto___17199 + (1));
i__5727__auto___17199 = G__17200;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq16544){
var G__16545 = cljs.core.first(seq16544);
var seq16544__$1 = cljs.core.next(seq16544);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__16545,seq16544__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
