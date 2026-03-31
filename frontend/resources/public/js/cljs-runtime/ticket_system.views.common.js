goog.provide('ticket_system.views.common');
ticket_system.views.common.notification = (function ticket_system$views$common$notification(){
var n = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"notification","notification",-222338233)], null)));
if(cljs.core.truth_(n)){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.alert","div.alert",407581872),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),(function (){var G__23164 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(n);
var G__23164__$1 = (((G__23164 instanceof cljs.core.Keyword))?G__23164.fqn:null);
switch (G__23164__$1) {
case "error":
return "alert-error";

break;
case "success":
return "alert-success";

break;
default:
return "";

}
})()], null),new cljs.core.Keyword(null,"message","message",-406056002).cljs$core$IFn$_invoke$arity$1(n),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"float","float",-1732389368),"right",new cljs.core.Keyword(null,"cursor","cursor",1011937484),"pointer"], null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("notification","clear","notification/clear",755490892)], null));
})], null),"\u00D7"], null)], null);
} else {
return null;
}
});
ticket_system.views.common.sidebar = (function ticket_system$views$common$sidebar(){
var user = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("auth","user","auth/user",1361129060)], null)));
var page = cljs.core.deref(re_frame.core.subscribe.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"current-page","current-page",-101294180)], null)));
var role = new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(user);
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.sidebar","div.sidebar",1454675964),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.sidebar-brand","div.sidebar-brand",-1239861433),"\uD83C\uDFAB Ticket System"], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"nav.sidebar-nav","nav.sidebar-nav",-1706292404),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a.sidebar-link","a.sidebar-link",491109342),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(page,new cljs.core.Keyword(null,"dashboard","dashboard",-631747508)))?"active":null),new cljs.core.Keyword(null,"href","href",-793805698),"/dashboard"], null),"\uD83D\uDCCA Dashboard"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a.sidebar-link","a.sidebar-link",491109342),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(cljs.core.truth_((function (){var fexpr__23200 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ticket-detail","ticket-detail",-2004885600),null,new cljs.core.Keyword(null,"ticket-create","ticket-create",-1748827625),null,new cljs.core.Keyword(null,"tickets","tickets",-2077135171),null], null), null);
return (fexpr__23200.cljs$core$IFn$_invoke$arity$1 ? fexpr__23200.cljs$core$IFn$_invoke$arity$1(page) : fexpr__23200.call(null, page));
})())?"active":null),new cljs.core.Keyword(null,"href","href",-793805698),"/tickets"], null),"\uD83C\uDF9F\uFE0F Tickets"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a.sidebar-link","a.sidebar-link",491109342),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(cljs.core.truth_((function (){var fexpr__23202 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"contact-create","contact-create",1473026341),null,new cljs.core.Keyword(null,"contacts","contacts",333503174),null], null), null);
return (fexpr__23202.cljs$core$IFn$_invoke$arity$1 ? fexpr__23202.cljs$core$IFn$_invoke$arity$1(page) : fexpr__23202.call(null, page));
})())?"active":null),new cljs.core.Keyword(null,"href","href",-793805698),"/contacts"], null),"\uD83D\uDC65 Contacts"], null),(cljs.core.truth_((function (){var fexpr__23205 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["admin",null,"supervisor",null], null), null);
return (fexpr__23205.cljs$core$IFn$_invoke$arity$1 ? fexpr__23205.cljs$core$IFn$_invoke$arity$1(role) : fexpr__23205.call(null, role));
})())?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a.sidebar-link","a.sidebar-link",491109342),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),(cljs.core.truth_((function (){var fexpr__23208 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"admin","admin",-1239101627),null,new cljs.core.Keyword(null,"admin-users","admin-users",1251689065),null], null), null);
return (fexpr__23208.cljs$core$IFn$_invoke$arity$1 ? fexpr__23208.cljs$core$IFn$_invoke$arity$1(page) : fexpr__23208.call(null, page));
})())?"active":null),new cljs.core.Keyword(null,"href","href",-793805698),"/admin/users"], null),"\u2699\uFE0F Admin"], null):null)], null),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.sidebar-user","div.sidebar-user",403041139),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"font-weight","font-weight",2085804583),"600"], null)], null),new cljs.core.Keyword(null,"full-name","full-name",408178550).cljs$core$IFn$_invoke$arity$1(user)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"color","color",1011675173),"#9ca3af"], null)], null),new cljs.core.Keyword(null,"role","role",-736691072).cljs$core$IFn$_invoke$arity$1(user)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.btn.btn-sm.btn-secondary","button.btn.btn-sm.btn-secondary",79055049),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"margin-top","margin-top",392161226),"0.5rem",new cljs.core.Keyword(null,"width","width",-384071477),"100%"], null),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return re_frame.core.dispatch(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("auth","logout","auth/logout",1413182625)], null));
})], null),"Logout"], null)], null)], null);
});
ticket_system.views.common.layout = (function ticket_system$views$common$layout(var_args){
var args__5732__auto__ = [];
var len__5726__auto___23328 = arguments.length;
var i__5727__auto___23329 = (0);
while(true){
if((i__5727__auto___23329 < len__5726__auto___23328)){
args__5732__auto__.push((arguments[i__5727__auto___23329]));

var G__23331 = (i__5727__auto___23329 + (1));
i__5727__auto___23329 = G__23331;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return ticket_system.views.common.layout.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(ticket_system.views.common.layout.cljs$core$IFn$_invoke$arity$variadic = (function (children){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.app-layout","div.app-layout",-1997063133),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.common.sidebar], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.main-content","div.main-content",-2054693948),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ticket_system.views.common.notification], null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386)], null),children)], null)], null);
}));

