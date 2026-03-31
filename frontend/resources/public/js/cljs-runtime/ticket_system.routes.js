goog.provide('ticket_system.routes');
ticket_system.routes.routes = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["/",new cljs.core.PersistentArrayMap(null, 6, ["",new cljs.core.Keyword(null,"dashboard","dashboard",-631747508),"login",new cljs.core.Keyword(null,"login","login",55217519),"dashboard",new cljs.core.Keyword(null,"dashboard","dashboard",-631747508),"tickets",cljs.core.PersistentArrayMap.createAsIfByAssoc(["",new cljs.core.Keyword(null,"tickets","tickets",-2077135171),"/new",new cljs.core.Keyword(null,"ticket-create","ticket-create",-1748827625),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["/",new cljs.core.Keyword(null,"id","id",-1388402092)], null),new cljs.core.Keyword(null,"ticket-detail","ticket-detail",-2004885600)]),"contacts",new cljs.core.PersistentArrayMap(null, 2, ["",new cljs.core.Keyword(null,"contacts","contacts",333503174),"/new",new cljs.core.Keyword(null,"contact-create","contact-create",1473026341)], null),"admin",new cljs.core.PersistentArrayMap(null, 2, ["",new cljs.core.Keyword(null,"admin","admin",-1239101627),"/users",new cljs.core.Keyword(null,"admin-users","admin-users",1251689065)], null)], null)], null);
ticket_system.routes.parse_url = (function ticket_system$routes$parse_url(url){
return bidi.bidi.match_route(ticket_system.routes.routes,url);
});
ticket_system.routes.dispatch_route = (function ticket_system$routes$dispatch_route(matched){
if(cljs.core.truth_(matched)){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"set-page","set-page",1750905514),new cljs.core.Keyword(null,"handler","handler",-195596612).cljs$core$IFn$_invoke$arity$1(matched),new cljs.core.Keyword(null,"route-params","route-params",2111411055).cljs$core$IFn$_invoke$arity$1(matched)], null));
} else {
return null;
}
});
re_frame.core.reg_event_db.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"set-page","set-page",1750905514),(function (db,p__23184){
var vec__23191 = p__23184;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23191,(0),null);
var page = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23191,(1),null);
var params = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23191,(2),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(db,new cljs.core.Keyword(null,"current-page","current-page",-101294180),page),new cljs.core.Keyword(null,"route-params","route-params",2111411055),(function (){var or__5002__auto__ = params;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})());
}));
re_frame.core.reg_event_fx.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"navigate","navigate",657596805),(function (_,p__23209){
var vec__23210 = p__23209;
var seq__23211 = cljs.core.seq(vec__23210);
var first__23212 = cljs.core.first(seq__23211);
var seq__23211__$1 = cljs.core.next(seq__23211);
var ___$1 = first__23212;
var first__23212__$1 = cljs.core.first(seq__23211__$1);
var seq__23211__$2 = cljs.core.next(seq__23211__$1);
var page = first__23212__$1;
var vec__23213 = seq__23211__$2;
var params = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__23213,(0),null);
var path = bidi.bidi.path_for.cljs$core$IFn$_invoke$arity$variadic(ticket_system.routes.routes,page,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5002__auto__ = params;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})()], 0));
if(cljs.core.truth_(path)){
history.pushState(null,"",path);

return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"set-page","set-page",1750905514),page,params], null)], null);
} else {
return null;
}
}));
if((typeof ticket_system !== 'undefined') && (typeof ticket_system.routes !== 'undefined') && (typeof ticket_system.routes.history !== 'undefined')){
} else {
ticket_system.routes.history = pushy.core.pushy(ticket_system.routes.dispatch_route,ticket_system.routes.parse_url);
}
ticket_system.routes.start_BANG_ = (function ticket_system$routes$start_BANG_(){
return ticket_system.routes.history.pushy$core$IHistory$start_BANG_$arity$1(null, );
});

//# sourceMappingURL=ticket_system.routes.js.map