(ticket_system.views.common.layout.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(ticket_system.views.common.layout.cljs$lang$applyTo = (function (seq23219){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq23219));
}));

ticket_system.views.common.loading = (function ticket_system$views$common$loading(){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.loading","div.loading",-155515768),"Loading..."], null);
});
ticket_system.views.common.empty_state = (function ticket_system$views$common$empty_state(message){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.empty-state","div.empty-state",1970626869),message], null);
});
ticket_system.views.common.status_badge = (function ticket_system$views$common$status_badge(status){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span.badge","span.badge",-1410699734),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),["badge-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(status)].join('')], null),status], null);
});
ticket_system.views.common.priority_badge = (function ticket_system$views$common$priority_badge(priority){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span.badge","span.badge",-1410699734),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),["badge-",cljs.core.str.cljs$core$IFn$_invoke$arity$1(priority)].join('')], null),priority], null);
});
ticket_system.views.common.tag_list = (function ticket_system$views$common$tag_list(tags){
if(cljs.core.seq(tags)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"display","display",242065432),"flex",new cljs.core.Keyword(null,"flex-wrap","flex-wrap",455413707),"wrap",new cljs.core.Keyword(null,"gap","gap",80255254),"0.25rem"], null)], null),(function (){var iter__5480__auto__ = (function ticket_system$views$common$tag_list_$_iter__23244(s__23245){
return (new cljs.core.LazySeq(null,(function (){
var s__23245__$1 = s__23245;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__23245__$1);
if(temp__5804__auto__){
var s__23245__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__23245__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__23245__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__23247 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__23246 = (0);
while(true){
if((i__23246 < size__5479__auto__)){
var t = cljs.core._nth(c__5478__auto__,i__23246);
cljs.core.chunk_append(b__23247,cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span.tag","span.tag",-825095461),t], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),t], null)));

var G__23349 = (i__23246 + (1));
i__23246 = G__23349;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__23247),ticket_system$views$common$tag_list_$_iter__23244(cljs.core.chunk_rest(s__23245__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__23247),null);
}
} else {
var t = cljs.core.first(s__23245__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span.tag","span.tag",-825095461),t], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),t], null)),ticket_system$views$common$tag_list_$_iter__23244(cljs.core.rest(s__23245__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(tags);
})()], null);
} else {
return null;
}
});
ticket_system.views.common.pagination = (function ticket_system$views$common$pagination(meta,on_page_change){
var map__23262 = meta;
var map__23262__$1 = cljs.core.__destructure_map(map__23262);
var page = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23262__$1,new cljs.core.Keyword(null,"page","page",849072397));
var total_pages = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23262__$1,new cljs.core.Keyword(null,"total-pages","total-pages",685894112));
if((total_pages > (1))){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.pagination","div.pagination",-776363526),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.btn.btn-sm.btn-secondary","button.btn.btn-sm.btn-secondary",79055049),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(page,(1)),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
var G__23266 = (page - (1));
return (on_page_change.cljs$core$IFn$_invoke$arity$1 ? on_page_change.cljs$core$IFn$_invoke$arity$1(G__23266) : on_page_change.call(null, G__23266));
})], null),"\u2190 Prev"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),["Page ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(page)," of ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(total_pages)].join('')], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button.btn.btn-sm.btn-secondary","button.btn.btn-sm.btn-secondary",79055049),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"disabled","disabled",-1529784218),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(page,total_pages),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
var G__23269 = (page + (1));
return (on_page_change.cljs$core$IFn$_invoke$arity$1 ? on_page_change.cljs$core$IFn$_invoke$arity$1(G__23269) : on_page_change.call(null, G__23269));
})], null),"Next \u2192"], null)], null);
} else {
return null;
}
});
ticket_system.views.common.form_group = (function ticket_system$views$common$form_group(var_args){
var args__5732__auto__ = [];
var len__5726__auto___23367 = arguments.length;
var i__5727__auto___23368 = (0);
while(true){
if((i__5727__auto___23368 < len__5726__auto___23367)){
args__5732__auto__.push((arguments[i__5727__auto___23368]));

var G__23369 = (i__5727__auto___23368 + (1));
i__5727__auto___23368 = G__23369;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return ticket_system.views.common.form_group.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(ticket_system.views.common.form_group.cljs$core$IFn$_invoke$arity$variadic = (function (p__23284,children){
var map__23286 = p__23284;
var map__23286__$1 = cljs.core.__destructure_map(map__23286);
var label = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23286__$1,new cljs.core.Keyword(null,"label","label",1718410804));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__23286__$1,new cljs.core.Keyword(null,"error","error",-978969032));
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.form-group","div.form-group",-1721134770),(cljs.core.truth_(label)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label.form-label","label.form-label",1421537292),label], null):null),cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"<>","<>",1280186386)], null),children),(cljs.core.truth_(error)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div.form-error","div.form-error",431984049),error], null):null)], null);
}));

(ticket_system.views.common.form_group.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(ticket_system.views.common.form_group.cljs$lang$applyTo = (function (seq23274){
var G__23275 = cljs.core.first(seq23274);
var seq23274__$1 = cljs.core.next(seq23274);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__23275,seq23274__$1);
}));


//# sourceMappingURL=ticket_system.views.common.js.map
